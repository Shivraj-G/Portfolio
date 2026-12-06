import { PORTFOLIO_CONTENT } from '../content';
import './HomeSection.css';

interface HomeSectionProps {
  isReady: boolean;
  renderedFrame: number;
  reducedMotion: boolean;
  onScrollToNext: () => void;
}

const FADE_START_FRAME = 17.5;
const FADE_END_FRAME = 34.0;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function HomeSection({
  isReady,
  renderedFrame,
  reducedMotion,
  onScrollToNext,
}: HomeSectionProps) {
  const fadeProgress = clamp01(
    (renderedFrame - FADE_START_FRAME) / (FADE_END_FRAME - FADE_START_FRAME)
  );
  const scrollOpacity = reducedMotion
    ? renderedFrame < 26
      ? 1
      : 0
    : 1 - fadeProgress;

  const isInteractive = isReady && scrollOpacity > 0.12;
  const translateY = reducedMotion ? 0 : -fadeProgress * 24;

  return (
    <section
      id="home"
      className={`home-section ${isReady ? 'home-section--ready' : ''}`}
      aria-label="Home"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? scrollOpacity : 0,
        transform: `translate3d(0, ${translateY}px, 0)`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <div className="home-section__scrim" aria-hidden="true" />

      <div className="home-section__card">
        <div className="home-section__accent-dot" aria-hidden="true" />
        <h1 className="home-section__name">{PORTFOLIO_CONTENT.home.name}</h1>
        <p className="home-section__tagline">{PORTFOLIO_CONTENT.home.tagline}</p>
      </div>

      <button
        type="button"
        className="home-section__scroll-hint"
        onClick={onScrollToNext}
        tabIndex={isInteractive ? 0 : -1}
      >
        <span className="home-section__scroll-label">
          {PORTFOLIO_CONTENT.home.scrollHint}
        </span>
        <span className="home-section__scroll-track" aria-hidden="true">
          <span className="home-section__scroll-bob" />
        </span>
      </button>
    </section>
  );
}
