# Change: Fix Table Hydration Error

## Why
The application is encountering a React Hydration Error related to the `<table>` element. The error message "In HTML, whitespace text nodes cannot be a child of <table>" indicates that there is whitespace between the `<table>` tag and its direct child (`<tbody>`), which is invalid HTML structure and causes a mismatch between the server-rendered and client-hydrated DOM.

## What Changes
- Remove the extraneous whitespace text node between the `<table>` opening tag and the `<tbody>` opening tag in `src/components/Game.tsx`.

## Impact
- **Affected Specs:** `ui`
- **Affected Code:** `src/components/Game.tsx`
