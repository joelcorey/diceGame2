# Change: Fix UI Card Contrast

## Why
The user reported that the UI "box" (specifically the info/subtext card) does not contrast well with the dark background. The current card background (`#1e1e1e`) is too similar to the main background (`#121212`), making the UI elements blend in too much and reducing readability/visual hierarchy.

## What Changes
- Adjust the CSS variable `--card-bg` to a lighter shade (e.g., `#2c2c2c` or a dark slate) to create better separation from the main background.
- Increase the visibility of the card border (`--card-border`) by making it lighter or using the accent gold color to frame the content better.

## Impact
- **Affected Specs:** `ui`
- **Affected Code:** `src/app/globals.css`
