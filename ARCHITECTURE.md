# Architecture

## Overview

Focusator is a client-side React application built with Vite. It runs as a single-screen experience with internal state transitions instead of route navigation, which keeps the interaction predictable for short focus sessions.

## Runtime Structure

- `src/main.jsx` mounts the React application in `StrictMode`.
- `src/main.jsx` also registers the service worker in production builds and on localhost preview/dev testing.
- `src/App.jsx` owns the application state machine, persistence, settings, progress counters, and screen selection.
- `src/components/Challenges.jsx` contains the individual challenge implementations rendered by the main screen controller.
- `src/utils/challengeGenerator.js` builds missions and challenge payloads from curated datasets plus small procedural generators.
- `src/index.css` defines the visual system, layout utilities, theme variables, and responsive behavior.
- `public/manifest.webmanifest` defines install metadata, scope, display mode, and icon sets.
- `public/sw.js` provides app-shell precaching plus same-origin runtime caching.

## Application Flow

The app uses a simple state machine driven by `appState`:

1. `HOME`
2. `SETTINGS` or `PROGRESS`
3. `MISSION_BRIEF`
4. `CHALLENGE`
5. `FEEDBACK`
6. `REST`
7. `REWARD`

Mission generation happens on demand from `handleStartMission()`. A mission is kept in memory for the current session, while long-term progress is persisted in `localStorage`.

## Persistence Model

The following keys are written to `localStorage`:

- `focus_streak`
- `focus_missions`
- `focus_best_streak`
- `focus_total_challenges`
- `focus_challenge_stats`
- `focus_today`
- `focus_set_calm`
- `focus_set_large`
- `focus_mission_length`
- `focus_theme`

Progress reset only clears progress-related keys. User settings remain intact.

## Challenge System

Current challenge types:

- Matching
- Ordering
- Multiple choice
- Visual radar
- Combo trivia
- Memory match
- Counting
- Go / No-Go
- Stroop
- Sequence memory

Each generated challenge object includes a stable `id`, a `type`, a human-readable `desc`, and the data required by its specific renderer.

## Deployment Notes

- The project is configured as a static build through Vite.
- `vite.config.js` uses `base: './'` so the generated bundle works on static hosting targets without assuming a fixed absolute subpath.
- PWA support is implemented manually instead of using `vite-plugin-pwa` because the current plugin release does not declare compatibility with Vite 8 yet.
