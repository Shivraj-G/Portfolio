import type { ReactNode } from 'react';

interface TechInventoryIconProps {
  name: string;
}

interface IconSpec {
  color: string;
  glyph: ReactNode;
}

const DEFAULT_COLOR = '#e2f2d5';

function getIconSpec(name: string): IconSpec {
  const key = name.trim().toLowerCase();

  if (key.includes('python')) {
    return {
      color: '#ffd86b',
      glyph: (
        <>
          <path d="M9 4h5a3 3 0 0 1 3 3v3H9V8H6.5A2.5 2.5 0 0 1 9 4Z" fill="#63b3ed" />
          <path d="M15 20h-5a3 3 0 0 1-3-3v-3h8v2h2.5A2.5 2.5 0 0 1 15 20Z" fill="#f6d365" />
          <circle cx="10.2" cy="6.2" r="0.9" fill="#182214" />
          <circle cx="13.8" cy="17.8" r="0.9" fill="#182214" />
        </>
      ),
    };
  }

  if (key.includes('javascript')) {
    return {
      color: '#f7df1e',
      glyph: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#f7df1e" />
          <path
            d="M11 10.5v4.3c0 1.3-.7 2-1.8 2-.7 0-1.3-.3-1.7-.9m8.9-4.7c-.4-.4-1.1-.6-1.8-.6-1 0-1.7.5-1.7 1.3 0 .8.6 1.2 1.8 1.5 1.3.3 1.9.8 1.9 1.7 0 1.1-.9 1.7-2.1 1.7-.9 0-1.7-.3-2.3-.8"
            stroke="#1b2416"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('typescript')) {
    return {
      color: '#63b3ed',
      glyph: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#3178c6" />
          <path
            d="M7 11h5m-2.5 0v6m7.2-5.4c-.5-.4-1.2-.6-1.9-.6-1 0-1.7.5-1.7 1.3 0 .8.6 1.2 1.8 1.5 1.3.3 2 .8 2 1.8 0 1.1-.9 1.8-2.2 1.8-.9 0-1.8-.3-2.4-.8"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('pydantic')) {
    return {
      color: '#f472b6',
      glyph: (
        <>
          <polygon
            points="12,3.5 19,7.5 19,16.5 12,20.5 5,16.5 5,7.5"
            fill="#db2777"
            fillOpacity="0.88"
            stroke="#fbcfe8"
            strokeWidth="1.2"
          />
          <path
            d="M8.8 12.2l2.1 2.2 4.5-4.8"
            stroke="#ffffff"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('sqlalchemy')) {
    return {
      color: '#fca5a5',
      glyph: (
        <>
          <path
            d="M9.5 4.5h5M10.5 4.5v4.3l-4.6 7.5A2 2 0 0 0 7.6 19.3h8.8a2 2 0 0 0 1.7-3L13.5 8.8V4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#dc2626"
            fillOpacity="0.28"
          />
          <path d="M7.8 15h8.4" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ),
    };
  }

  if (key.includes('alembic')) {
    return {
      color: '#5eead4',
      glyph: (
        <>
          <path
            d="M6.5 8.5L12 4.5l5.5 4M6.5 15l5.5-4 5.5 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="12" cy="18.2" r="1.6" fill="#fde047" />
        </>
      ),
    };
  }

  if (key.includes('jwt')) {
    return {
      color: '#fcd34d',
      glyph: (
        <>
          <path
            d="M12 3.8l6.5 2.7v5.2c0 4-2.8 7.3-6.5 8.5-3.7-1.2-6.5-4.5-6.5-8.5V6.5L12 3.8Z"
            fill="#b45309"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.2" r="1.7" fill="currentColor" />
          <path d="M12 11.9v3.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ),
    };
  }

  if (key.includes('rest') || key.includes('api')) {
    return {
      color: '#c4b5fd',
      glyph: (
        <>
          <path
            d="M7.5 7.5L4 12l3.5 4.5M16.5 7.5L20 12l-3.5 4.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M9.5 10.5h5m-1.5-1.8l1.8 1.8-1.8 1.8M14.5 13.5h-5m1.5-1.8L9.2 13.5l1.8 1.8"
            stroke="#fde68a"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('mysql')) {
    return {
      color: '#38bdf8',
      glyph: (
        <>
          <ellipse cx="12" cy="6.8" rx="6.2" ry="2.4" fill="#fb923c" />
          <path
            d="M5.8 6.8v9.8c0 1.32 2.78 2.4 6.2 2.4s6.2-1.08 6.2-2.4V6.8"
            stroke="#38bdf8"
            strokeWidth="1.6"
            fill="#0284c7"
            fillOpacity="0.28"
          />
          <path
            d="M7.8 12.2c1.4-.9 2.7-.9 4.2 0s2.8.9 4.2 0"
            stroke="#fed7aa"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key === 'sql' || key.includes('postgres')) {
    return {
      color: key.includes('postgres') ? '#90cdf4' : '#a3e635',
      glyph: (
        <>
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" fill="currentColor" opacity="0.95" />
          <path
            d="M5.5 6.5v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-5"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <path
            d="M5.5 11.5v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-5"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </>
      ),
    };
  }

  if (key.includes('linux')) {
    return {
      color: '#fde68a',
      glyph: (
        <>
          <ellipse cx="12" cy="13" rx="5.2" ry="6.5" fill="#1e293b" />
          <ellipse cx="12" cy="14" rx="3.4" ry="4.5" fill="#f8fafc" />
          <circle cx="10.4" cy="9.2" r="0.8" fill="#f8fafc" />
          <circle cx="13.6" cy="9.2" r="0.8" fill="#f8fafc" />
          <polygon points="10.5,11 13.5,11 12,12.6" fill="#facc15" />
          <ellipse cx="9.6" cy="19.3" rx="1.9" ry="1" fill="#facc15" />
          <ellipse cx="14.4" cy="19.3" rx="1.9" ry="1" fill="#facc15" />
        </>
      ),
    };
  }

  if (key.includes('wsl')) {
    return {
      color: '#7dd3fc',
      glyph: (
        <>
          <rect x="4.5" y="4.5" width="6.5" height="6.5" rx="1" fill="#38bdf8" />
          <rect x="12.5" y="4.5" width="6.5" height="6.5" rx="1" fill="#60a5fa" />
          <rect x="4.5" y="12.5" width="6.5" height="6.5" rx="1" fill="#0ea5e9" />
          <rect x="12.5" y="12.5" width="6.5" height="6.5" rx="1" fill="#14532d" stroke="#86efac" strokeWidth="1" />
          <path d="M14.2 14.8l1.6 1-1.6 1" stroke="#86efac" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      ),
    };
  }

  if (key.includes('vs code') || key.includes('vscode')) {
    return {
      color: '#38bdf8',
      glyph: (
        <>
          <path
            d="M17.8 4.4L14 6.2 7.2 12.6 4.8 10.7l-1.3.7v1.2l1.3.7 2.4-1.9L14 17.8l3.8 1.8 2.2-1.1V5.5l-2.2-1.1Zm-.8 3.2v8.8l-5.2-4.4L17 7.6Z"
            fill="#0284c7"
            stroke="#7dd3fc"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </>
      ),
    };
  }

  if (key.includes('postman')) {
    return {
      color: '#fb923c',
      glyph: (
        <>
          <circle cx="12" cy="12" r="7.8" fill="#f97316" stroke="#fed7aa" strokeWidth="1.1" />
          <path
            d="M8.5 14.5l5.8-5.8m-2.3.5l2.5 2.5"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="15.2" cy="8.8" r="1.4" fill="#fff" />
        </>
      ),
    };
  }

  if (key.includes('swagger')) {
    return {
      color: '#a3e635',
      glyph: (
        <>
          <circle cx="12" cy="12" r="8" fill="#65a30d" stroke="#d9f99d" strokeWidth="1.1" />
          <path
            d="M9.6 8.2c-.8 0-1.1.4-1.1 1.1v1.4c0 .6-.4 1-.9 1.3.5.3.9.7.9 1.3v1.4c0 .7.3 1.1 1.1 1.1M14.4 8.2c.8 0 1.1.4 1.1 1.1v1.4c0 .6.4 1 .9 1.3-.5.3-.9.7-.9 1.3v1.4c0 .7-.3 1.1-1.1 1.1"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="10.7" cy="12" r="0.7" fill="#fff" />
          <circle cx="13.3" cy="12" r="0.7" fill="#fff" />
        </>
      ),
    };
  }

  if (key.includes('bash')) {
    return {
      color: key.includes('linux') ? '#fde68a' : '#a7f3d0',
      glyph: (
        <>
          <rect
            x="3.5"
            y="5"
            width="17"
            height="14"
            rx="2.5"
            fill="#1b2a1e"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 10l3 2.3-3 2.3m4.5.4h4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('fastapi')) {
    return {
      color: '#5eead4',
      glyph: (
        <>
          <circle cx="12" cy="12" r="8.5" fill="#0d9488" stroke="#ccfbf1" strokeWidth="1.2" />
          <path d="M13 6.5L8.2 13h3.6l-.8 4.5 4.8-6.5h-3.6L13 6.5Z" fill="#ffffff" />
        </>
      ),
    };
  }

  if (key.includes('react')) {
    return {
      color: '#7dd3fc',
      glyph: (
        <>
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.4" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.4"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.4"
            transform="rotate(-60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('node')) {
    return {
      color: '#86efac',
      glyph: (
        <>
          <polygon
            points="12,3.5 19.5,7.8 19.5,16.2 12,20.5 4.5,16.2 4.5,7.8"
            fill="#166534"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M9.5 15V9l5 6V9"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('vite')) {
    return {
      color: '#facc15',
      glyph: (
        <>
          <path d="M4.5 6L12 19.5 19.5 6l-7.5 2.2L4.5 6Z" fill="#a855f7" fillOpacity="0.85" />
          <path d="M12.5 5L9 13h3.2l-.7 5.5L16.5 10h-3.3L12.5 5Z" fill="#fde047" />
        </>
      ),
    };
  }

  if (key.includes('action')) {
    return {
      color: '#a5b4fc',
      glyph: (
        <>
          <circle
            cx="12"
            cy="12"
            r="8.2"
            fill="#312e81"
            fillOpacity="0.65"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M10 8.5L16.2 12L10 15.5V8.5Z" fill="#fde047" />
        </>
      ),
    };
  }

  if (key.includes('github')) {
    return {
      color: '#f8fafc',
      glyph: (
        <>
          <path
            d="M12 3.5a8.5 8.5 0 0 0-2.69 16.56c.43.08.59-.18.59-.41v-1.45c-2.38.52-2.88-1.14-2.88-1.14-.39-.99-.95-1.25-.95-1.25-.78-.53.06-.52.06-.52.86.06 1.32.89 1.32.89.77 1.31 2.01.93 2.5.71.08-.56.3-.93.54-1.15-1.9-.22-3.9-.95-3.9-4.23 0-.93.33-1.7.88-2.3-.09-.22-.38-1.09.08-2.27 0 0 .72-.23 2.35.88a8.18 8.18 0 0 1 4.28 0c1.63-1.11 2.35-.88 2.35-.88.46 1.18.17 2.05.08 2.27.55.6.88 1.37.88 2.3 0 3.29-2 4.01-3.91 4.22.31.27.58.8.58 1.61v2.39c0 .23.16.5.59.41A8.5 8.5 0 0 0 12 3.5Z"
            fill="currentColor"
          />
        </>
      ),
    };
  }

  if (key.includes('git')) {
    return {
      color: '#fda4af',
      glyph: (
        <>
          <circle cx="8" cy="6.5" r="2" fill="currentColor" />
          <circle cx="8" cy="17.5" r="2" fill="currentColor" />
          <circle cx="16.5" cy="10" r="2" fill="currentColor" />
          <path
            d="M8 8.5v7m0-4.5c3.5 0 6.5-1 8.5 1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('compose')) {
    return {
      color: '#67e8f9',
      glyph: (
        <>
          <rect x="4.5" y="5" width="6.2" height="5.5" rx="1" fill="#0ea5e9" stroke="#cffafe" strokeWidth="1.1" />
          <rect x="13.3" y="5" width="6.2" height="5.5" rx="1" fill="#38bdf8" stroke="#cffafe" strokeWidth="1.1" />
          <rect x="8.9" y="13.5" width="6.2" height="5.5" rx="1" fill="#0284c7" stroke="#cffafe" strokeWidth="1.1" />
          <path
            d="M7.6 10.5v1.6h8.8v-1.6M12 12.1v1.4"
            stroke="#fef08a"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('docker')) {
    return {
      color: '#93c5fd',
      glyph: (
        <>
          <rect x="6" y="8" width="3" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="10" y="8" width="3" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="14" y="8" width="3" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="10" y="4.7" width="3" height="2.6" rx="0.4" fill="currentColor" />
          <path
            d="M3.5 12.2h15.5c-.4 4.2-3.4 6.8-8 6.8s-7.5-2.6-7.5-6.8Z"
            fill="#2563eb"
            stroke="#dbeafe"
            strokeWidth="1.1"
          />
        </>
      ),
    };
  }

  if (key.includes('hugging')) {
    return {
      color: '#fde047',
      glyph: (
        <>
          <circle cx="12" cy="11.5" r="7.5" fill="#facc15" stroke="#fef08a" strokeWidth="1" />
          <path
            d="M8.8 10.2c.4-.6 1.1-.6 1.5 0m3.4 0c.4-.6 1.1-.6 1.5 0M9 13.5c.8 1.5 5.2 1.5 6 0"
            stroke="#713f12"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="7.6" cy="12.6" r="1.1" fill="#fb7185" fillOpacity="0.65" />
          <circle cx="16.4" cy="12.6" r="1.1" fill="#fb7185" fillOpacity="0.65" />
        </>
      ),
    };
  }

  if (key.includes('langgraph') || key.includes('graph')) {
    return {
      color: '#6ee7b7',
      glyph: (
        <>
          <path
            d="M7 8l5 3.5L17 8M12 11.5v5.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="7" cy="7.5" r="2.2" fill="#10b981" stroke="#d1fae5" strokeWidth="1.1" />
          <circle cx="17" cy="7.5" r="2.2" fill="#10b981" stroke="#d1fae5" strokeWidth="1.1" />
          <circle cx="12" cy="17.5" r="2.3" fill="#fde047" stroke="#fef9c3" strokeWidth="1.1" />
        </>
      ),
    };
  }

  if (key.includes('ollama')) {
    return {
      color: '#fef3c7',
      glyph: (
        <>
          <path
            d="M8.5 5.2L9.8 9h4.4l1.3-3.8 1.6 3.9V14c0 2.7-2.2 4.8-5.1 4.8S6.9 16.7 6.9 14V9.1l1.6-3.9Z"
            fill="currentColor"
            stroke="#1e291b"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="12.2" r="0.9" fill="#1e291b" />
          <circle cx="13.8" cy="12.2" r="0.9" fill="#1e291b" />
          <ellipse cx="12" cy="14.9" rx="1.6" ry="1.1" fill="#f5d0fe" />
        </>
      ),
    };
  }

  if (key.includes('llm') || key.includes('agent')) {
    return {
      color: '#f5d0fe',
      glyph: (
        <>
          <path
            d="M12 3.5l1.9 4.7 4.6 1.8-4.6 1.9L12 16.5l-1.9-4.6-4.6-1.9 4.6-1.8L12 3.5Z"
            fill="currentColor"
          />
          <circle cx="17.8" cy="16.8" r="1.5" fill="#fde68a" />
          <circle cx="6.2" cy="17.2" r="1.1" fill="#a7f3d0" />
        </>
      ),
    };
  }

  if (key.includes('embed')) {
    return {
      color: '#99f6e4',
      glyph: (
        <>
          <circle cx="6.5" cy="7" r="1.8" fill="currentColor" />
          <circle cx="12.5" cy="5.8" r="1.5" fill="#fde047" />
          <circle cx="17.5" cy="9" r="1.9" fill="currentColor" />
          <circle cx="8" cy="15.5" r="2" fill="#a5b4fc" />
          <circle cx="15.5" cy="16.5" r="1.8" fill="#fde047" />
          <path
            d="M6.5 7l6-1.2 5 3.2M8 15.5l7.5 1m-9-9.5L8 15.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.65"
            fill="none"
          />
        </>
      ),
    };
  }

  if (key.includes('rag')) {
    return {
      color: '#bef264',
      glyph: (
        <>
          <circle cx="6.5" cy="7.5" r="2" fill="currentColor" />
          <circle cx="17.5" cy="7.5" r="2" fill="currentColor" />
          <circle cx="12" cy="17" r="2.2" fill="#fde047" />
          <path
            d="M8.2 8.8L10.8 15m5-6.2L13.2 15m-4.5-7.5h6.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    };
  }

  // Fallback icon for any custom tech added later
  return {
    color: DEFAULT_COLOR,
    glyph: (
      <>
        <rect
          x="4.5"
          y="4.5"
          width="15"
          height="15"
          rx="3.5"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    ),
  };
}

/** Crisp pixel-friendly SVG glyph paired with each tech slot in the inventory grid. */
export function TechInventoryIcon({ name }: TechInventoryIconProps) {
  const { color, glyph } = getIconSpec(name);

  return (
    <svg
      className="inventory-slot__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ color }}
    >
      {glyph}
    </svg>
  );
}
