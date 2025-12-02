## MODIFIED Requirements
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
