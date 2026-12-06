import { useEffect, useState } from 'react';
import type { EngineTelemetry } from '../engine/FrameCanvas';
import './DebugOverlay.css';

interface DebugOverlayProps {
  telemetry: EngineTelemetry | null;
}

export function DebugOverlay({ telemetry }: DebugOverlayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key.toLowerCase() === 'd' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        setVisible((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!visible) {
    return (
      <button
        type="button"
        className="debug-pill"
        onClick={() => setVisible(true)}
        aria-label="Show engine debug overlay"
      >
        Press <kbd>D</kbd> for debug
      </button>
    );
  }

  return (
    <aside className="debug-overlay" aria-label="Scroll engine debug telemetry">
      <div className="debug-overlay__header">
        <span className="debug-overlay__title">Engine Debug</span>
        <span className="debug-overlay__hint">
          Press <kbd>D</kbd> to hide
        </span>
      </div>

      {telemetry ? (
        <dl className="debug-overlay__grid">
          <dt>Stop</dt>
          <dd>
            {telemetry.stopIndex + 1} / {telemetry.totalStops} ({telemetry.section.id}
            {telemetry.subStepCount > 1
              ? ` · ${telemetry.subStepIndex + 1}/${telemetry.subStepCount}`
              : ''}
            )
          </dd>

          <dt>State</dt>
          <dd>
            {telemetry.isTransitioning
              ? `Auto-playing → ${telemetry.targetFrame}`
              : `Held at frame ${telemetry.targetFrame}`}
          </dd>

          <dt>Progress</dt>
          <dd>{(telemetry.scrollProgress * 100).toFixed(1)}%</dd>

          <dt>Rendered Frame</dt>
          <dd>
            {telemetry.renderedFrame.toFixed(2)} / {telemetry.totalFrames} (blend {(telemetry.blendFraction * 100).toFixed(0)}%)
          </dd>

          <dt>Focal Point</dt>
          <dd>
            x:{telemetry.focalPoint.x.toFixed(2)} y:{telemetry.focalPoint.y.toFixed(2)}{' '}
            {telemetry.isMobile ? '[mobile]' : '[desktop]'}
          </dd>

          <dt>Viewport</dt>
          <dd>
            {telemetry.viewport.width}×{telemetry.viewport.height} @{telemetry.viewport.dpr}x
          </dd>

          <dt>Reduced Motion</dt>
          <dd>{telemetry.reducedMotion ? 'on' : 'off'}</dd>
        </dl>
      ) : (
        <p className="debug-overlay__waiting">Initializing engine...</p>
      )}
    </aside>
  );
}
