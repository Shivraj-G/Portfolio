import { PORTFOLIO_CONTENT, type ProjectItem } from '../content';
import type { PixelRect } from '../engine/coverMath';
import './ProjectsSection.css';

interface ProjectsSectionProps {
  isReady: boolean;
  renderedFrame: number;
  reducedMotion: boolean;
  laptopScreenRect: PixelRect | null;
  viewportWidth: number;
  subStepIndex: number;
  onSelectSubStep: (index: number) => void;
  onNextSection: () => void;
}

const ENTER_START = 122.0;
const ENTER_END = 134.0;
const EXIT_START = 134.5;
const EXIT_END = 148.0;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.imageSrc) {
    return (
      <img
        className="laptop-project__img"
        src={project.imageSrc}
        alt={project.imageAlt}
      />
    );
  }

  if (project.id === 'kaizen-ai') {
    return (
      <div
        className="laptop-preview laptop-preview--terminal"
        role="img"
        aria-label={project.imageAlt}
      >
        <div className="preview-term__bar">
          <span />
          <span />
          <span />
          <small>kaizen-cli</small>
        </div>
        <div className="preview-term__lines">
          <p className="preview-term__cmd">$ kaizen &quot;summarize RAG evals&quot;</p>
          <p className="preview-term__meta">▸ ollama: qwen2.5-coder · local</p>
          <p className="preview-term__meta">▸ tool: duckduckgo.search(3)</p>
          <p className="preview-term__out">✓ Synthesized 3 sources in 1.4s</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="laptop-preview laptop-preview--quest"
      role="img"
      aria-label={project.imageAlt}
      style={{ background: project.accentGradient }}
    >
      <div className="preview-quest__header">
        <span className="preview-quest__badge">LVL 14</span>
        <div className="preview-quest__xp">
          <span style={{ width: '72%' }} />
        </div>
      </div>
      <div className="preview-quest__cards">
        <div className="preview-quest__mini">
          <strong>Bounty #42</strong>
          <span>+250 XP</span>
        </div>
        <div className="preview-quest__mini">
          <strong>API Guild</strong>
          <span>+180 XP</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({
  isReady,
  renderedFrame,
  reducedMotion,
  laptopScreenRect,
  viewportWidth,
  subStepIndex,
  onSelectSubStep,
  onNextSection,
}: ProjectsSectionProps) {
  let visibility = 0;

  if (reducedMotion) {
    visibility = renderedFrame >= 128.0 && renderedFrame <= 140.0 ? 1 : 0;
  } else if (renderedFrame >= ENTER_START && renderedFrame <= EXIT_END) {
    if (renderedFrame <= ENTER_END) {
      visibility = clamp01((renderedFrame - ENTER_START) / (ENTER_END - ENTER_START));
    } else if (renderedFrame <= EXIT_START) {
      visibility = 1;
    } else {
      visibility = 1 - clamp01((renderedFrame - EXIT_START) / (EXIT_END - EXIT_START));
    }
  }

  const isInteractive = isReady && visibility > 0.2;
  const projects = PORTFOLIO_CONTENT.projects.items;
  const openSourceItems = PORTFOLIO_CONTENT.projects.openSourceItems;
  const totalSlides = projects.length + 1;
  const activeSlide = Math.max(0, Math.min(totalSlides - 1, subStepIndex));

  // Clamp horizontal edges on narrow mobile viewports so the screen never overflows 100vw
  const safeMargin = 8;
  const rawLeft = laptopScreenRect?.left ?? 0;
  const rawWidth = laptopScreenRect?.width ?? 400;
  const clampedLeft = Math.max(safeMargin, rawLeft);
  const clampedWidth = Math.max(
    200,
    Math.min(viewportWidth - clampedLeft - safeMargin, rawWidth - (clampedLeft - rawLeft))
  );

  const screenStyle = laptopScreenRect
    ? {
        left: `${clampedLeft}px`,
        top: `${laptopScreenRect.top}px`,
        width: `${clampedWidth}px`,
        height: `${laptopScreenRect.height}px`,
      }
    : undefined;

  const slideTitles = [
    ...projects.map((p) => p.title),
    'Open Source',
  ];

  return (
    <section
      id="projects"
      className="projects-section"
      aria-label="Projects"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? visibility : 0,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <h2 className="sr-only">{PORTFOLIO_CONTENT.projects.eyebrow}</h2>

      <div className="laptop-screen" style={screenStyle}>
        <header className="laptop-screen__topbar">
          <div className="laptop-screen__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <nav className="laptop-screen__tabs" aria-label="Project slides">
            {slideTitles.map((title, idx) => (
              <button
                key={title}
                type="button"
                className={`laptop-screen__tab ${idx === activeSlide ? 'is-active' : ''}`}
                onClick={() => onSelectSubStep(idx)}
                tabIndex={isInteractive ? 0 : -1}
              >
                {title}
              </button>
            ))}
          </nav>

          <span className="laptop-screen__counter" aria-live="polite">
            {activeSlide + 1}/{totalSlides}
          </span>
        </header>

        <div className="laptop-screen__viewport">
          {projects.map((project, idx) => {
            const delta = idx - activeSlide;
            const slideActive = idx === activeSlide;
            const translateX = reducedMotion ? 0 : delta * 24;

            return (
              <article
                key={project.id}
                className={`laptop-slide laptop-slide--project ${slideActive ? 'is-active' : ''}`}
                aria-hidden={!slideActive}
                style={{
                  opacity: slideActive ? 1 : 0,
                  transform: `translate3d(${translateX}px, 0, 0)`,
                  pointerEvents: isInteractive && slideActive ? 'auto' : 'none',
                }}
              >
                <div className="laptop-project__media">
                  <ProjectPreview project={project} />
                </div>

                <div className="laptop-project__info">
                  <h3 className="laptop-project__title">{project.title}</h3>
                  <p className="laptop-project__desc">{project.description}</p>

                  <ul className="laptop-project__tags" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="laptop-project__links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="laptop-link laptop-link--primary"
                        tabIndex={isInteractive && slideActive ? 0 : -1}
                      >
                        Live ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="laptop-link"
                        tabIndex={isInteractive && slideActive ? 0 : -1}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Open Source Contributions step */}
          {(() => {
            const ossIdx = projects.length;
            const ossActive = activeSlide === ossIdx;
            const delta = ossIdx - activeSlide;
            const translateX = reducedMotion ? 0 : delta * 24;

            return (
              <article
                className={`laptop-slide laptop-slide--oss ${ossActive ? 'is-active' : ''}`}
                aria-hidden={!ossActive}
                style={{
                  opacity: ossActive ? 1 : 0,
                  transform: `translate3d(${translateX}px, 0, 0)`,
                  pointerEvents: isInteractive && ossActive ? 'auto' : 'none',
                }}
              >
                <div className="laptop-oss__header">
                  <h3 className="laptop-oss__title">
                    {PORTFOLIO_CONTENT.projects.openSourceTitle}
                  </h3>
                  <button
                    type="button"
                    className="laptop-oss__continue"
                    onClick={onNextSection}
                    tabIndex={isInteractive && ossActive ? 0 : -1}
                  >
                    Continue →
                  </button>
                </div>

                <ul className="laptop-oss__list">
                  {openSourceItems.map((item) => (
                    <li key={item.repo} className="laptop-oss__item">
                      <div className="laptop-oss__row">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="laptop-oss__repo"
                          tabIndex={isInteractive && ossActive ? 0 : -1}
                        >
                          {item.repo} ↗
                        </a>
                        <span
                          className={`laptop-oss__badge laptop-oss__badge--${item.status.toLowerCase()}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="laptop-oss__desc">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })()}
        </div>

        <footer className="laptop-screen__footer">
          <div className="laptop-screen__pips" aria-hidden="true">
            {slideTitles.map((title, idx) => (
              <span
                key={title}
                className={`laptop-screen__pip ${idx === activeSlide ? 'is-active' : ''}`}
              />
            ))}
          </div>
          <span className="laptop-screen__hint">
            {activeSlide < totalSlides - 1
              ? 'Scroll for next project'
              : 'Scroll to step back into the meadow'}
          </span>
        </footer>
      </div>
    </section>
  );
}
