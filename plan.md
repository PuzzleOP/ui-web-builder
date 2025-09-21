# Execution Plan for Cross-platform AI Web Builder

## Phase 0 — Discovery & Alignment
1. **Task 01 — Consolidate Requirements** *(DONE 2025-09-21)*: Translate `idea.md` into a living product requirements doc with open questions and explicit out-of-scope notes.
2. **Task 02 — Success Metrics** *(STARTED 2025-09-21, DONE 2025-09-21)*: Define measurable v1 success criteria (time-to-first-site, user task completion, build reliability).
3. **Task 03 — Competitive Scan** *(STARTED 2025-09-21, DONE 2025-09-21)*: Document capabilities/gaps of comparable AI web builders to inform differentiators.
4. **Task 04 — Risk Register** *(STARTED 2025-09-21, DONE 2025-09-21)*: Identify high-risk areas (AI diff safety, cross-platform quirks, template licensing) with mitigation ideas.
5. **Task 05 — Architecture Diagram** *(STARTED 2025-09-21, DONE 2025-09-21)*: Produce a high-level system diagram covering React panes, Zustand stores, Tauri commands, and CLI interactions.

## Phase 1 — Toolchain & Repo Foundations
6. **Task 06 — Monorepo Scaffolding** *(STARTED 2025-09-21, DONE 2025-09-21)*: Initialize PNPM workspace with `apps/desktop` and create shared config packages.
7. **Task 07 — Coding Standards** *(STARTED 2025-09-21, DONE 2025-09-21)*: Configure TypeScript, ESLint, Prettier, Tailwind config, and lint/precommit hooks via Husky.
8. **Task 08 — Tauri Bootstrap** *(STARTED 2025-09-21, DONE 2025-09-21)*: Run `pnpm tauri init`, ensure Rust toolchain pinned via `rust-toolchain.toml`, and verify desktop build launches.
9. **Task 09 — CI Skeleton** *(STARTED 2025-09-21, DONE 2025-09-21)*: Set up GitHub Actions (or alternative) workflow for lint, type-check, Rust fmt/clippy, and Tauri build smoke.
10. **Task 10 — Secrets Management** *(STARTED 2025-09-21, DONE 2025-09-21)*: Establish `.env` template, secure storage guidance for CLI tokens, and add `.env.example`.

## Phase 2 — Core React Shell
11. **Task 11 — App Routing Layout** *(STARTED 2025-09-21, DONE 2025-09-21)*: Implement top-level layout with sidebar navigation for Home/Design/Content/Animations/AI & Build/Preview.
12. **Task 12 — Design System Tokens** *(STARTED 2025-09-21, DONE 2025-09-21)*: Configure Tailwind themes, typography scale utilities, and color variables aligned with control sliders.
13. **Task 13 — Zustand Store Base** *(STARTED 2025-09-21, DONE 2025-09-21)*: Create global store slices for project metadata, spec state, assets, and AI session data.
14. **Task 14 — Form Infrastructure** *(STARTED 2025-09-21, DONE 2025-09-21)*: Integrate `react-hook-form` + Zod resolver for consistent validation across panels.
15. **Task 15 — Panel Scaffolds** *(STARTED 2025-09-21, DONE 2025-09-21)*: Build minimal UI skeletons for each major panel with placeholder content and navigation wiring.
16. **Task 16 — Persistent Settings** *(STARTED 2025-09-21, DONE 2025-09-21)*: Add local storage (or filesystem via Tauri) persistence for user preferences and recent projects list.

## Phase 3 — Template & Preset System
17. **Task 17 — Template Directory Spec** *(STARTED 2025-09-21, DONE 2025-09-21)*: Finalize `/templates/<pack>/meta.json` schema and document required fields.
18. **Task 18 — Template Loader Command** *(STARTED 2025-09-21, DONE 2025-09-21)*: Implement Tauri command to list installed template packs with metadata and availability checks.
19. **Task 19 — Template Gallery UI** *(STARTED 2025-09-21, DONE 2025-09-21)*: Create Home screen cards with search/tag filters and install/create project flow.
20. **Task 20 — Preset Storage** *(STARTED 2025-09-21, DONE 2025-09-21)*: Implement preset CRUD under `~/.ai-web-builder/presets`, including import/export.
21. **Task 21 — Project Initialization Flow** *(STARTED 2025-09-21, DONE 2025-09-21)*: Wire template selection + optional preset into new project creation, including directory chooser and initial spec bootstrap.
22. **Task 22 — Template Validation Tests** *(STARTED 2025-09-21, DONE 2025-09-21)*: Add automated tests to ensure template packs meet schema before surfacing in UI.

## Phase 4 — Spec Management
23. **Task 23 — Spec Schema Definition:** Model `spec.json` structure (design sliders, colors, typography, content map, animations, AI settings).
24. **Task 24 — Spec Store Bindings:** Map UI controls to Zustand slices, ensuring debounced writes and undo history.
25. **Task 25 — Spec Writer Command:** Implement Tauri command to serialize spec updates to disk on change, with atomic write safeguards.
26. **Task 26 — Schema Validation Feedback:** Surface inline errors in UI when Zod validation fails (e.g., invalid color codes, slider bounds).
27. **Task 27 — Spec Change Audit:** Log spec history snapshots for diffing and debugging AI prompts.

## Phase 5 — Assets & Content Ingestion
28. **Task 28 — JSON Import Pipeline:** Build drag-and-drop JSON upload with schema validation and mapping to spec content section.
29. **Task 29 — Media Intake:** Implement file picker for logo/photos, enforce max counts, image type/size checks, and copy assets into project.
30. **Task 30 — Alt Text Helper:** Integrate optional AI or rules-based alt text generation with manual override UI.
31. **Task 31 — Asset Management UI:** Provide thumbnail gallery, delete/replace actions, and status indicators for missing assets.

## Phase 6 — Animations Catalog & Preview
32. **Task 32 — Catalog Data File:** Author `catalog/animations.json` with required metadata fields and example entries.
33. **Task 33 — Animations Store:** Create Zustand slice for selected animations, intensities, and free-text tags with validation limits.
34. **Task 34 — Selection UI:** Implement animations multi-select list with search, badges, limit enforcement, and descriptive detail panel.
35. **Task 35 — Preview Route:** Build dedicated preview canvas rendering animation snippets using sandboxed React components.
36. **Task 36 — Spec Integration:** Sync selected animations and intensity settings into `spec.json` structure.

## Phase 7 — AI CLI Integration
37. **Task 37 — CLI Availability Checks:** Detect Claude/Codex CLI binaries, version compatibility, and present remedial instructions.
38. **Task 38 — Prompt Composer:** Develop AI prompt editor with variable chips (brand, colors, etc.) and save/load templates.
39. **Task 39 — Process Runner Command:** Implement Tauri command wrapper for spawning AI CLI with streaming stdout/stderr to UI.
40. **Task 40 — Diff Viewer:** Build unified diff modal with file tree, per-file diff viewing, and accept/reject controls.
41. **Task 41 — Patch Apply Logic:** Implement backend apply/revert diff using `git apply` or `patch` with conflict detection and user feedback.
42. **Task 42 — AI Session Logging:** Persist request/response metadata for debugging and rollback history.

## Phase 8 — Dev Server & Preview
43. **Task 43 — Dev Server Controller:** Add commands to start/stop template `dev` process, track PID, and stream logs.
44. **Task 44 — Port Detection:** Implement automatic port discovery and reconnect logic for WebView preview pane.
45. **Task 45 — Preview Panel UX:** Build iframe/WebView wrapper with reload toggle, device frames, and error state messaging.
46. **Task 46 — Build Log Console:** Create real-time log viewer with filters (info/warn/error) and timestamped entries.

## Phase 9 — Build & Export Pipeline
47. **Task 47 — Build Command Runner:** Wire “Build” action to execute template build script, capture status, and surface artifacts.
48. **Task 48 — Export Zip Command:** Implement backend zipping of project output directory with progress indication.
49. **Task 49 — Deploy Hook Scaffold:** Provide optional post-build hook configuration with safe command validation.
50. **Task 50 — Workspace Cleanup Tools:** Add utilities to reset workspace, remove temp files, and handle failed builds gracefully.

## Phase 10 — Quality, Security & Packaging
51. **Task 51 — Guardrails Enforcement:** Add front-end and backend checks for limits (photos ≤20, animations ≤15, slider bounds, disk space).
52. **Task 52 — Error Handling Strategy:** Centralize toast/dialog patterns, map backend error codes to user-friendly messages.
53. **Task 53 — Telemetry Toggle:** Implement optional minimal analytics/diagnostics with user opt-in and clear data policy.
54. **Task 54 — Automated Testing:** Add unit tests (store utilities), component tests (React Testing Library), and Rust integration tests for commands.
55. **Task 55 — Cross-platform QA Matrix:** Document and execute smoke tests on Windows/macOS/Linux for key flows.
56. **Task 56 — Packaging Config:** Finalize `tauri.conf.json`, set app icons, updater configuration, and notarization/signing notes.
57. **Task 57 — Documentation Bundle:** Write user guide, quickstart, troubleshooting, and template authoring docs.
58. **Task 58 — Launch Readiness Review:** Run final checklist covering acceptance criteria, unresolved risks, and go/no-go decision.

## Phase 11 — Post-launch Enhancements (Optional Backlog)
59. **Task 59 — Preset Marketplace Concept:** Outline infrastructure for sharing presets with thumbnails and metadata sync.
60. **Task 60 — Deployment Integrations:** Prototype one-click deployment adapters (Vercel/Netlify/SSH) behind feature flags.
61. **Task 61 — Semantic Project Search:** Explore indexing generated projects for semantic queries to aid AI prompts.
62. **Task 62 — Feedback Loop Instrumentation:** Add in-app feedback capture and link to issue tracker for continuous improvement.
