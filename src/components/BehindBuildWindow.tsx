import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ProjectItem } from '../content';
import './BehindBuildWindow.css';

interface BehindBuildSearchBarProps {
  isOpen: boolean;
  isInteractive: boolean;
  onOpen: () => void;
}

interface BehindBuildWindowProps {
  projects: ProjectItem[];
  activeProjectIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (index: number) => void;
}

const TAB_LABELS: Record<string, string> = {
  'quest-board': 'Quest Board',
  'kaizen-ai': 'Kaizen',
  'cold-case': 'Cold Case',
};

function renderFormattedLine(line: string): ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    return token;
  });
}

function GlobeIcon() {
  return (
    <svg
      className="behind-build__globe"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="4.4" ry="9.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.2 9.2h17.6M3.2 14.8h17.6M12 2.8v18.4" stroke="currentColor" strokeWidth="1.35" fill="none" />
    </svg>
  );
}

/** Compact search pill mounted directly above the monitor's top wooden bezel. */
export function BehindBuildSearchBar({
  isOpen,
  isInteractive,
  onOpen,
}: BehindBuildSearchBarProps) {
  return (
    <div
      className="behind-build-bar-wrap"
      style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
    >
      <button
        type="button"
        className="behind-build-searchbar"
        onClick={onOpen}
        aria-expanded={isOpen}
        aria-label="Read behind the build"
        tabIndex={isInteractive ? 0 : -1}
      >
        <GlobeIcon />
        <span className="behind-build-searchbar__text">Read behind the build..</span>
      </button>
    </div>
  );
}

export function BehindBuildWindow({
  projects,
  activeProjectIndex,
  isOpen,
  onClose,
  onSelectProject,
}: BehindBuildWindowProps) {
  const buildProjects = projects.slice(0, 3);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const activeTabIndex =
    activeProjectIndex >= 0 && activeProjectIndex < buildProjects.length
      ? activeProjectIndex
      : 0;
  const currentProject = buildProjects[activeTabIndex];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeTabIndex, isOpen]);

  if (!currentProject) return null;

  const isLiked = Boolean(likedIds[currentProject.id]);

  return (
    <>
      {isOpen && (
        <div
          className="behind-build-backdrop"
          onClick={onClose}
          onWheel={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          onTouchMove={(event) => event.stopPropagation()}
          onTouchEnd={(event) => event.stopPropagation()}
          aria-hidden="true"
        />
      )}

      <aside
        className={`behind-build-window ${isOpen ? 'is-open' : ''}`}
        aria-label="Behind the build project story"
        aria-hidden={!isOpen}
        onWheel={(event) => event.stopPropagation()}
        onTouchStart={(event) => event.stopPropagation()}
        onTouchMove={(event) => event.stopPropagation()}
        onTouchEnd={(event) => event.stopPropagation()}
      >
        {/* Top 3-tab bar + close button */}
        <div className="behind-build-window__tabs" role="tablist" aria-label="Project stories">
          {buildProjects.map((project, idx) => {
            const tabActive = idx === activeTabIndex;
            const tabLabel = TAB_LABELS[project.id] ?? project.title;

            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={tabActive}
                className={`behind-build-tab ${tabActive ? 'is-active' : ''}`}
                onClick={() => onSelectProject(idx)}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className="behind-build-tab__label">{tabLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            className="behind-build-window__close"
            onClick={onClose}
            aria-label="Close behind the build window"
            tabIndex={isOpen ? 0 : -1}
          >
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Sage toolbar strip with Home, Heart, Chat icons + pill address bar */}
        <div className="behind-build-window__toolbar">
          <div className="behind-build-window__icons">
            <button
              type="button"
              className="behind-build-icon-btn"
              onClick={() => onSelectProject(0)}
              aria-label="Go to first project tab"
              tabIndex={isOpen ? 0 : -1}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M4 11.2L12 4.5l8 6.7V20a1 1 0 0 1-1 1h-4.6v-5.5h-4.8V21H5a1 1 0 0 1-1-1v-8.8Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            <button
              type="button"
              className={`behind-build-icon-btn ${isLiked ? 'is-liked' : ''}`}
              onClick={() =>
                setLikedIds((prev) => ({
                  ...prev,
                  [currentProject.id]: !prev[currentProject.id],
                }))
              }
              aria-label={`Like ${currentProject.title}`}
              aria-pressed={isLiked}
              tabIndex={isOpen ? 0 : -1}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path
                  d="M12 20.3S4.2 15 4.2 9.4A4.4 4.4 0 0 1 8.6 5c1.5 0 2.7.7 3.4 1.8A4.1 4.1 0 0 1 15.4 5a4.4 4.4 0 0 1 4.4 4.4c0 5.6-7.8 10.9-7.8 10.9Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            <span className="behind-build-icon-static" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="17" height="17">
                <path
                  d="M12 4.5c4.7 0 8.5 3.1 8.5 6.9 0 3.8-3.8 6.9-8.5 6.9-1.2 0-2.4-.2-3.4-.6l-3.7 1.7 1-3.1c-1.5-1.2-2.4-3-2.4-4.9 0-3.8 3.8-6.9 8.5-6.9Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>

          <div className="behind-build-window__address">
            <GlobeIcon />
            <span className="behind-build-window__url">
              behind-the-build/{currentProject.id}
            </span>
          </div>
        </div>

        {/* Cream browser content area with archived project write-up */}
        <div
          ref={bodyRef}
          className="behind-build-window__body"
          role="tabpanel"
          aria-label={currentProject.title}
        >
          <div className="behind-build-story__meta">
            <div className="behind-build-story__badges">
              {(currentProject.statusTags ?? []).map((tag) => (
                <span
                  key={tag}
                  className={`behind-build-story__status behind-build-story__status--${tag.toLowerCase()}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            {currentProject.githubUrl && (
              <a
                href={currentProject.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="behind-build-story__github"
                tabIndex={isOpen ? 0 : -1}
              >
                GitHub ↗
              </a>
            )}
          </div>

          <h3 className="behind-build-story__title">{currentProject.title}</h3>
          <p className="behind-build-story__subtitle">{currentProject.subtitle}</p>

          <div className="behind-build-story__paragraphs">
            {currentProject.overview.map((paragraph, idx) => (
              <p key={`${currentProject.id}-p-${idx}`}>
                {renderFormattedLine(paragraph)}
              </p>
            ))}
          </div>

          <ul className="behind-build-story__tags" aria-label="Tech stack">
            {currentProject.tags.map((tech) => (
              <li key={tech} className="behind-build-story__tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
