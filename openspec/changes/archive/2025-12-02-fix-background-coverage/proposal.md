# Change: Fix Background Coverage

## Why
The user noted that the browser window background should match the darker aesthetic. Currently, the background color is applied to `body`, which may leave the `html` element (and overscroll areas) default white if the content is short, breaking the immersive experience.

## What Changes
- Apply the dark background color to the `html` element as well as `body`.
- Ensure `html` and `body` have `min-height: 100%` to cover the full viewport.

## Impact
- **Affected Specs:** `ui`
- **Affected Code:** `src/app/globals.css`
