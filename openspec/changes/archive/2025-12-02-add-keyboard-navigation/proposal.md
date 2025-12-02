# Change: Add Keyboard Navigation System

## Why
The user requested a keyboard navigation system using Arrow keys and W, A, S, D. This improves accessibility and user experience (UX) by allowing gameplay without relying solely on mouse clicks. The system must respect "room rules," meaning actions are context-sensitive (e.g., you cannot move while in combat).

## What Changes
- Implement a global `keydown` event listener in `src/components/Game.tsx`.
- Map **Movement Keys** (W, A, S, D, Up, Down, Left, Right) to the "Forward" action when in `EXPLORE` mode.
- Map **Action Keys** (Space, Enter) to "Attack" when in `COMBAT` mode, or "Forward" in `EXPLORE` mode if preferred for single-key play.
- Implement "Room Rules" logic:
    - **EXPLORE**: Movement keys trigger `handleForward`.
    - **COMBAT**: Movement keys are ignored (or notify user they are blocked). Attack keys trigger `handleAttack`.
    - **GAME_OVER**: specific keys (e.g., Enter, R) trigger restart.

## Impact
- **Affected Specs:** `ui` (Adding interaction requirements)
- **Affected Code:** `src/components/Game.tsx`
