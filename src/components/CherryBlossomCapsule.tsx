import { useEffect, useRef, useState } from 'react';
import cherryBlossomBranchImg from '../../assets/CherryBlossomBranchwithChain.png';
import spotifyCapsuleImg from '../../assets/spotifycapsule.png';
import discordCapsuleImg from '../../assets/discordcapsule.png';
import discordCardImg from '../../assets/discordcard.png';
import xCapsuleImg from '../../assets/Xcapsule.png';
import xCardImg from '../../assets/Xcard.png';
import githubCapsuleImg from '../../assets/githubcapsule.png';
import githubCardImg from '../../assets/githubcard.png';
import riotgamesCapsuleImg from '../../assets/riotgamescapsule.png';
import './CherryBlossomCapsule.css';

interface CherryBlossomCapsuleProps {
  isReady: boolean;
}

interface CapsuleContentBox {
  leftPct: number;
  widthPct: number;
  centerYPct: number;
}

interface CapsuleHoverCard {
  src: string;
  alt: string;
  variant: 'landscape' | 'portrait';
}

interface CapsuleConfig {
  id: 'spotify' | 'discord' | 'x' | 'github' | 'riotgames';
  label: string;
  src: string;
  alt: string;
  href?: string;
  hasSpotifyEmbed?: boolean;
  hoverCard?: CapsuleHoverCard;
  box: CapsuleContentBox;
}

const SPOTIFY_PROFILE_URL =
  'https://open.spotify.com/user/3voh9pvu4slqpvtyeis9jvvia?si=969a33e3678c4ff3';

const SPOTIFY_EMBED_SRC =
  'https://open.spotify.com/embed/playlist/3SK2ZGz4xd2Rwsfz3aJPPz?utm_source=generator&si=19c13c40d3e34f14';

// Exact tight pill bounds measured from each PNG so every capsule renders uniformly on the chain.
const CAPSULES: CapsuleConfig[] = [
  {
    id: 'spotify',
    label: 'Open Sloth Spotify profile',
    src: spotifyCapsuleImg,
    alt: 'Sloth Spotify profile capsule',
    href: SPOTIFY_PROFILE_URL,
    hasSpotifyEmbed: true,
    box: { leftPct: 0, widthPct: 92.14, centerYPct: 50.54 },
  },
  {
    id: 'discord',
    label: 'Open Envy Discord profile',
    src: discordCapsuleImg,
    alt: 'Envy Discord profile capsule',
    href: 'https://discord.com/users/1507036297158725803',
    hoverCard: {
      src: discordCardImg,
      alt: 'Envy Discord profile card',
      variant: 'landscape',
    },
    box: { leftPct: 12.34, widthPct: 75.39, centerYPct: 50.01 },
  },
  {
    id: 'x',
    label: 'Open Pride X profile',
    src: xCapsuleImg,
    alt: 'Pride X profile capsule',
    href: 'https://x.com/TheSin_e',
    hoverCard: {
      src: xCardImg,
      alt: 'Pride X profile card',
      variant: 'landscape',
    },
    box: { leftPct: 9.69, widthPct: 69.61, centerYPct: 50.04 },
  },
  {
    id: 'github',
    label: 'Open Gluttony GitHub profile',
    src: githubCapsuleImg,
    alt: 'Gluttony Shivraj-G GitHub profile capsule',
    href: 'https://github.com/Shivraj-G',
    hoverCard: {
      src: githubCardImg,
      alt: 'Gluttony GitHub profile card',
      variant: 'portrait',
    },
    box: { leftPct: 12.42, widthPct: 75.24, centerYPct: 50.0 },
  },
  {
    id: 'riotgames',
    label: 'Wrath Riot Games profile',
    src: riotgamesCapsuleImg,
    alt: 'Wrath #thSin Riot Games profile capsule',
    box: { leftPct: 12.42, widthPct: 75.28, centerYPct: 50.0 },
  },
];

function CapsuleAppLogo({ id }: { id: CapsuleConfig['id'] }) {
  if (id === 'spotify') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#1db954" />
        <path
          d="M6.8 9.7c3.6-1.05 7.75-.75 10.9.95M7.6 12.8c3.05-.85 6.45-.58 9.15.82M8.4 15.7c2.45-.65 5.1-.45 7.25.65"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  if (id === 'discord') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#5865f2" />
        <path
          d="M16.2 8.3a9.2 9.2 0 0 0-2.25-.7l-.3.6a8.3 8.3 0 0 0-3.3 0l-.3-.6a9.2 9.2 0 0 0-2.25.7C6.4 10.4 6 12.45 6.2 14.48a9.3 9.3 0 0 0 2.75 1.38l.6-.96a5.9 5.9 0 0 1-.95-.46l.23-.18a6.6 6.6 0 0 0 6.34 0l.23.18c-.3.18-.62.34-.95.46l.6.96a9.3 9.3 0 0 0 2.75-1.38c.24-2.35-.4-4.38-1.6-6.18Zm-6.1 4.9c-.55 0-1-.5-1-1.1s.44-1.1 1-1.1 1 .5 1 1.1-.44 1.1-1 1.1Zm3.8 0c-.55 0-1-.5-1-1.1s.44-1.1 1-1.1 1 .5 1 1.1-.44 1.1-1 1.1Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (id === 'x') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#111318" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path
          d="M13.15 11.1 17.55 6h-1.04l-3.82 4.44L9.64 6H6.12l4.61 6.72L6.12 18h1.04l4.03-4.69L14.42 18h3.52l-4.79-6.9Zm-1.43 1.66-.47-.67L7.54 6.79h1.6l3 4.3.47.67 3.9 5.58h-1.6l-3.19-4.58Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#181b21" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path
          d="M12 5.4a6.6 6.6 0 0 0-2.09 12.86c.33.06.45-.14.45-.32v-1.13c-1.84.4-2.23-.88-2.23-.88-.3-.77-.74-.97-.74-.97-.6-.41.05-.4.05-.4.67.05 1.02.69 1.02.69.6 1.02 1.56.73 1.94.56.06-.43.23-.73.42-.9-1.47-.17-3.02-.73-3.02-3.28 0-.73.26-1.32.68-1.78-.07-.17-.3-.85.07-1.77 0 0 .56-.18 1.82.68a6.35 6.35 0 0 1 3.32 0c1.27-.86 1.82-.68 1.82-.68.36.92.13 1.6.07 1.77.42.46.68 1.05.68 1.78 0 2.56-1.55 3.11-3.03 3.27.24.2.45.61.45 1.24v1.84c0 .18.12.39.46.32A6.6 6.6 0 0 0 12 5.4Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#eb0029" />
      <path
        d="M12.3 6.2 6.6 8.9l1.2 5.2 1.9-.4-.5-3.4.9-.4.7 3.7 1.9-.4-.6-3.7.9-.4.7 3.7 1.9-.4-.5-3.5.9-.3.7 3.5 1.6-.4-.8-5.1-5.2-.9Zm-4.2 9.4 7.7-1.4-.5 2.7-6.7.8-.5-2.1Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function ChainLink() {
  return (
    <svg
      className="cherry-blossom-chain-link"
      viewBox="0 0 24 30"
      aria-hidden="true"
    >
      {/* Vertical iron link + eyelet matching CherryBlossomBranchwithChain.png */}
      <rect
        x="7"
        y="1"
        width="10"
        height="15"
        rx="5"
        fill="none"
        stroke="#161920"
        strokeWidth="4.6"
      />
      <rect
        x="7"
        y="1"
        width="10"
        height="15"
        rx="5"
        fill="none"
        stroke="#4b5463"
        strokeWidth="2.4"
      />
      <path
        d="M8.5 5.5v6"
        stroke="#9ba6b8"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <rect
        x="7"
        y="14"
        width="10"
        height="15"
        rx="5"
        fill="none"
        stroke="#161920"
        strokeWidth="4.6"
      />
      <rect
        x="7"
        y="14"
        width="10"
        height="15"
        rx="5"
        fill="none"
        stroke="#4b5463"
        strokeWidth="2.4"
      />
      <path
        d="M8.5 18.5v6"
        stroke="#9ba6b8"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function CherryBlossomCapsule({ isReady }: CherryBlossomCapsuleProps) {
  const [hoveredCapsuleId, setHoveredCapsuleId] = useState<string | null>(null);
  const [hasActivatedSpotify, setHasActivatedSpotify] = useState(false);

  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (!isReady) {
      clearCloseTimer();
      setHoveredCapsuleId(null);
    }
  }, [isReady]);

  useEffect(() => {
    if (!hoveredCapsuleId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        clearCloseTimer();
        setHoveredCapsuleId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hoveredCapsuleId]);

  const handleCapsuleEnter = (capsule: CapsuleConfig) => {
    if (!isReady) return;
    clearCloseTimer();
    if (capsule.hasSpotifyEmbed) {
      setHasActivatedSpotify(true);
    }
    setHoveredCapsuleId(capsule.id);
  };

  const handleCapsuleLeave = (capsuleId: string) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredCapsuleId((prev) => (prev === capsuleId ? null : prev));
    }, 160);
  };

  return (
    <div
      className={`cherry-blossom-corner ${isReady ? 'is-ready' : ''}`}
      aria-hidden={!isReady}
    >
      <div className="cherry-blossom-corner__anchor">
        <img
          src={cherryBlossomBranchImg}
          alt=""
          aria-hidden="true"
          className="cherry-blossom-corner__img"
          decoding="async"
        />

        <div
          className="cherry-blossom-capsule-chain"
          style={{ pointerEvents: isReady ? 'auto' : 'none' }}
        >
          {CAPSULES.map((capsule, idx) => {
            const imgStyle = {
              width: `${(100 / capsule.box.widthPct) * 100}%`,
              left: `${-(capsule.box.leftPct / capsule.box.widthPct) * 100}%`,
              top: '50%',
              transform: `translateY(-${capsule.box.centerYPct}%)`,
            };

            const pillContent = (
              <>
                <span className="cherry-blossom-app-badge" aria-hidden="true">
                  <CapsuleAppLogo id={capsule.id} />
                </span>
                <div className="cherry-blossom-pill-frame">
                  <img
                    src={capsule.src}
                    alt={capsule.alt}
                    className="cherry-blossom-pill-img"
                    style={imgStyle}
                    decoding="async"
                  />
                </div>
              </>
            );

            const hasPopup = Boolean(capsule.hasSpotifyEmbed || capsule.hoverCard);
            const isOpen = isReady && hoveredCapsuleId === capsule.id;
            const embedVariantClass = capsule.hoverCard
              ? capsule.hoverCard.variant === 'portrait'
                ? 'cherry-blossom-embed--card cherry-blossom-embed--portrait'
                : 'cherry-blossom-embed--card'
              : '';

            return (
              <div
                key={capsule.id}
                className={`cherry-blossom-capsule-node ${isOpen ? 'is-active' : ''}`}
              >
                {idx > 0 && <ChainLink />}

                {hasPopup ? (
                  <div
                    className={`cherry-blossom-capsule-zone ${isOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => handleCapsuleEnter(capsule)}
                    onMouseLeave={() => handleCapsuleLeave(capsule.id)}
                    onFocus={() => handleCapsuleEnter(capsule)}
                    onBlur={() => handleCapsuleLeave(capsule.id)}
                  >
                    <a
                      href={capsule.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cherry-blossom-capsule-trigger"
                      aria-label={capsule.label}
                      tabIndex={isReady ? 0 : -1}
                    >
                      {pillContent}
                    </a>

                    <div
                      className={`cherry-blossom-embed ${embedVariantClass} ${isOpen ? 'is-open' : ''}`.trim()}
                      aria-hidden={!isOpen}
                    >
                      {capsule.hasSpotifyEmbed && hasActivatedSpotify && (
                        <div className="cherry-blossom-embed__frame glass-panel">
                          <iframe
                            data-testid="embed-iframe"
                            title="Spotify playlist player"
                            style={{ borderRadius: '12px', border: 0, display: 'block' }}
                            src={SPOTIFY_EMBED_SRC}
                            width="100%"
                            height="152"
                            allowFullScreen
                            allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                          />
                        </div>
                      )}

                      {capsule.hoverCard && (
                        <div className="cherry-blossom-embed__frame glass-panel">
                          <img
                            src={capsule.hoverCard.src}
                            alt={capsule.hoverCard.alt}
                            className="cherry-blossom-embed__card-img"
                            decoding="async"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ) : capsule.href ? (
                  <a
                    href={capsule.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cherry-blossom-capsule-trigger"
                    aria-label={capsule.label}
                    tabIndex={isReady ? 0 : -1}
                  >
                    {pillContent}
                  </a>
                ) : (
                  <div className="cherry-blossom-capsule-static" aria-label={capsule.label}>
                    {pillContent}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
