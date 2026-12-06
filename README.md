# Meadow Scroll Portfolio

A single-page, scroll-triggered portfolio where a preloaded 201-frame (20fps) sequence smoothly auto-plays on load (`1 → 17`) and between keyframe stops (`17 → 90 → 134 → 201`) beneath soft glassmorphic sections.

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

### Production Build Check

```bash
npm run build
npm run preview
```

## Debug Overlay

Press **`D`** at any time to toggle the debug telemetry HUD (top-left), showing:
- Current stop index and section ID
- Engine state (`Held at frame X` vs. `Auto-playing → Y`)
- Rendered frame (`1..201`) and cross-fade blend
- Interpolated focal point (`x`, `y`) for desktop vs. mobile cover-cropping
- Viewport dimensions and `prefers-reduced-motion` status

## Tuning Keyframe Stops & Transitions

Edit [`src/config/sections.ts`](src/config/sections.ts):

- **`SECTIONS`**: Ordered list of camera stops (`{ id, label, stopFrame, transitionDuration, desktopFocalPoint, mobileFocalPoint }`).
  - The site starts at `INTRO_START_FRAME` (`1`) and automatically plays into the first stop (`stopFrame: 17`).
  - Each scroll gesture (wheel, touch swipe, or `↑`/`↓`/`Space`) triggers a smooth GSAP transition to the next `stopFrame` in `transitionDuration` seconds and holds there.
  - `mobileFocalPoint` shifts the 16:9 cover crop horizontally/vertically on portrait screens so the subject stays framed.
- **`STEP_TRANSITION_EASE`**: GSAP easing curve for auto-scroll transitions (default `'power2.inOut'`).
- **`GESTURE_COOLDOWN_MS`**: Post-transition cooldown preventing trackpad inertia from skipping stops.
- **`LAPTOP_SCREEN_RECT`**: Normalized `{ left, right, top, bottom }` bounds (`0..1` of the 1280×720 frame) used to align the Projects overlay with the laptop's blank screen.

All copy, project details, skills, and links live in [`src/content.ts`](src/content.ts).
