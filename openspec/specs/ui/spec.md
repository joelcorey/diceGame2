# ui Specification

## Purpose
TBD - created by archiving change update-theme-medieval. Update Purpose after archive.
## Requirements
### Requirement: Dark Medieval Atmosphere
The application UI SHALL convey a dark, foreboding medieval atmosphere through color, typography, and container styling, ensuring no bright defaults are visible.

#### Scenario: Dark Mode Default
- **WHEN** the application loads
- **THEN** the background is a dark color (e.g., nearly black or dark gray)
- **AND** the text is light (e.g., off-white or parchment color) to ensure contrast.

#### Scenario: Full Viewport Coverage
- **WHEN** the content is shorter than the viewport height
- **THEN** the dark background color SHALL cover the entire browser window (including `html` and `body`), preventing any default white background from showing.

#### Scenario: Thematic Typography
- **WHEN** viewing headings (game titles, monster names)
- **THEN** the font family is distinct and evocative of fantasy/medieval styles (e.g., serif, gothic).

### Requirement: Immersive Containers
Game elements (info panels, monster displays) SHALL be contained in visibly distinct areas that fit the theme.

#### Scenario: Card Styling
- **WHEN** viewing the monster card or stats panel
- **THEN** the container has a border or background texture/color that resembles physical materials like stone, parchment, or dark metal
- **AND** is distinct from the main page background.

#### Scenario: Visual Separation
- **WHEN** viewing the UI cards against the main background
- **THEN** there SHALL be sufficient contrast (via background lightness or borders) to clearly distinguish the container from the page background.

#### Scenario: Valid HTML Structure
- **WHEN** HTML elements are rendered, especially tabular data
- **THEN** no invalid whitespace text nodes SHALL be present that violate HTML parsing rules or cause hydration errors.

### Requirement: Full Screen Layout
The main application container SHALL occupy the full height of the viewport to provide an immersive experience.

#### Scenario: Dynamic Viewport Height
- **WHEN** the application is viewed on any device
- **THEN** the main container SHALL use `h-dvh` (dynamic viewport height) to fill 100% of the screen height.
- **AND** it SHALL maintain the dark aesthetic defined in the theme.

### Requirement: Mobile-First Mobile Layout
The game interface SHALL simulate a mobile device screen centered within the browser window, surrounded by significant negative space on larger screens.

#### Scenario: Constrained Width
- **WHEN** viewing on a desktop or tablet
- **THEN** the game container SHALL be constrained to a narrow width (e.g., max 400px) resembling a mobile phone portrait view.

#### Scenario: Centered Presentation
- **WHEN** the viewport is wider than the game container
- **THEN** the container SHALL be centered horizontally and vertically, creating "lots of white space" (negative space) around it.

#### Scenario: Strict Image Sizing and Centering
- **WHEN** the main game image (`id="main"`) is displayed
- **THEN** it SHALL be approximately 1/3 of the game interface's width.
- **AND** it SHALL maintain its aspect ratio.
- **AND** it SHALL be horizontally centered within its content area.

### Requirement: Structured Grid for Game Elements
The main game elements SHALL be organized using a strict CSS Grid layout to ensure precise positioning and control over spacing.

#### Scenario: Grid Implementation
- **WHEN** the game interface is rendered
- **THEN** key sections (e.g., image, info panel, controls) SHALL be positioned using Tailwind's `grid` utilities (`grid-cols-`, `grid-rows-`).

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

