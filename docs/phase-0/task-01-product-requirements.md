# Task 01 — Product Requirements

## Context
Derived from `idea.md` on Cross-platform AI Web Builder. Goal: maintain a living record of functional and non-functional requirements, gaps, and assumptions before implementation.

## Vision & Goals
- Deliver a desktop application (Windows/macOS/Linux) that lets non-technical users generate, preview, and export marketing websites via AI-assisted workflows.
- Bridge curated template packs with AI code generation (Claude Code CLI / Codex CLI) while safeguarding user control over changes.
- Provide rapid iteration tools (live preview, diff approval, build/export) inside a single interface.

## Target Personas
- **Independent designers/agencies** needing quick scaffolds customized via visual controls.
- **Small business owners** wanting niche-specific templates with light customization.
- **Developers/product teams** evaluating AI-assisted code generation workflows.

## Primary User Journeys
1. Create a new project from a template/preset and configure visual design parameters.
2. Ingest business content (JSON) and media assets, generate AI-driven code changes, and preview live.
3. Approve diffs, run dev server, iterate on prompts, and export production-ready bundles.

## Functional Requirements
### Template & Preset Management
- Template packs stored as npm projects with `meta.json` describing defaults, tags, build scripts, and asset paths.
- Presets stored under `~/.ai-web-builder/presets/*.json`, searchable, previewable, import/exportable.
- Project creation wizard combines template + preset selection with destination folder pickers.
- Template validation ensures schema compliance before exposure in UI.

### Design Controls
- Sliders for complexity, effects density, static vs motion, modernity, minimalism (0–100 scale).
- Color palette management with 3–4 swatches (RGB/Hex inputs + preview swatches).
- Typography and radius scales controlling design tokens.
- All controls sync to a canonical `spec.json` for AI consumption.

### Content & Assets
- JSON data ingestion validated via Zod against template-specific schema.
- Support uploads for logo (png/svg) and up to 20 photos with metadata (alt text, usage hints).
- Optional AI-assisted alt text generator with manual override.
- Asset gallery UI providing add/replace/delete and status indicators.

### Animations Catalog
- Local `catalog/animations.json` with ~30 curated animation options covering id, name, description, snippets, intensity ranges, accessibility notes.
- UI for selecting up to 15 animations with search, tags, and intensity sliders.
- Preview canvas rendering animation snippets for user verification.

### AI Interaction & Diff Control
- Prompt editor with variable chips referencing current spec (brand, colors, etc.) and model dropdown for Claude/Codex CLIs.
- Backend processes spawn external CLI, stream logs, and capture unified diffs/patches.
- Diff viewer modal allowing per-file inspection and selective application.
- Apply/Revert logic uses `git apply` or safe patch utilities with conflict detection and messaging.
- Session history logging for auditing and recovery.

### Preview & Build Workflow
- Embedded WebView pointing to running dev server (auto-detected port) with hot-reload toggle.
- Controls for starting/stopping template-specific dev server commands and viewing logs.
- Build step triggers template build, exports zipped artifacts, and optionally runs deploy hooks.
- Build log console with severity filtering and timestamps.

### Guardrails & Error Handling
- Enforce limits (≤20 photos, ≤15 animations, slider bounds) front-end and backend.
- Detect availability of AI CLIs, provide remediation instructions.
- Display actionable error messages with recovery tips across operations.

## Non-Functional Requirements
- Cross-platform parity (Win/macOS/Linux) via Tauri packaging with minimal setup friction.
- Deterministic file changes: AI outputs as unified diffs to mitigate unexpected overwrites.
- Secure command execution: restricted whitelist, transparent command display, sandboxed project directories.
- Performance: responsive UI with debounced disk writes, efficient state management via Zustand.
- Observability: log streaming, spec history snapshots, optional telemetry with user consent.

## Open Questions
- Which CLI is default if both Claude and Codex are available? How do we prioritize or load-balance?
- Do we require Node.js version management per template, or bundle runtime hints?
- Should templates support non-JS stacks (e.g., Astro + Markdown) in v1, or focus on React ecosystems only?
- What is the policy for template licensing and third-party assets bundled with packs?
- How will users authenticate to Claude/Codex CLIs—do we need integrated token storage helpers?
- What is the rollback strategy when patch apply fails mid-way? Auto-stash, revert, or manual instructions?
- Should we support `.env` variable editing within the app for template-specific configs?

## Out-of-Scope (v1)
- Automated deployment integrations (Netlify, Vercel, custom SSH) beyond foundational hooks.
- Marketplace for community templates/presets (only local management initially).
- Real-time collaborative editing or multi-user workspaces.
- Advanced analytics/SEO tooling beyond basic prompts and spec metadata.
- Component-level marketplace or AI-assisted layout reflow beyond template-defined sections.

## Dependencies & Assumptions
- Users have requisite CLI binaries installed (Claude/Codex) and valid credentials.
- Templates ship with compatible package managers (npm/pnpm/bun) and align with OS restrictions.
- Local filesystem access is permitted for project directories and template caches.

## Maintenance Notes
- Update this document when new templates or features expand scope.
- Link derived specs (e.g., schema definitions, command APIs) as they are produced in subsequent tasks for traceability.
