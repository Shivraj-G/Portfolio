import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import butterflyImg from '../../assets/butterfly.png';
import './ButterflyCursor.css';

export interface ButterflyCursorProps {
  /** Independently enable or disable the butterfly companion */
  enabled?: boolean;
}

interface PooledParticle {
  el: HTMLSpanElement | null;
  active: boolean;
  isStar: boolean;
}

const POOL_SIZE = 28;
const STAR_THRESHOLD = 16; // indices 0..15 circles, 16..27 four-point stars
const SPARKLE_COLORS = [
  '#ffd6e7', // pale pink
  '#e5d6ff', // soft lavender
  '#fffdf9', // warm white
  '#ffe9b8', // soft gold
] as const;

function shortestAngleDelta(currentDeg: number, targetDeg: number): number {
  let diff = ((targetDeg - currentDeg + 180) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

export function ButterflyCursor({ enabled = true }: ButterflyCursorProps) {
  const [isEligible, setIsEligible] = useState(false);

  const butterflyRef = useRef<HTMLDivElement | null>(null);
  const wingsRef = useRef<HTMLDivElement | null>(null);
  const poolRef = useRef<PooledParticle[]>(
    Array.from({ length: POOL_SIZE }, (_, idx) => ({
      el: null,
      active: false,
      isStar: idx >= STAR_THRESHOLD,
    }))
  );

  // Check touch-only environment & prefers-reduced-motion reactively
  useEffect(() => {
    if (!enabled) {
      setIsEligible(false);
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseNoHoverQuery = window.matchMedia('(hover: none) and (pointer: coarse)');

    const evaluate = () => {
      const shouldDisable = motionQuery.matches || coarseNoHoverQuery.matches;
      setIsEligible(!shouldDisable);
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    coarseNoHoverQuery.addEventListener('change', evaluate);

    return () => {
      motionQuery.removeEventListener('change', evaluate);
      coarseNoHoverQuery.removeEventListener('change', evaluate);
    };
  }, [enabled]);

  useEffect(() => {
    if (!isEligible) return;

    const butterflyEl = butterflyRef.current;
    const wingsEl = wingsRef.current;
    if (!butterflyEl || !wingsEl) return;

    const viewW = window.innerWidth;
    const viewH = window.innerHeight;

    // Entrance Bezier arc from top-right offscreen corner into the sunlit sky
    const startX = viewW + 42;
    const startY = Math.max(36, viewH * 0.11);
    const ctrlX = viewW * 0.78;
    const ctrlY = viewH * 0.45;
    const endX = viewW * 0.58;
    const endY = viewH * 0.34;

    gsap.set(butterflyEl, {
      x: startX,
      y: startY,
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
      scale: 0.9,
      rotation: -32,
    });

    const pool = poolRef.current;
    pool.forEach((p) => {
      p.active = false;
      if (p.el) {
        gsap.set(p.el, { opacity: 0, scale: 0, xPercent: -50, yPercent: -50 });
      }
    });

    let isEntering = true;
    let hasPointer = false;
    let isVisible = true;
    let mouseX = endX;
    let mouseY = endY;
    let restingX = endX;
    let restingY = endY;
    let posX = startX;
    let posY = startY;
    let currentRot = -32;
    let lastEmitX = startX;
    let lastEmitY = startY;
    let lastEmitTime = 0;
    let lastMoveTime = 0;
    let poolCursor = 0;

    const showButterfly = () => {
      if (isVisible) return;
      isVisible = true;
      gsap.to(butterflyEl, {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const hideButterfly = () => {
      if (!isVisible) return;
      isVisible = false;
      gsap.to(butterflyEl, {
        opacity: 0,
        scale: 0.85,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const emitSparkle = (x: number, y: number, vx: number, vy: number) => {
      const now = performance.now();
      if (now - lastEmitTime < 42) return;

      // Find an available particle from the pool (prefer alternating star/circle)
      let chosen: PooledParticle | null = null;
      const preferStar = Math.random() < 0.45;
      for (let attempt = 0; attempt < POOL_SIZE; attempt++) {
        const candidate = pool[(poolCursor + attempt) % POOL_SIZE];
        if (!candidate.active && candidate.el && candidate.isStar === preferStar) {
          chosen = candidate;
          poolCursor = (poolCursor + attempt + 1) % POOL_SIZE;
          break;
        }
      }
      if (!chosen) {
        for (let attempt = 0; attempt < POOL_SIZE; attempt++) {
          const candidate = pool[(poolCursor + attempt) % POOL_SIZE];
          if (!candidate.active && candidate.el) {
            chosen = candidate;
            poolCursor = (poolCursor + attempt + 1) % POOL_SIZE;
            break;
          }
        }
      }
      if (!chosen || !chosen.el) return;

      lastEmitTime = now;
      chosen.active = true;
      const el = chosen.el;

      const mag = Math.hypot(vx, vy) || 1;
      const backX = (-vx / mag) * 14;
      const backY = (-vy / mag) * 14;
      const scatterX = (Math.random() - 0.5) * 14;
      const scatterY = (Math.random() - 0.5) * 14;

      const isBright = Math.random() < 0.18;
      const color = isBright
        ? '#fffdf8'
        : SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      const baseSize = chosen.isStar
        ? isBright
          ? 12 + Math.random() * 5
          : 7 + Math.random() * 5
        : isBright
          ? 6 + Math.random() * 3
          : 3.5 + Math.random() * 3.5;

      el.style.width = `${baseSize}px`;
      el.style.height = `${baseSize}px`;
      el.style.color = color;
      el.classList.toggle('is-bright', isBright);

      const startRot = Math.random() * 180 - 90;
      const rotDelta = (Math.random() - 0.5) * 90;
      const driftX = backX * 0.8 + (Math.random() - 0.5) * 18;
      const driftY = backY * 0.8 + 8 + Math.random() * 14;
      const lifetime = 0.55 + Math.random() * 0.6;
      const peakOpacity = isBright ? 0.96 : 0.52 + Math.random() * 0.34;

      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        {
          x: x + backX + scatterX,
          y: y + backY + scatterY,
          scale: isBright ? 1.15 : 0.9,
          opacity: peakOpacity,
          rotation: startRot,
        },
        {
          x: x + backX + scatterX + driftX,
          y: y + backY + scatterY + driftY,
          scale: 0.05,
          opacity: 0,
          rotation: startRot + rotDelta,
          duration: lifetime,
          ease: 'power2.out',
          onComplete: () => {
            chosen.active = false;
          },
        }
      );
    };

    const tick = (time: number, deltaTime: number) => {
      if (isEntering || document.hidden) return;

      const dt = Math.min(deltaTime / 1000, 0.05);
      const followAlpha = 1 - Math.exp(-6.2 * dt);

      const msSinceMove = performance.now() - lastMoveTime;
      const isIdle = !hasPointer || msSinceMove > 140;

      // Gentle figure-eight hover when cursor stops (or while poised after entrance)
      const hoverX = isIdle
        ? Math.sin(time * 2.1) * 7.5
        : Math.sin(time * 3.2) * 3.5;
      const hoverY = isIdle
        ? Math.sin(time * 4.2) * 4.5 - 3
        : Math.cos(time * 2.8) * 3;

      // Follow cursor once moved, otherwise linger gracefully at the entrance spot
      const anchorX = hasPointer ? mouseX + 18 : restingX;
      const anchorY = hasPointer ? mouseY - 16 : restingY;
      const targetX = anchorX + hoverX;
      const targetY = anchorY + hoverY;

      const prevX = posX;
      const prevY = posY;
      posX = gsap.utils.interpolate(posX, targetX, followAlpha);
      posY = gsap.utils.interpolate(posY, targetY, followAlpha);

      const vx = posX - prevX;
      const vy = posY - prevY;
      const speed = Math.hypot(vx, vy);

      // Subtle flight banking toward velocity vector, settling gently toward poised tilt
      let targetRot = -10 + Math.sin(time * 1.8) * 6;
      if (speed > 0.65) {
        const headingDeg = Math.atan2(vy, vx) * (180 / Math.PI) + 90;
        const speedBlend = Math.min(1, speed / 7);
        const deltaToHeading = shortestAngleDelta(targetRot, headingDeg);
        // Limit extreme flips so the upright pastel butterfly stays graceful
        targetRot += Math.max(-42, Math.min(42, deltaToHeading * 0.55 * speedBlend));
      }

      const rotAlpha = 1 - Math.exp(-8.5 * dt);
      currentRot += shortestAngleDelta(currentRot, targetRot) * rotAlpha;

      // Modulate wing flap cadence naturally between brisk flight and dreamy idle flutter
      const flapDuration = speed > 1.8 ? 0.27 : 0.46;
      wingsEl.style.setProperty('--flap-duration', `${flapDuration}s`);

      gsap.set(butterflyEl, {
        x: posX,
        y: posY,
        rotation: currentRot,
      });

      const distSinceEmit = Math.hypot(posX - lastEmitX, posY - lastEmitY);
      if (distSinceEmit > 14 && speed > 0.75) {
        lastEmitX = posX;
        lastEmitY = posY;
        emitSparkle(posX, posY, vx, vy);
      }
    };

    const entranceState = { t: 0 };
    const entranceFade = gsap.to(butterflyEl, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      delay: 0.15,
      ease: 'power2.out',
    });

    const entranceTween = gsap.to(entranceState, {
      t: 1,
      duration: 1.85,
      delay: 0.15,
      ease: 'power2.inOut',
      onStart: () => {
        wingsEl.style.setProperty('--flap-duration', '0.27s');
      },
      onUpdate: () => {
        const t = entranceState.t;
        const inv = 1 - t;
        const bx = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
        const by =
          inv * inv * startY +
          2 * inv * t * ctrlY +
          t * t * endY +
          Math.sin(t * Math.PI * 3) * 9 * inv;

        const vx = bx - posX;
        const vy = by - posY;
        posX = bx;
        posY = by;

        if (Math.hypot(vx, vy) > 0.3) {
          const headingDeg = Math.atan2(vy, vx) * (180 / Math.PI) + 90;
          const deltaToHeading = shortestAngleDelta(-12, headingDeg);
          const targetRot =
            -12 + Math.max(-42, Math.min(42, deltaToHeading * 0.55));
          currentRot += shortestAngleDelta(currentRot, targetRot) * 0.18;
        }

        gsap.set(butterflyEl, {
          x: posX,
          y: posY,
          rotation: currentRot,
        });

        const distSinceEmit = Math.hypot(posX - lastEmitX, posY - lastEmitY);
        if (distSinceEmit > 18 && t > 0.08 && t < 0.92) {
          lastEmitX = posX;
          lastEmitY = posY;
          emitSparkle(posX, posY, vx, vy);
        }
      },
      onComplete: () => {
        isEntering = false;
        restingX = posX;
        restingY = posY;
        lastEmitX = posX;
        lastEmitY = posY;
      },
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      mouseX = event.clientX;
      mouseY = event.clientY;
      lastMoveTime = performance.now();
      hasPointer = true;

      if (!isEntering) {
        showButterfly();
      }
    };

    const handlePointerLeave = () => {
      hideButterfly();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        hideButterfly();
      }
    };

    gsap.ticker.add(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      entranceFade.kill();
      entranceTween.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      gsap.killTweensOf(butterflyEl);
      pool.forEach((p) => {
        if (p.el) gsap.killTweensOf(p.el);
      });
    };
  }, [isEligible]);

  const poolIndices = useMemo(
    () => Array.from({ length: POOL_SIZE }, (_, idx) => idx),
    []
  );

  if (!isEligible) return null;

  return (
    <div className="butterfly-overlay" aria-hidden="true">
      {/* Pooled sparkle trail layer */}
      {poolIndices.map((idx) => {
        const isStar = idx >= STAR_THRESHOLD;
        return (
          <span
            key={idx}
            ref={(el) => {
              poolRef.current[idx].el = el;
            }}
            className={`butterfly-sparkle ${isStar ? 'butterfly-sparkle--star' : 'butterfly-sparkle--dot'}`}
          >
            {isStar && (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
              </svg>
            )}
          </span>
        );
      })}

      {/* Butterfly companion */}
      <div ref={butterflyRef} className="butterfly-cursor">
        <div ref={wingsRef} className="butterfly-wings">
          <img
            src={butterflyImg}
            alt=""
            className="butterfly-wing butterfly-wing--left"
            draggable={false}
          />
          <img
            src={butterflyImg}
            alt=""
            className="butterfly-wing butterfly-wing--right"
            draggable={false}
          />
          <img
            src={butterflyImg}
            alt=""
            className="butterfly-body"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
