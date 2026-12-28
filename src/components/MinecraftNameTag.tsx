import { CHARACTER_NAMETAG } from '../config/sections';
import './MinecraftNameTag.css';

interface MinecraftNameTagProps {
  isReady: boolean;
  renderedFrame: number;
  position: { x: number; y: number } | null;
  reducedMotion: boolean;
}

const EXIT_START = 1.02;
const EXIT_END = 1.38;

/**
 * Exact 1px-grid bitmap rects for "Shivraj" (35x9 glyph area + 1px shadow => 36x10).
 * Ensures lowercase 'j' keeps a full 2px descender hook below the baseline so it
 * never appears cropped or shortened.
 */
const GLYPH_RECTS: Array<[number, number, number, number]> = [
  // 'S' (x: 0..4, y: 0..6)
  [1, 0, 3, 1],
  [0, 1, 1, 2],
  [4, 1, 1, 1],
  [1, 3, 3, 1],
  [4, 4, 1, 2],
  [0, 5, 1, 1],
  [1, 6, 3, 1],
  // 'h' (x: 6..10, y: 0..6)
  [6, 0, 1, 7],
  [7, 3, 1, 1],
  [8, 2, 2, 1],
  [10, 3, 1, 4],
  // 'i' (x: 12, y: 0..6)
  [12, 0, 1, 1],
  [12, 2, 1, 5],
  // 'v' (x: 14..18, y: 2..6)
  [14, 2, 1, 3],
  [18, 2, 1, 3],
  [15, 5, 1, 1],
  [17, 5, 1, 1],
  [16, 6, 1, 1],
  // 'r' (x: 20..23, y: 2..6)
  [20, 2, 1, 5],
  [21, 3, 1, 1],
  [22, 2, 2, 1],
  // 'a' (x: 25..29, y: 2..6)
  [26, 2, 3, 1],
  [29, 3, 1, 4],
  [26, 4, 3, 1],
  [25, 5, 1, 1],
  [26, 6, 3, 1],
  // 'j' (x: 31..34, y: 0..8 — full 2px descender hook below baseline y=6)
  [34, 0, 1, 1],
  [34, 2, 1, 6],
  [31, 7, 1, 1],
  [32, 8, 2, 1],
];

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

export function MinecraftNameTag({
  isReady,
  renderedFrame,
  position,
  reducedMotion,
}: MinecraftNameTagProps) {
  if (!isReady || !position) return null;

  let opacity = 1;
  if (reducedMotion) {
    opacity = renderedFrame < 1.5 ? 1 : 0;
  } else if (renderedFrame > EXIT_START) {
    opacity = 1 - clamp01((renderedFrame - EXIT_START) / (EXIT_END - EXIT_START));
  }

  if (opacity <= 0.01) return null;

  return (
    <div
      className="mc-nametag-anchor"
      aria-hidden="true"
      style={{
        opacity,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      <span className="mc-nametag">
        <svg
          className="mc-nametag__glyphs"
          viewBox="0 0 36 10"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <g fill="#3a3a3a" transform="translate(1, 1)">
            {GLYPH_RECTS.map(([x, y, w, h], idx) => (
              <rect key={`s-${idx}`} x={x} y={y} width={w} height={h} />
            ))}
          </g>
          <g fill="#ffffff">
            {GLYPH_RECTS.map(([x, y, w, h], idx) => (
              <rect key={`f-${idx}`} x={x} y={y} width={w} height={h} />
            ))}
          </g>
        </svg>
        <span className="mc-nametag__a11y">{CHARACTER_NAMETAG.label}</span>
      </span>
    </div>
  );
}
