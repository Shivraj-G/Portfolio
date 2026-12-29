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

/** Total number of active static scenes (img1bg, img2projectslid, img4) */
export const TOTAL_FRAMES = 3;

/** Vertical anchor (0..1) of the wooden desk's top surface inside img1bg.png */
export const HOME_DESK_TOP_Y = 0.816;

/** Vertical anchor (0..1) of the wooden desk's top surface inside img2projectslid.png */
export const PROJECTS_DESK_TOP_Y = 0.885;

/**
 * Minecraft nametag text rendered above the separated img1character.png hero.
 */
export const CHARACTER_NAMETAG = {
  label: 'Shivraj',
} as const;

/**
 * Ordered keyframe stops mapped across the 3 active static images:
 * - Me (img1bg + img1characterAdjusted): hero character seated in the meadow
 * - Builds (img2projectslid + monitor): open meadow desk + responsive vine monitor
 * - Skills & Socials (img4): meadow vista + skills inventory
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
    mobileFocalPoint: { x: 0.5, y: 0.5 },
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
