# Task 11 — App Routing Layout

## Objective
Create the foundational React layout with sidebar navigation and route shells for the six core panels (Home, Design, Content, Animations, AI & Build, Preview).

## Actions Taken
- Added `react-router-dom` to `apps/desktop/package.json` dependencies for client-side routing.
- Created reusable navigation metadata in `src/constants/navigation.ts` to drive both layout and future analytics.
- Implemented `Sidebar` component with active-state styling using Tailwind classes, mapping nav metadata to links.
- Built `MainLayout` wrapper that composes the sidebar and renders child routes inside a scrollable main panel.
- Authored placeholder page components (`HomePage`, `DesignPage`, `ContentPage`, `AnimationsPage`, `AiBuildPage`, `PreviewPage`) describing future feature work per panel.
- Replaced `App.tsx` with a `HashRouter` + nested `Routes`, including wildcard redirect to Home to guard unknown paths.

## Follow-ups / Notes
- Run `pnpm install` to materialize the new dependency (`react-router-dom`).
- Later tasks will replace placeholder copy with functional UI (form controls, data grids, preview embeds).
- Consider extracting shared layout patterns (page headers, callouts) into components as panels evolve.

## Verification
- Manual code review ensures router structure compiles (no JSX/TypeScript errors) and sidebar uses stable keys.
- Hash-based routing selected for compatibility with Tauri’s file scheme and build output.
