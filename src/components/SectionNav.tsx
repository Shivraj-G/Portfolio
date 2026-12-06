import { SECTIONS } from '../config/sections';
import './SectionNav.css';

interface SectionNavProps {
  activeIndex: number;
  isReady: boolean;
  onSelectStop: (index: number) => void;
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
            <li key={section.id} className="section-nav__item">
              <button
                type="button"
                className={`section-nav__btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectStop(idx)}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="section-nav__tooltip" aria-hidden="true">
                  {section.label}
                </span>
                <span className="section-nav__dot" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
