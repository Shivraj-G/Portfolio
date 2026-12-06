export type SectionId = 'home' | 'about' | 'projects' | 'skills' | 'contact';

export interface FocalPoint {
  /** Horizontal alignment 0 (left) .. 1 (right), matching CSS object-position X */
  x: number;
  /** Vertical alignment 0 (top) .. 1 (bottom), matching CSS object-position Y */
  y: number;
}

export interface SectionStopConfig {
  id: SectionId;
  label: string;
  /** Frame number (1-based, 1..51) where the camera settles and holds for this stop */
  stopFrame: number;
  /** Duration in seconds for the smooth auto-scroll transition into this stop */
  transitionDuration: number;
  /** Focal point used on desktop/landscape screens when cover-cropping 16:9 frames */
  desktopFocalPoint: FocalPoint;
  /** Focal point used on narrow/portrait screens when cover-cropping 16:9 frames */
  mobileFocalPoint: FocalPoint;
}

/** Total number of frames in ./assets/frames (ezgif-frame-001.png .. ezgif-frame-201.png) */
export const TOTAL_FRAMES = 201;

/** Initial frame shown before the opening intro auto-scroll plays */
export const INTRO_START_FRAME = 1;

/** Duration in seconds for the opening intro auto-scroll (frame 1 -> 17) */
export const INTRO_DURATION = 1.0;

/**
 * Laptop blank white screen bounds inside the held Projects frame (frame 134),
 * expressed as fractions (0..1) of the 1280x720 source frame.
 * Tune these 4 numbers if the overlay shifts relative to the bezel.
 */
export const LAPTOP_SCREEN_RECT = {
  left: 0.3398,
  right: 0.675,
  top: 0.4042,
  bottom: 0.7903,
} as const;

/**
 * Ordered keyframe stops (20fps sequence, 201 frames total).
 * - Page starts at frame 1, auto-scrolls to frame 17 (Home) and stops.
 * - 1st user scroll -> auto-scrolls to frame 90 (About).
 * - 2nd user scroll -> auto-scrolls to frame 134 (Projects, with 3 sub-steps).
 * - 3rd user scroll -> auto-scrolls to frame 201 (Skills & Plans).
 * - 4th user scroll -> stays on frame 201 with upward sky treatment (End / Contact).
 */
export const SECTIONS: SectionStopConfig[] = [
  {
    id: 'home',
    label: 'Home',
    stopFrame: 17,
    transitionDuration: 1.6,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.65, y: 0.52 },
  },
  {
    id: 'about',
    label: 'About',
    stopFrame: 90,
    transitionDuration: 2.5,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.76, y: 0.48 },
  },
  {
    id: 'projects',
    label: 'Projects',
    stopFrame: 134,
    transitionDuration: 1.8,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.5, y: 0.5 },
  },
  {
    id: 'skills',
    label: 'Skills & Plans',
    stopFrame: 201,
    transitionDuration: 2.2,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.5, y: 0.48 },
  },
  {
    id: 'contact',
    label: 'End',
    stopFrame: 201,
    transitionDuration: 0.85,
    desktopFocalPoint: { x: 0.5, y: 0.5 },
    mobileFocalPoint: { x: 0.5, y: 0.38 },
  },
];

/** GSAP easing curve used when auto-scrolling between keyframe stops */
export const STEP_TRANSITION_EASE = 'power2.inOut';

/** Cooldown (ms) after a transition finishes before the next scroll gesture triggers */
export const GESTURE_COOLDOWN_MS = 220;
