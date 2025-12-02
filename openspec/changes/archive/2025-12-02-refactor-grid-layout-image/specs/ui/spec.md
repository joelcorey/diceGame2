## MODIFIED Requirements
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

## ADDED Requirements

### Requirement: Structured Grid for Game Elements
The main game elements SHALL be organized using a strict CSS Grid layout to ensure precise positioning and control over spacing.

#### Scenario: Grid Implementation
- **WHEN** the game interface is rendered
- **THEN** key sections (e.g., image, info panel, controls) SHALL be positioned using Tailwind's `grid` utilities (`grid-cols-`, `grid-rows-`).
