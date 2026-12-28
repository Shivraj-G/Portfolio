import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONTENT } from './content';
import {
  FrameCanvas,
  type EngineTelemetry,
  type FrameEngineController,
} from './engine/FrameCanvas';
import { preloadAllFrames, type LoadedFrame } from './engine/framePreloader';
import { LoadingScreen } from './components/LoadingScreen';
import { CherryBlossomCapsule } from './components/CherryBlossomCapsule';
import { SectionNav } from './components/SectionNav';
import { ButterflyCursor } from './components/ButterflyCursor';
import { SakuraRain } from './components/SakuraRain';
import { MinecraftNameTag } from './components/MinecraftNameTag';
import { HomeSection } from './sections/HomeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import './App.css';

export function App() {
  const [frames, setFrames] = useState<LoadedFrame[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<EngineTelemetry | null>(null);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  const engineRef = useRef<FrameEngineController | null>(null);

  useEffect(() => {
    let cancelled = false;

    preloadAllFrames((fraction) => {
      if (!cancelled) {
        setLoadProgress(fraction);
      }
    })
      .then((loaded) => {
        if (cancelled) return;
        setFrames(loaded);
        window.setTimeout(() => {
          if (!cancelled) {
            setIsLoaded(true);
          }
        }, 250);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load frames.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleControllerReady = useCallback((controller: FrameEngineController) => {
    engineRef.current = controller;
  }, []);

  const handleTelemetry = useCallback((next: EngineTelemetry) => {
    setTelemetry(next);
  }, []);

  const renderedFrame = telemetry?.renderedFrame ?? 1;
  const skyTiltProgress = telemetry?.skyTiltProgress ?? 0;
  const reducedMotion = telemetry?.reducedMotion ?? false;
  const isSkillsPageVisible =
    isLoaded && (reducedMotion ? renderedFrame >= 2.5 : renderedFrame >= 2.62);

  return (
    <div className="app-shell">
      <LoadingScreen
        progress={loadProgress}
        isVisible={!isLoaded && !loadError}
        label={PORTFOLIO_CONTENT.meta.loadingText}
      />

      {loadError && (
        <div className="error-banner" role="alert">
          Could not load frame sequence: {loadError}
        </div>
      )}

      {frames.length > 0 && (
        <FrameCanvas
          frames={frames}
          isReady={isLoaded}
          onControllerReady={handleControllerReady}
          onTelemetry={handleTelemetry}
        />
      )}

      <SectionNav
        activeIndex={telemetry?.stopIndex ?? 0}
        isReady={isLoaded}
        onSelectStop={(idx) => engineRef.current?.goToStop(idx, 0)}
      />

      <CherryBlossomCapsule isReady={isSkillsPageVisible} />

      <SakuraRain enabled={isLoaded} />

      <ButterflyCursor enabled={isLoaded} />

      <MinecraftNameTag
        isReady={isLoaded}
        renderedFrame={renderedFrame}
        position={telemetry?.characterHeadPos ?? null}
        reducedMotion={reducedMotion}
      />

      <main className="stage-overlay">
        <HomeSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
          thoughtPos={telemetry?.characterThoughtPos ?? null}
          onScrollToNext={() => engineRef.current?.stepBy(1)}
        />
        <ProjectsSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
          laptopScreenRect={telemetry?.laptopScreenRect ?? null}
          viewportWidth={telemetry?.viewport.width ?? 1280}
          selectedIndex={selectedProjectIndex}
          onSelectProject={setSelectedProjectIndex}
        />
        <SkillsSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          skyTiltProgress={skyTiltProgress}
          reducedMotion={reducedMotion}
        />
      </main>
    </div>
  );
}

export default App;
