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
