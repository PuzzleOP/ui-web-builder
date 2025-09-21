# Task 16 — Settings & Persistence

## Objective
Persist user-facing settings (preferences) and recent project metadata locally so the desktop app restores state between sessions.

## Actions Taken
- Added a `PreferencesSlice` to the Zustand store with toggles for theme mode, auto-applying AI diffs, and auto-starting the dev server.
- Wrapped the store in `zustand`'s `persist` middleware with JSON serialization, storing:
  - Project metadata (including `recentlyOpened`).
  - Preferences slice.
  - Design controls, animation selections, AI prompt state/history, and content metadata.
- Implemented a storage adapter (`getStorage`) that prefers `window.localStorage` but falls back to an in-memory map for non-browser environments (e.g., tests, SSR).
- Added a `PreferencesPanel` to the Home screen to demonstrate persisted toggles and provide UI entry point for upcoming settings enhancements.
- Versioned the storage namespace (`ai-web-builder-store@v1`) to ease future migrations.

## Follow-ups / Notes
- When Tauri filesystem APIs are wired, swap storage to a file-based adapter while reusing the same partialized state shape.
- Add migration logic if persisted structure changes between releases (e.g., new preference keys).
- Consider encrypting or relocating persisted data if sensitive tokens are ever stored (currently they are not).

## Verification
- Preferences updates adjust store state and will persist across reloads in environments with `localStorage`.
- Recent projects list uses the persisted slice; UI reflects updates instantly.
- Storage partialization omits functions, ensuring serialized data is plain JSON.
