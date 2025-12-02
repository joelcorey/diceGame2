# Change: Update Layout to Mobile Style

## Why
The user requested a layout that resembles a mobile game rendered in the browser, specifically asking for a "much smaller image" and "lots of white space" (negative space). The current layout (`max-w-xl`) might be too wide, making the image appear too large and the interface less like a vertical mobile slice.

## What Changes
- Restrict the main game container width in `src/components/Game.tsx` to a narrower size (e.g., `max-w-sm` or `max-w-[400px]`).
- Ensure the image respects this constraint, effectively becoming smaller.
- Maintain vertical centering to emphasize the "mobile device in a browser" aesthetic.

## Impact
- **Affected Specs:** `ui`
- **Affected Code:** `src/components/Game.tsx`
