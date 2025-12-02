# Change: Add Best Practice Next.js .gitignore

## Why
The project currently lacks a comprehensive `.gitignore` file tailored for a Next.js application. A best practice `.gitignore` is crucial for preventing unnecessary files (build artifacts, temporary files, editor configs, sensitive data, etc.) from being committed to the Git repository, thereby keeping the repository clean, reducing clone times, and avoiding potential security risks or merge conflicts.

## What Changes
- Create a new `.gitignore` file at the project root.
- Populate `.gitignore` with common exclusions for:
    - Node.js modules (`node_modules`).
    - Next.js build and cache directories (`.next/`, `out/`).
    - Editor/IDE specific files (`.vscode/`, `.idea/`, etc.).
    - Environment variables (`.env`, `.env.local`).
    - Log files, temporary files, and OS-generated files.

## Impact
- **Affected Specs:** `git` (New capability)
- **Affected Code:**
    - New file: `.gitignore` in the project root.
