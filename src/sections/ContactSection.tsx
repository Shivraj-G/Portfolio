import { PORTFOLIO_CONTENT } from '../content';
import './ContactSection.css';

interface ContactSectionProps {
  isReady: boolean;
  skyTiltProgress: number;
  reducedMotion: boolean;
  onBackToTop: () => void;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
        />
      </svg>
    );
  }
  if (key.includes('linkedin')) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.94 8.5H3.56V19.5h3.38V8.5Zm.22-3.55a1.96 1.96 0 0 0-1.98-1.95 1.95 1.95 0 1 0 0 3.9c1.1 0 1.98-.87 1.98-1.95ZM20.44 13.02c0-3.23-1.72-4.74-4.02-4.74-1.85 0-2.68 1.03-3.14 1.76V8.5H9.9c.05.97 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.35 1.87-1.35 1.32 0 1.85 1.02 1.85 2.51V19.5h3.32v-6.48Z"
        />
      </svg>
    );
  }
  if (key === 'x' || key.includes('twitter')) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.24 3H21.4l-6.9 7.89L22.6 21h-6.35l-4.97-6.5L5.6 21H2.44l7.38-8.44L2 3h6.51l4.49 5.94L18.24 3Zm-1.11 16.12h1.75L7.56 4.78H5.68l11.45 14.34Z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 5.5A2.5 2.5 0 0 0 1.5 8v8A2.5 2.5 0 0 0 4 18.5h16a2.5 2.5 0 0 0 2.5-2.5V8A2.5 2.5 0 0 0 20 5.5H4Zm0 2h16c.14 0 .27.04.38.1L12 13.02 3.62 7.6c.11-.06.24-.1.38-.1Zm16 9H4a.5.5 0 0 1-.5-.5V9.87l7.96 5.15a1 1 0 0 0 1.08 0l7.96-5.15V16a.5.5 0 0 1-.5.5Z"
      />
    </svg>
  );
}

export function ContactSection({
  isReady,
  skyTiltProgress,
  reducedMotion,
  onBackToTop,
}: ContactSectionProps) {
  const skyProgress = reducedMotion
    ? skyTiltProgress >= 0.5
      ? 1
      : 0
    : clamp01((skyTiltProgress - 0.12) / 0.88);

  const isInteractive = isReady && skyProgress > 0.2;
  const contentOffsetY = reducedMotion ? 0 : (1 - skyProgress) * 26;

  return (
    <section
      id="contact"
      className={`contact-section ${isInteractive ? 'contact-section--active' : ''}`}
      aria-label="Contact"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? skyProgress : 0,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      {/* Dreamy sky gradient treatment fading over the top of the final meadow frame */}
      <div className="contact-sky" aria-hidden="true">
        <div className="contact-cloud contact-cloud--1" />
        <div className="contact-cloud contact-cloud--2" />
        <div className="contact-cloud contact-cloud--3" />
      </div>

      <div
        className="contact-section__inner"
        style={{ transform: `translate3d(0, ${contentOffsetY}px, 0)` }}
      >
        <div className="contact-card glass-panel glass-panel--interactive">
          <h2 className="contact-card__heading">
            {PORTFOLIO_CONTENT.contact.heading}
          </h2>
          <p className="contact-card__subheading">
            {PORTFOLIO_CONTENT.contact.subheading}
          </p>

          <ul className="contact-socials" aria-label="Social links">
            {PORTFOLIO_CONTENT.contact.socials.map((social) => {
              const isMail = social.href.startsWith('mailto:');
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noreferrer noopener'}
                    className="contact-social-btn glass-subcard"
                    tabIndex={isInteractive ? 0 : -1}
                  >
                    <span className="contact-social-btn__icon">
                      <SocialIcon label={social.label} />
                    </span>
                    <span className="contact-social-btn__text">
                      <strong>{social.label}</strong>
                      <small>{social.handle}</small>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="contact-top-btn glass-pill"
            onClick={onBackToTop}
            tabIndex={isInteractive ? 0 : -1}
          >
            <span aria-hidden="true">↑</span>
            {PORTFOLIO_CONTENT.contact.backToTopLabel}
          </button>
        </div>

        <footer className="contact-footer glass-pill">
          <p>{PORTFOLIO_CONTENT.contact.footerNote}</p>
        </footer>
      </div>
    </section>
  );
}
