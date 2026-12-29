import type { CSSProperties } from 'react';
import img1Character from '../../assets/static/img1characterAdjusted.png';
import thoughtImg from '../../assets/thought.png';
import { GlassVines } from '../components/GlassVines';
import { MinecraftNameTag } from '../components/MinecraftNameTag';
import { PORTFOLIO_CONTENT } from '../content';
import './HomeSection.css';

interface HomeSectionProps {
  isReady: boolean;
  renderedFrame: number;
  reducedMotion: boolean;
  homeDeskY: number | null;
  onScrollToNext: () => void;
}

const FADE_START_FRAME = 1.02;
const FADE_END_FRAME = 1.45;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function HomeSection({
  isReady,
  renderedFrame,
  reducedMotion,
  homeDeskY,
  onScrollToNext,
}: HomeSectionProps) {
  const fadeProgress = clamp01(
    (renderedFrame - FADE_START_FRAME) / (FADE_END_FRAME - FADE_START_FRAME)
  );
  const scrollOpacity = reducedMotion
    ? renderedFrame < 1.5
      ? 1
      : 0
    : 1 - fadeProgress;

  const isInteractive = isReady && scrollOpacity > 0.12;
  const translateY = reducedMotion ? 0 : -fadeProgress * 24;

  const deskStyle = {
    '--home-desk-y': homeDeskY !== null ? `${homeDeskY}px` : '80.7%',
  } as CSSProperties;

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
        ...deskStyle,
      }}
    >
      <div className="home-section__scrim" aria-hidden="true" />

      <div className="home-section__card glass-panel glass-panel--interactive">
        <GlassVines variant="home" />
        <h1 className="home-section__name">{PORTFOLIO_CONTENT.home.name}</h1>
        <p className="home-section__tagline">{PORTFOLIO_CONTENT.home.tagline}</p>
      </div>

      {/* Independent responsive character stage seated flush on the img1bg wooden desk */}
      <div className="home-character-stage" aria-hidden="true">
        <img
          src={img1Character}
          alt="Seated developer character at wooden desk"
          className="home-character__img"
          decoding="async"
        />

        <MinecraftNameTag
          isReady={isReady}
          renderedFrame={renderedFrame}
          reducedMotion={reducedMotion}
        />

        <div className="home-thought-anchor">
          <img
            src={thoughtImg}
            alt="Everything that is real was imagined first."
            className="home-thought__img"
            decoding="async"
          />
        </div>
      </div>

      <button
        type="button"
        className="home-section__scroll-hint glass-pill"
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
