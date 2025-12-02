# Change: Update Theme to Dark Medieval

## Why
The current visual design relies on the default "Legacy" Bootstrap look, which is bright and generic. The user desires a "semi-dark and foreboding medieval theme" to better match the dungeon crawler atmosphere and enhance immersion.

## What Changes
- Update the color palette to dark tones (grays, blacks, muted reds/browns).
- Update typography to use a medieval/fantasy-style font for headings and a readable serif/sans-serif for body text.
- Styling updates for game containers (cards) to look more like parchment or stone.
- Adjust button styles to fit the theme.

## Impact
- **Affected Specs:** `ui` (New capability)
- **Affected Code:**
    - `src/app/globals.css`: Global theme variables and base styles.
    - `src/app/layout.tsx`: Font imports.
    - `src/components/Game.tsx`: Class name adjustments if necessary (though relying on CSS variables is preferred).
