import { useEffect, type CSSProperties } from 'react';
import coldCaseImg from '../../assets/projects/coldcase.png';
import githubImg from '../../assets/projects/github.png';
import kaizenImg from '../../assets/projects/Kaizen AI Agent.png';
import questBoardImg from '../../assets/projects/QuestBoard.png';
import monitorImg from '../../assets/static/monitor.png';
import {
  BehindBuildSearchBar,
  BehindBuildWindow,
} from '../components/BehindBuildWindow';
import { GlassVines } from '../components/GlassVines';
import { PORTFOLIO_CONTENT, type ProjectItem } from '../content';
import './ProjectsSection.css';

interface ProjectsSectionProps {
  isReady: boolean;
  renderedFrame: number;
  reducedMotion: boolean;
  projectsDeskY: number | null;
  viewportWidth: number;
  selectedIndex: number;
  onSelectProject: (index: number) => void;
  isBuildOpen: boolean;
  onBuildOpenChange: (open: boolean) => void;
}

const ENTER_START = 1.65;
const ENTER_END = 2.0;
const EXIT_START = 2.02;
const EXIT_END = 2.38;

const PROJECT_SCREENSHOTS: Record<string, string> = {
  'quest-board': questBoardImg,
  'kaizen-ai': kaizenImg,
  'cold-case': coldCaseImg,
};

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function getProjectImage(project: ProjectItem): string | undefined {
  return project.imageSrc ?? PROJECT_SCREENSHOTS[project.id];
}

export function ProjectsSection({
  isReady,
  renderedFrame,
  reducedMotion,
  projectsDeskY,
  viewportWidth,
  selectedIndex,
  onSelectProject,
  isBuildOpen,
  onBuildOpenChange,
}: ProjectsSectionProps) {
  let visibility = 0;

  if (reducedMotion) {
    visibility = renderedFrame >= 1.5 && renderedFrame <= 2.5 ? 1 : 0;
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

  useEffect(() => {
    if (!isInteractive && isBuildOpen) {
      onBuildOpenChange(false);
    }
  }, [isInteractive, isBuildOpen, onBuildOpenChange]);

  const projects = PORTFOLIO_CONTENT.projects.items;
  const totalSlides = projects.length + 1;
  const activeSlide = Math.max(0, Math.min(totalSlides - 1, selectedIndex));
  const isNarrow = viewportWidth <= 900;

  const deskStyle = {
    '--projects-desk-y': projectsDeskY !== null ? `${projectsDeskY}px` : '88.5%',
  } as CSSProperties;

  const selectorItems = [
    ...projects.map((p, idx) => ({
      index: idx,
      num: `0${idx + 1}`,
      title: p.title,
      subtitle: p.subtitle,
      statusTags: p.statusTags ?? [],
      githubUrl: p.githubUrl,
    })),
    {
      index: projects.length,
      num: `0${projects.length + 1}`,
      title: PORTFOLIO_CONTENT.projects.openSourceTitle,
      subtitle: PORTFOLIO_CONTENT.projects.openSourceSubtitle,
      statusTags: ['Community'],
      githubUrl: PORTFOLIO_CONTENT.projects.openSourceGithubUrl,
    },
  ];

  return (
    <section
      id="projects"
      className={`projects-section ${isNarrow ? 'projects-section--mobile' : ''}`}
      aria-label="Projects"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? visibility : 0,
        pointerEvents: isInteractive ? 'auto' : 'none',
        ...deskStyle,
      }}
    >
      {/* Left workspace: "Selected Work" heading + clean 2x2 grid of project cards */}
      <div className="projects-workspace">
        <div className="projects-header-wrap">
          <header className="projects-header">
            <h2 className="projects-header__title">
              {PORTFOLIO_CONTENT.projects.eyebrow}
            </h2>
          </header>
        </div>

        <nav className="projects-grid" aria-label="Select a project">
          <GlassVines variant="projects" />
          {selectorItems.map((item) => {
            const active = item.index === activeSlide;
            return (
              <div
                key={item.title}
                className={`projects-card glass-panel glass-panel--interactive ${
                  item.index < 2 ? 'projects-card--top-row' : ''
                } ${active ? 'is-active' : ''}`}
              >
                <button
                  type="button"
                  className="projects-card__hit"
                  onClick={() => onSelectProject(item.index)}
                  aria-pressed={active}
                  aria-label={`Select ${item.title}`}
                  tabIndex={isInteractive ? 0 : -1}
                />

                <div className="projects-card__top">
                  <div className="projects-card__left-tags">
                    <span className="projects-card__num">{item.num}</span>
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="projects-card__github"
                        aria-label={`${item.title} on GitHub`}
                        style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
                        tabIndex={isInteractive ? 0 : -1}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                  <div className="projects-card__badges">
                    {item.statusTags.map((status) => (
                      <span
                        key={status}
                        className={`projects-card__status projects-card__status--${status.toLowerCase()}`}
                      >
                        {status}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="projects-card__content">
                  <strong className="projects-card__title">{item.title}</strong>
                  <p className="projects-card__sub">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Right / bottom independent responsive monitor stage seated on img2projectslid's desk */}
      <div className="projects-monitor-stage">
        <BehindBuildSearchBar
          isOpen={isBuildOpen}
          isInteractive={isInteractive}
          onOpen={() => onBuildOpenChange(true)}
        />

        <div className="monitor-screen laptop-screen">
          <div className="laptop-screen__viewport">
            {projects.map((project, idx) => {
              const slideActive = idx === activeSlide;
              const imgSrc = getProjectImage(project);
              const fitMode = project.imageFit ?? 'contain';

              return (
                <div
                  key={project.id}
                  className={`laptop-slide laptop-slide--media ${slideActive ? 'is-active' : ''}`}
                  aria-hidden={!slideActive}
                  style={{
                    opacity: slideActive ? 1 : 0,
                    pointerEvents: isInteractive && slideActive ? 'auto' : 'none',
                    background: project.screenBg ?? '#0e0c08',
                  }}
                >
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={project.imageAlt}
                      className={`laptop-screen__photo laptop-screen__photo--${fitMode}`}
                    />
                  ) : null}
                </div>
              );
            })}

            {/* Open Source slide inside monitor: display GitHub graphic */}
            {(() => {
              const ossIdx = projects.length;
              const ossActive = activeSlide === ossIdx;

              return (
                <div
                  className={`laptop-slide laptop-slide--media ${ossActive ? 'is-active' : ''}`}
                  aria-hidden={!ossActive}
                  style={{
                    opacity: ossActive ? 1 : 0,
                    pointerEvents: isInteractive && ossActive ? 'auto' : 'none',
                    background: '#0d1117',
                  }}
                >
                  <img
                    src={githubImg}
                    alt="GitHub profile and open source contributions screenshot for Shivraj-G"
                    className="laptop-screen__photo laptop-screen__photo--contain"
                  />
                </div>
              );
            })()}
          </div>
        </div>

        <img
          src={monitorImg}
          alt="Vine-wrapped wooden desk monitor displaying selected build"
          className="projects-monitor__frame"
          decoding="async"
        />
      </div>

      {/* Expandable 3-tab browser story modal rendered at section root */}
      <BehindBuildWindow
        projects={projects}
        activeProjectIndex={activeSlide}
        isOpen={isBuildOpen}
        onClose={() => onBuildOpenChange(false)}
        onSelectProject={onSelectProject}
      />
    </section>
  );
}
