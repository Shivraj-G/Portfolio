import { useCallback, useEffect, useRef, useState } from 'react';
import type { SectionStopConfig } from './config/sections';
import { PORTFOLIO_CONTENT } from './content';
import {
  FrameCanvas,
  type EngineTelemetry,
  type FrameEngineController,
} from './engine/FrameCanvas';
import { preloadAllFrames, type LoadedFrame } from './engine/framePreloader';
import { LoadingScreen } from './components/LoadingScreen';
import { DebugOverlay } from './components/DebugOverlay';
import { SectionNav } from './components/SectionNav';
import { HomeSection } from './sections/HomeSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';
import './App.css';

export function App() {
  const [frames, setFrames] = useState<LoadedFrame[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<EngineTelemetry | null>(null);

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

  const getSubStepCount = useCallback((stop: SectionStopConfig) => {
    if (stop.id === 'projects') {
      return PORTFOLIO_CONTENT.projects.items.length + 1;
    }
    return 1;
  }, []);

  const renderedFrame = telemetry?.renderedFrame ?? 1;
  const skyTiltProgress = telemetry?.skyTiltProgress ?? 0;
  const reducedMotion = telemetry?.reducedMotion ?? false;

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
          getSubStepCount={getSubStepCount}
          onControllerReady={handleControllerReady}
          onTelemetry={handleTelemetry}
        />
      )}

      <SectionNav
        activeIndex={telemetry?.stopIndex ?? 0}
        isReady={isLoaded}
        onSelectStop={(idx) => engineRef.current?.goToStop(idx, 0)}
      />

      <DebugOverlay telemetry={telemetry} />

      <main className="stage-overlay">
        <HomeSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
          onScrollToNext={() => engineRef.current?.stepBy(1)}
        />
        <AboutSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
        />
        <ProjectsSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
          laptopScreenRect={telemetry?.laptopScreenRect ?? null}
          viewportWidth={telemetry?.viewport.width ?? 1280}
          subStepIndex={telemetry?.subStepIndex ?? 0}
          onSelectSubStep={(idx) => engineRef.current?.goToSubStep(idx)}
          onNextSection={() => engineRef.current?.stepBy(1)}
        />
        <SkillsSection
          isReady={isLoaded}
          renderedFrame={renderedFrame}
          skyTiltProgress={skyTiltProgress}
          reducedMotion={reducedMotion}
        />
        <ContactSection
          isReady={isLoaded}
          skyTiltProgress={skyTiltProgress}
          reducedMotion={reducedMotion}
          onBackToTop={() => engineRef.current?.goToStop(0, 0)}
        />
      </main>
    </div>
  );
}

export default App;
