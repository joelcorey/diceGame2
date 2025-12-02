# Project Context

## Purpose
To provide a simple, web-based turn-based dungeon crawler game where players explore a dungeon, fight monsters using dice-roll mechanics, collect items, and track their health and turns. The goal is to survive as long as possible and defeat monsters.

## Tech Stack
- **Frontend Framework:** Next.js (React)
- **Language:** TypeScript
- **Database:** SQLite3 (Local)
- **Styling:** CSS (Bootstrap 4 compatible to match legacy, or standard CSS Modules)
- **Runtime:** Node.js

## Project Conventions

### Code Style
- **Indentation:** 2 spaces (Standard JS/TS).
- **Naming:** CamelCase for variables/functions (`doMasterFunction`), PascalCase for Components (`GameCard`).
- **File Structure:** Next.js App Router structure (`app/`, `components/`, `lib/`).
- **Database Access:** Use a database utility module (e.g., `lib/db.ts`) to interface with SQLite.

### Architecture Patterns
- **Component-Based:** UI split into functional React components (e.g., `MonsterCard`, `ActionControls`, `StatsPanel`).
- **State Management:** React `useState` or `useReducer` for game logic (health, turns, current monster).
- **Data Seeding:** Database will be seeded with static game data (monsters, quotes) on initialization if empty.
- **API/Server Actions:** Use Next.js Server Actions or API routes to fetch game data (monsters, quotes) from SQLite.

### Testing Strategy
- **Unit Tests:** Jest/React Testing Library for critical game logic (damage calculation, state updates).

### Git Workflow
- Main branch development.
- Atomic commits with descriptive messages.

## Domain Context
- **Dice Mechanics:** The game relies heavily on RNG (Random Number Generation) simulating dice rolls (d4, d6, d8, d10, d12, d20).
- **Game Loop:** The core loop is Action -> Result (Explore/Combat) -> Update State -> Repeat.
- **Entities:**
    - **Player:** Has Health, Turn Counter.
    - **Monster:** Has Name, Image, Health, Attack value.
    - **Quotes/Flavor Text:** Randomly displayed during exploration.

## Important Constraints
- **Local Database:** Must use a local SQLite file (e.g., `game.db`).
- **Visuals:** Should replicate the look and feel of the original "legacy" version (Bootstrap layout) where possible.

## External Dependencies
- **Bootstrap 4 (CSS):** For layout grid and styling (via CDN or local import).