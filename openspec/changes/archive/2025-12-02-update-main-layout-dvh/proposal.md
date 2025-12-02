# Change: Update Main Layout to Full Viewport Height

## Why
The user requested that the main application section fill 100% of the browser window height using the `h-dvh` utility class and be styled darkly. This ensures a consistent, immersive full-screen experience across devices.

## What Changes
- Update `src/app/page.tsx` to apply `h-dvh` to the `<main>` element.
- Ensure the `<main>` element has explicit dark styling (e.g., dark background color) as requested, likely utilizing the existing CSS variables or Tailwind utilities.
- Remove or adjust existing padding (`py-5`) if it interferes with the full-height layout or necessitates centering.

## Impact
- **Affected Specs:** `ui`
- **Affected Code:** `src/app/page.tsx`
