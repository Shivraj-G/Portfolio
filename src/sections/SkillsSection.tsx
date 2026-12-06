import { PORTFOLIO_CONTENT } from '../content';
import './SkillsSection.css';

interface SkillsSectionProps {
  isReady: boolean;
  renderedFrame: number;
  skyTiltProgress: number;
  reducedMotion: boolean;
}

const ENTER_START = 184.0;
const ENTER_END = 201.0;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function SkillsSection({
  isReady,
  renderedFrame,
  skyTiltProgress,
  reducedMotion,
}: SkillsSectionProps) {
  let visibility = 0;
  let offsetY = 0;

  if (reducedMotion) {
    visibility = renderedFrame >= 194.0 && skyTiltProgress < 0.5 ? 1 : 0;
  } else if (renderedFrame >= ENTER_START) {
    const enterT = clamp01((renderedFrame - ENTER_START) / (ENTER_END - ENTER_START));
    const exitT = clamp01(skyTiltProgress / 0.45);
    visibility = enterT * (1 - exitT);
    offsetY = (1 - enterT) * 22 - exitT * 22;
  }

  const isInteractive = isReady && visibility > 0.15;
  const chipsRevealed = isReady && renderedFrame >= 191.0 && skyTiltProgress < 0.35;

  let chipRunningIndex = 0;

  return (
    <section
      id="skills"
      className={`skills-section ${chipsRevealed ? 'skills-section--revealed' : ''}`}
      aria-label="Skills and Plans"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? visibility : 0,
        transform: `translate3d(0, ${offsetY}px, 0)`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <div className="skills-section__scrim" aria-hidden="true" />

      <div className="skills-section__grid">
        {/* Card 1: Tech Stack */}
        <article className="skills-card">
          <header className="skills-card__header">
            <span className="skills-card__eyebrow">Toolkit</span>
            <h2 className="skills-card__title">
              {PORTFOLIO_CONTENT.skills.techStackTitle}
            </h2>
          </header>

          <div className="skills-groups">
            {PORTFOLIO_CONTENT.skills.techGroups.map((group) => (
              <div key={group.category} className="skills-group">
                <h3 className="skills-group__label">{group.category}</h3>
                <ul className="skills-chips">
                  {group.items.map((item) => {
                    const delayMs = reducedMotion ? 0 : chipRunningIndex * 38;
                    chipRunningIndex += 1;
                    return (
                      <li
                        key={item}
                        className="skills-chip"
                        style={{ transitionDelay: `${delayMs}ms` }}
                      >
                        <span className="skills-chip__dot" aria-hidden="true" />
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </article>

        {/* Card 2: Currently Learning / In Progress */}
        <article className="skills-card">
          <header className="skills-card__header">
            <span className="skills-card__eyebrow skills-card__eyebrow--pink">
              {PORTFOLIO_CONTENT.skills.learningSubtitle}
            </span>
            <h2 className="skills-card__title">
              {PORTFOLIO_CONTENT.skills.learningTitle}
            </h2>
          </header>

          <ul className="learning-list">
            {PORTFOLIO_CONTENT.skills.learningItems.map((item, idx) => {
              const delayMs = reducedMotion ? 0 : idx * 75;
              const statusClass = item.status.toLowerCase();
              return (
                <li
                  key={item.topic}
                  className="learning-item"
                  style={{ transitionDelay: `${delayMs}ms` }}
                >
                  <div className="learning-item__top">
                    <span className="learning-item__topic">{item.topic}</span>
                    <span
                      className={`learning-item__status learning-item__status--${statusClass}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="learning-item__detail">{item.detail}</p>
                  <div
                    className="learning-item__bar"
                    role="progressbar"
                    aria-valuenow={item.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${item.topic} progress`}
                  >
                    <div
                      className="learning-item__fill"
                      style={{
                        width: chipsRevealed ? `${item.progress}%` : '0%',
                        transitionDelay: `${delayMs + 100}ms`,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </article>
      </div>
    </section>
  );
}
