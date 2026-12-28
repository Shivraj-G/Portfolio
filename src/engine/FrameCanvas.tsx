import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  CHARACTER_NAMETAG,
  CHARACTER_THOUGHT,
  GESTURE_COOLDOWN_MS,
  LAPTOP_SCREEN_RECT,
  SECTIONS,
  STEP_TRANSITION_EASE,
  type FocalPoint,
  type SectionStopConfig,
} from '../config/sections';
import {
  computeCoverRect,
  mapFrameRectToViewport,
  type CoverRect,
  type PixelRect,
} from './coverMath';
import type { LoadedFrame } from './framePreloader';

export interface EngineTelemetry {
  stopIndex: number;
  totalStops: number;
  subStepIndex: number;
  subStepCount: number;
  section: SectionStopConfig;
  isTransitioning: boolean;
  scrollProgress: number; // 0..1 across total scene span
  targetFrame: number; // 1-based (1..totalFrames)
  renderedFrame: number; // 1-based continuous (1..totalFrames)
  totalFrames: number;
  blendFraction: number;
  skyTiltProgress: number; // 0..1 for final upward sky treatment
  focalPoint: FocalPoint;
  laptopScreenRect: PixelRect;
  characterHeadPos: { x: number; y: number } | null;
  characterThoughtPos: { x: number; y: number } | null;
  viewport: { width: number; height: number; dpr: number };
  reducedMotion: boolean;
  isMobile: boolean;
}

export interface FrameEngineController {
  goToStop: (index: number, subStep?: number) => void;
  goToSubStep: (subStep: number) => void;
  stepBy: (delta: -1 | 1) => void;
}

interface FrameCanvasProps {
  frames: LoadedFrame[];
  isReady: boolean;
  getSubStepCount?: (stop: SectionStopConfig) => number;
  onControllerReady?: (controller: FrameEngineController) => void;
  onTelemetry?: (telemetry: EngineTelemetry) => void;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smoothstep01(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

interface LayerCamera {
  scale: number;
  focalX: number;
  focalY: number;
}

function getTransitionCameras(
  baseIdx: number,
  frac: number,
  focal: FocalPoint,
  reducedMotion: boolean
): { outgoing: LayerCamera; incoming: LayerCamera } {
  if (reducedMotion || frac <= 0.001 || frac >= 0.999) {
    return {
      outgoing: { scale: 1, focalX: focal.x, focalY: focal.y },
      incoming: { scale: 1, focalX: focal.x, focalY: focal.y },
    };
  }

  const e = smoothstep01(frac);

  if (baseIdx === 0) {
    // img1 -> img3: gentle forward settle onto laptop
    return {
      outgoing: {
        scale: 1 + 0.05 * e,
        focalX: clamp01(focal.x + 0.05 * e),
        focalY: clamp01(focal.y + 0.06 * e),
      },
      incoming: {
        scale: 1 + 0.04 * (1 - e),
        focalX: focal.x,
        focalY: clamp01(focal.y - 0.04 * (1 - e)),
      },
    };
  }

  // img3 -> img4: gentle upward glide into meadow vista
  return {
    outgoing: {
      scale: 1 + 0.05 * e,
      focalX: focal.x,
      focalY: clamp01(focal.y - 0.1 * e),
    },
    incoming: {
      scale: 1 + 0.04 * (1 - e),
      focalX: focal.x,
      focalY: clamp01(focal.y + 0.05 * (1 - e)),
    },
  };
}

function computeCameraCoverRect(
  srcW: number,
  srcH: number,
  viewW: number,
  viewH: number,
  cam: LayerCamera
): CoverRect {
  const base = computeCoverRect(srcW, srcH, viewW, viewH, {
    x: cam.focalX,
    y: cam.focalY,
  });
  const scaledW = base.drawW * cam.scale;
  const scaledH = base.drawH * cam.scale;
  const overflowX = Math.max(0, scaledW - viewW);
  const overflowY = Math.max(0, scaledH - viewH);

  return {
    drawX: -overflowX * cam.focalX,
    drawY: -overflowY * cam.focalY,
    drawW: scaledW,
    drawH: scaledH,
    scale: base.scale * cam.scale,
  };
}

export function FrameCanvas({
  frames,
  isReady,
  getSubStepCount,
  onControllerReady,
  onTelemetry,
}: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const getSubStepCountRef = useRef(getSubStepCount);
  const onControllerReadyRef = useRef(onControllerReady);
  const onTelemetryRef = useRef(onTelemetry);
  const hasPlayedIntroRef = useRef(false);
  const introTriggerRef = useRef<(() => void) | null>(null);

  getSubStepCountRef.current = getSubStepCount;
  onControllerReadyRef.current = onControllerReady;
  onTelemetryRef.current = onTelemetry;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frames.length === 0 || SECTIONS.length === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobile = viewW < 768 || viewH > viewW;

    const firstStop = SECTIONS[0];
    const initialFocal = isMobile
      ? firstStop.mobileFocalPoint
      : firstStop.desktopFocalPoint;

    const animState = {
      frameIndex: 0, // 0..frames.length - 1
      focalX: initialFocal.x,
      focalY: initialFocal.y,
      skyTilt: 0,
    };

    let currentStopIndex = 0;
    let currentSubStep = 0;
    let isTransitioning = false;
    let activeTween: gsap.core.Tween | null = null;
    let cooldownUntil = 0;
    let lastWheelTime = 0;
    let lastTriggerTime = 0;
    let touchStartY: number | null = null;
    let isPaused = document.hidden;

    const getStopFocal = (stop: SectionStopConfig): FocalPoint =>
      isMobile ? stop.mobileFocalPoint : stop.desktopFocalPoint;

    const getSubStepsFor = (stopIndex: number): number => {
      const count = getSubStepCountRef.current?.(SECTIONS[stopIndex]) ?? 1;
      return Math.max(1, count);
    };

    const applySkyWrapTransform = () => {
      if (!wrapRef.current) return;
      const tilt = reducedMotion ? 0 : clamp01(animState.skyTilt);
      wrapRef.current.style.transform = `scale(${1 + tilt * 0.05})`;
    };

    const emitTelemetry = (
      cover: CoverRect,
      characterHeadPos: { x: number; y: number } | null,
      characterThoughtPos: { x: number; y: number } | null,
      frac: number
    ) => {
      const targetStop = SECTIONS[currentStopIndex];
      const maxIdx = Math.max(1, frames.length - 1);
      onTelemetryRef.current?.({
        stopIndex: currentStopIndex,
        totalStops: SECTIONS.length,
        subStepIndex: currentSubStep,
        subStepCount: getSubStepsFor(currentStopIndex),
        section: targetStop,
        isTransitioning,
        scrollProgress: animState.frameIndex / maxIdx,
        targetFrame: targetStop.stopFrame,
        renderedFrame: animState.frameIndex + 1,
        totalFrames: frames.length,
        blendFraction: frac,
        skyTiltProgress: animState.skyTilt,
        focalPoint: { x: animState.focalX, y: animState.focalY },
        laptopScreenRect: mapFrameRectToViewport(cover, LAPTOP_SCREEN_RECT),
        characterHeadPos,
        characterThoughtPos,
        viewport: { width: viewW, height: viewH, dpr },
        reducedMotion,
        isMobile,
      });
    };

    const drawFrame = () => {
      const clampedPos = Math.max(0, Math.min(frames.length - 1, animState.frameIndex));
      const baseIdx = Math.floor(clampedPos);
      const nextIdx = Math.min(frames.length - 1, Math.ceil(clampedPos));
      const rawFrac = reducedMotion ? 0 : clampedPos - baseIdx;
      const blendFrac = smoothstep01(rawFrac);
      const focal: FocalPoint = { x: animState.focalX, y: animState.focalY };

      const cams = getTransitionCameras(
        baseIdx,
        rawFrac,
        focal,
        reducedMotion
      );

      const baseFrame = frames[baseIdx];
      const outCover = computeCameraCoverRect(
        baseFrame.width,
        baseFrame.height,
        viewW,
        viewH,
        cams.outgoing
      );

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#f8faf8';
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.drawImage(
        baseFrame.source,
        outCover.drawX,
        outCover.drawY,
        outCover.drawW,
        outCover.drawH
      );

      let activeCover = outCover;

      if (blendFrac > 0.002 && nextIdx !== baseIdx) {
        const nextFrame = frames[nextIdx];
        const inCover = computeCameraCoverRect(
          nextFrame.width,
          nextFrame.height,
          viewW,
          viewH,
          cams.incoming
        );

        ctx.globalAlpha = blendFrac;
        ctx.drawImage(
          nextFrame.source,
          inCover.drawX,
          inCover.drawY,
          inCover.drawW,
          inCover.drawH
        );
        ctx.globalAlpha = 1;

        if (blendFrac > 0.5) {
          activeCover = inCover;
        }
      }

      // Track character head & thought anchors on img1 (idx 0)
      let characterHeadPos: { x: number; y: number } | null = null;
      let characterThoughtPos: { x: number; y: number } | null = null;
      if (clampedPos <= 0.5) {
        characterHeadPos = {
          x: outCover.drawX + CHARACTER_NAMETAG.frame1Anchor.x * outCover.drawW,
          y: outCover.drawY + CHARACTER_NAMETAG.frame1Anchor.y * outCover.drawH,
        };
        characterThoughtPos = {
          x: outCover.drawX + CHARACTER_THOUGHT.anchor.x * outCover.drawW,
          y: outCover.drawY + CHARACTER_THOUGHT.anchor.y * outCover.drawH,
        };
      }

      // Compute exact unscaled laptop rect for img3 (active index 1) so overlay locks cleanly
      const laptopFrame = frames[Math.min(1, frames.length - 1)];
      const laptopCover =
        baseIdx === 1 && rawFrac <= 0.001
          ? activeCover
          : computeCoverRect(
              laptopFrame.width,
              laptopFrame.height,
              viewW,
              viewH,
              getStopFocal(SECTIONS[Math.min(1, SECTIONS.length - 1)])
            );

      applySkyWrapTransform();
      emitTelemetry(laptopCover, characterHeadPos, characterThoughtPos, blendFrac);
    };

    const resizeCanvas = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      isMobile = viewW < 768 || viewH > viewW;

      canvas.width = Math.max(1, Math.round(viewW * dpr));
      canvas.height = Math.max(1, Math.round(viewH * dpr));
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;

      if (!isTransitioning) {
        const focal = getStopFocal(SECTIONS[currentStopIndex]);
        animState.focalX = focal.x;
        animState.focalY = focal.y;
      }
      drawFrame();
    };

    const playIntro = () => {
      drawFrame();
    };

    introTriggerRef.current = playIntro;

    const goToStop = (rawIndex: number, rawSubStep = 0) => {
      if (isPaused) return;

      const nextIndex = Math.max(0, Math.min(SECTIONS.length - 1, rawIndex));
      const maxSub = getSubStepsFor(nextIndex) - 1;
      const nextSubStep = Math.max(0, Math.min(maxSub, rawSubStep));

      if (nextIndex === currentStopIndex && !isTransitioning) {
        if (nextSubStep !== currentSubStep) {
          currentSubStep = nextSubStep;
          drawFrame();
        }
        return;
      }

      const prevIndex = currentStopIndex;
      currentStopIndex = nextIndex;
      currentSubStep = nextSubStep;
      const targetStop = SECTIONS[nextIndex];
      const targetFrameIdx = Math.max(
        0,
        Math.min(frames.length - 1, targetStop.stopFrame - 1)
      );
      const targetFocal = getStopFocal(targetStop);
      const targetSkyTilt = 0;

      activeTween?.kill();

      if (reducedMotion) {
        isTransitioning = false;
        animState.frameIndex = targetFrameIdx;
        animState.focalX = targetFocal.x;
        animState.focalY = targetFocal.y;
        animState.skyTilt = targetSkyTilt;
        drawFrame();
        return;
      }

      const duration =
        nextIndex > prevIndex
          ? targetStop.transitionDuration
          : SECTIONS[prevIndex].transitionDuration;

      isTransitioning = true;
      lastTriggerTime = performance.now();

      activeTween = gsap.to(animState, {
        frameIndex: targetFrameIdx,
        focalX: targetFocal.x,
        focalY: targetFocal.y,
        skyTilt: targetSkyTilt,
        duration,
        ease: STEP_TRANSITION_EASE,
        onUpdate: drawFrame,
        onComplete: () => {
          isTransitioning = false;
          activeTween = null;
          cooldownUntil = performance.now() + GESTURE_COOLDOWN_MS;
          drawFrame();
        },
      });
    };

    const goToSubStep = (rawSubStep: number) => {
      if (isPaused || isTransitioning) return;
      const maxSub = getSubStepsFor(currentStopIndex) - 1;
      const nextSub = Math.max(0, Math.min(maxSub, rawSubStep));
      if (nextSub === currentSubStep) return;
      currentSubStep = nextSub;
      drawFrame();
    };

    const stepBy = (delta: -1 | 1) => {
      const subCount = getSubStepsFor(currentStopIndex);
      if (delta === 1) {
        if (currentSubStep < subCount - 1) {
          currentSubStep += 1;
          lastTriggerTime = performance.now();
          cooldownUntil = performance.now() + Math.max(GESTURE_COOLDOWN_MS, 340);
          drawFrame();
          return;
        }
        if (currentStopIndex < SECTIONS.length - 1) {
          goToStop(currentStopIndex + 1, 0);
        }
      } else {
        if (currentSubStep > 0) {
          currentSubStep -= 1;
          lastTriggerTime = performance.now();
          cooldownUntil = performance.now() + Math.max(GESTURE_COOLDOWN_MS, 340);
          drawFrame();
          return;
        }
        if (currentStopIndex > 0) {
          const prevIdx = currentStopIndex - 1;
          const prevLastSub = getSubStepsFor(prevIdx) - 1;
          goToStop(prevIdx, prevLastSub);
        }
      }
    };

    onControllerReadyRef.current?.({ goToStop, goToSubStep, stepBy });

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (isPaused) return;

      const now = performance.now();
      const timeSinceLastWheel = now - lastWheelTime;
      lastWheelTime = now;

      if (Math.abs(event.deltaY) < 6) return;
      if (isTransitioning || now < cooldownUntil) return;

      if (now - lastTriggerTime < 750 && timeSinceLastWheel < 110) {
        return;
      }

      stepBy(event.deltaY > 0 ? 1 : -1);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartY = event.touches[0].clientY;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const dy = touchStartY - event.touches[0].clientY;
      if (Math.abs(dy) > 10) {
        event.preventDefault();
      }
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartY;
      const dy = touchStartY - endY;
      touchStartY = null;

      if (isPaused || isTransitioning || performance.now() < cooldownUntil) return;
      if (Math.abs(dy) < 36) return;

      stepBy(dy > 0 ? 1 : -1);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTransitioning) return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        stepBy(1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        stepBy(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToStop(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToStop(SECTIONS.length - 1);
      }
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (isPaused) {
        activeTween?.pause();
      } else {
        activeTween?.resume();
        drawFrame();
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        activeTween?.progress(1);
      }
      drawFrame();
    };

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      activeTween?.kill();
      introTriggerRef.current = null;
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [frames]);

  useEffect(() => {
    if (isReady && !hasPlayedIntroRef.current && introTriggerRef.current) {
      hasPlayedIntroRef.current = true;
      introTriggerRef.current();
    }
  }, [isReady]);

  return (
    <div
      ref={wrapRef}
      className="meadow-canvas-wrap"
      style={{ transformOrigin: '50% 0%' }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="meadow-canvas"
      />
    </div>
  );
}
