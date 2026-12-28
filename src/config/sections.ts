export type SectionId = 'home' | 'projects' | 'skills';

export interface FocalPoint {
  /** Horizontal alignment 0 (left) .. 1 (right), matching CSS object-position X */
  x: number;
  /** Vertical alignment 0 (top) .. 1 (bottom), matching CSS object-position Y */
  y: number;
}

export interface SectionStopConfig {
  id: SectionId;
  label: string;
  /** Active static scene number (1-based, 1..3) */
  stopFrame: number;
  /** Duration in seconds for the camera-glide cross-dissolve into this stop */
  transitionDuration: number;
  /** Focal point used on desktop/landscape screens when cover-cropping */
  desktopFocalPoint: FocalPoint;
  /** Focal point used on narrow/portrait screens when cover-cropping */
  mobileFocalPoint: FocalPoint;
}

/** Total number of active static scenes (img1, img3, img4) */
export const TOTAL_FRAMES = 3;

/**
 * Laptop blank white screen bounds inside img3.png (1672x941),
 * expressed as fractions (0..1) of the source image.
 */
export const LAPTOP_SCREEN_RECT = {
  left: 0.5721,
  right: 0.8415,
  top: 0.4293,
  bottom: 0.7577,
} as const;

/**
 * Character head anchor point inside img1.png, used to lock the floating
 * Minecraft nametag right above the character's head across all aspect ratios.
 */
export const CHARACTER_NAMETAG = {
  label: 'Shivraj',
  frame1Anchor: { x: 0.869, y: 0.376 },
} as const;

/**
 * Anchor right beside the left of the character's head in img1.png for thought.png.
 */
export const CHARACTER_THOUGHT = {
  anchor: { x: 0.785, y: 0.435 },
} as const;

/**
 * Ordered keyframe stops mapped across the 3 active static images:
 * - Me (img1): hero character seated in the meadow
 * - Builds (img3): camera moves onto the laptop screen
 * - Skills & Socials (img4): laptop drops away to reveal the open meadow & mountains
 */
export const SECTIONS: SectionStopConfig[] = [
  {
    id: 'home',
    label: 'Me',
    stopFrame: 1,
    transitionDuration: 1.35,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.9, y: 0.48 },
  },
  {
    id: 'projects',
    label: 'Builds',
    stopFrame: 2,
    transitionDuration: 1.4,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.775, y: 0.55 },
  },
  {
    id: 'skills',
    label: 'Skills & Socials',
    stopFrame: 3,
    transitionDuration: 1.45,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.5, y: 0.48 },
  },
];

/** GSAP easing curve used for camera-glide transitions between static scenes */
export const STEP_TRANSITION_EASE = 'power2.inOut';

/** Cooldown (ms) after a transition finishes before the next scroll gesture triggers */
export const GESTURE_COOLDOWN_MS = 220;
