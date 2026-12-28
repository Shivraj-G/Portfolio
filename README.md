# Meadow Scroll Portfolio

A single-page, scroll-triggered portfolio that creates smooth Ken Burns & camera-glide cross-dissolves across 4 static meadow images (`./assets/static/img1..img4`) beneath transparent frosted-glass sections.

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
- Scene position (`1..4`) and cross-dissolve blend
- Interpolated focal point (`x`, `y`) for desktop vs. mobile cover-cropping
- Viewport dimensions and `prefers-reduced-motion` status

## Tuning Keyframe Stops & Transitions

Edit [`src/config/sections.ts`](src/config/sections.ts):

- **`SECTIONS`**: Ordered list of camera stops (`{ id, label, stopFrame, transitionDuration, desktopFocalPoint, mobileFocalPoint }`).
  - The site opens directly on `img1` at native cover framing (`scale: 1`).
  - Each scroll gesture (wheel, touch swipe, or `↑`/`↓`/`Space`) triggers a smooth GSAP camera-glide cross-dissolve to the next scene (`1 → 2 → 3 → 4`) in `transitionDuration` seconds and holds there.
  - `mobileFocalPoint` shifts the cover crop horizontally/vertically on portrait screens so the subject and laptop stay framed.
- **`STEP_TRANSITION_EASE`**: GSAP easing curve for scene transitions (default `'power2.inOut'`).
- **`GESTURE_COOLDOWN_MS`**: Post-transition cooldown preventing trackpad inertia from skipping stops.
- **`LAPTOP_SCREEN_RECT`**: Normalized `{ left, right, top, bottom }` bounds (`0..1` of `img3.png`) used to align the Projects overlay with the laptop's blank screen.

All copy, project details, skills, and links live in [`src/content.ts`](src/content.ts).
