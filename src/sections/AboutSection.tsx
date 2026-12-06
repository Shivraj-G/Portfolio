import { PORTFOLIO_CONTENT } from '../content';
import './AboutSection.css';

interface AboutSectionProps {
  isReady: boolean;
  renderedFrame: number;
  reducedMotion: boolean;
}

const ENTER_START = 72.0;
const ENTER_END = 90.0;
const EXIT_START = 90.5;
const EXIT_END = 106.0;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function AboutSection({
  isReady,
  renderedFrame,
  reducedMotion,
}: AboutSectionProps) {
  let visibility = 0;
  let offsetX = 0;

  if (reducedMotion) {
    visibility = renderedFrame >= 82.0 && renderedFrame <= 98.0 ? 1 : 0;
  } else if (renderedFrame >= ENTER_START && renderedFrame <= EXIT_END) {
    if (renderedFrame <= ENTER_END) {
      const t = clamp01((renderedFrame - ENTER_START) / (ENTER_END - ENTER_START));
      visibility = t;
      offsetX = (1 - t) * -28;
    } else if (renderedFrame <= EXIT_START) {
      visibility = 1;
      offsetX = 0;
    } else {
      const t = clamp01((renderedFrame - EXIT_START) / (EXIT_END - EXIT_START));
      visibility = 1 - t;
      offsetX = -t * 24;
    }
  }

  const isInteractive = isReady && visibility > 0.12;

  return (
    <section
      id="about"
      className="about-section"
      aria-label="About"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? visibility : 0,
        transform: `translate3d(${offsetX}px, 0, 0)`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <div className="about-section__scrim" aria-hidden="true" />

      <article className="about-section__card">
        <span className="about-section__eyebrow">
          {PORTFOLIO_CONTENT.about.eyebrow}
        </span>
        <h2 className="about-section__heading">
          {PORTFOLIO_CONTENT.about.heading}
        </h2>
        <div className="about-section__body">
          {PORTFOLIO_CONTENT.about.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>
    </section>
  );
}
