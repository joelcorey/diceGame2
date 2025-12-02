## ADDED Requirements

### Requirement: Full Screen Layout
The main application container SHALL occupy the full height of the viewport to provide an immersive experience.

#### Scenario: Dynamic Viewport Height
- **WHEN** the application is viewed on any device
- **THEN** the main container SHALL use `h-dvh` (dynamic viewport height) to fill 100% of the screen height.
- **AND** it SHALL maintain the dark aesthetic defined in the theme.

## MODIFIED Requirements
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
