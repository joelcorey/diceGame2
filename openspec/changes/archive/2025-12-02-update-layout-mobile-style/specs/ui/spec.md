## ADDED Requirements

### Requirement: Mobile-First Mobile Layout
The game interface SHALL simulate a mobile device screen centered within the browser window, surrounded by significant negative space on larger screens.

#### Scenario: Constrained Width
- **WHEN** viewing on a desktop or tablet
- **THEN** the game container SHALL be constrained to a narrow width (e.g., max 400px) resembling a mobile phone portrait view.

#### Scenario: Centered Presentation
- **WHEN** the viewport is wider than the game container
- **THEN** the container SHALL be centered horizontally and vertically, creating "lots of white space" (negative space) around it.
