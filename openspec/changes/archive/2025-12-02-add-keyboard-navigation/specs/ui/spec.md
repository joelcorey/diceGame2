## ADDED Requirements

### Requirement: Keyboard Navigation
The system SHALL support keyboard inputs for primary game actions, respecting the current game state (Room Rules).

#### Scenario: Explore Navigation
- **WHEN** the game state is `EXPLORE`
- **AND** the user presses a navigation key (W, A, S, D, Up, Down, Left, Right) or primary action key (Enter, Space)
- **THEN** the game SHALL execute the "Forward" action.

#### Scenario: Combat Actions
- **WHEN** the game state is `COMBAT`
- **AND** the user presses a primary action key (Enter, Space)
- **THEN** the game SHALL execute the "Attack" action.
- **AND** navigation keys SHALL NOT trigger movement (Room Rule enforcement).

#### Scenario: Game Over Restart
- **WHEN** the game state is `GAME_OVER`
- **AND** the user presses the Restart key (R) or Confirm key (Enter)
- **THEN** the game SHALL restart.
