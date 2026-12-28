import { SECTIONS } from '../config/sections';
import './SectionNav.css';

interface SectionNavProps {
  activeIndex: number;
  isReady: boolean;
  onSelectStop: (index: number) => void;
}

function CloudShape({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <svg className="section-nav__cloud-svg" viewBox="0 0 64 38" aria-hidden="true">
        <g className="section-nav__cloud-fill">
          <rect x="8" y="19" width="46" height="14" rx="7" />
          <circle cx="20" cy="19" r="9.5" />
          <circle cx="35" cy="15.5" r="12" />
          <circle cx="46" cy="21" r="7.5" />
        </g>
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg className="section-nav__cloud-svg" viewBox="0 0 64 38" aria-hidden="true">
        <g className="section-nav__cloud-fill">
          <rect x="9" y="19" width="46" height="14" rx="7" />
          <circle cx="19" cy="21" r="7.5" />
          <circle cx="31" cy="16" r="11.5" />
          <circle cx="45" cy="18.5" r="9.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="section-nav__cloud-svg" viewBox="0 0 64 38" aria-hidden="true">
      <g className="section-nav__cloud-fill">
        <rect x="6" y="19" width="52" height="14" rx="7" />
        <circle cx="17" cy="20" r="8.5" />
        <circle cx="32" cy="14" r="12.5" />
        <circle cx="47" cy="19.5" r="9" />
      </g>
    </svg>
  );
}

export function SectionNav({
  activeIndex,
  isReady,
  onSelectStop,
}: SectionNavProps) {
  return (
    <nav
      className={`section-nav ${isReady ? 'section-nav--ready' : ''}`}
      aria-label="Portfolio sections"
    >
      <ul className="section-nav__list">
        {SECTIONS.map((section, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={section.id}
              className="section-nav__item"
              style={{ '--cloud-delay': `${idx * -1.4}s` } as React.CSSProperties}
            >
              <button
                type="button"
                className={`section-nav__btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectStop(idx)}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <CloudShape variant={idx % 3} />
                <span className="section-nav__cloud-core" aria-hidden="true" />
                <span className="section-nav__tooltip" aria-hidden="true">
                  {section.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
