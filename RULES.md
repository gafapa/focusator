# Rules

## Code Conventions

- Keep identifiers, file names, and component names in English.
- Keep code comments in English.
- Prefer simple React state transitions over complex abstractions unless there is a clear maintenance benefit.
- Avoid derived state inside effects when a remount or direct derivation can solve the same problem more safely.

## Product Constraints

- Preserve the single-screen, app-like experience.
- Maintain accessibility-oriented interaction patterns: large targets, clear feedback, and low-friction recovery after mistakes.
- Keep the experience functional on both desktop and mobile layouts.
- Store only lightweight user progress and preferences in `localStorage`.

## Maintenance Workflow

- Update documentation when behavior, persistence, or application flow changes.
- Run `npm run lint` and `npm run build` after meaningful code changes.
- Prefer compatibility-safe dependency upgrades. If a latest release is blocked by peer dependency support, keep the latest compatible version and document why.

## Repository Notes

- The repository currently has no automated test suite beyond linting and production build validation.
- Static deployment assumes Vite output from `dist/`.
