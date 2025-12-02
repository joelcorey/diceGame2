## 1. Input Handling
- [ ] 1.1 Add `useEffect` hook to `src/components/Game.tsx` to listen for `keydown` events.
- [ ] 1.2 Create a handler function that determines the action based on `event.code` (KeyW, KeyA, KeyS, KeyD, ArrowUp, etc.) and `gameState`.

## 2. Room Rules Implementation
- [ ] 2.1 **EXPLORE Rule**: If `gameState` is `EXPLORE`, allow Movement Keys to trigger `handleForward`.
- [ ] 2.2 **COMBAT Rule**: If `gameState` is `COMBAT`, ignore Movement Keys. Allow Action Keys (Space, Enter) to trigger `handleAttack`.
- [ ] 2.3 **GAME_OVER Rule**: Allow Restart Key (R, Enter) to reload the page/reset state.
