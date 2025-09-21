# Cross-platform AI Web Builder

Tauri + React desktop application that orchestrates AI-assisted website generation. The project couples curated template packs with model-driven code changes (Claude Code CLI / Codex CLI) while keeping users in control through diff approvals, live preview, and build/export tooling.

> **Status:** Early scaffold. Phase 0–3 tasks completed (requirements, tooling, UI shell, template/preset workflows). Remaining phases will add AI integration, dev server orchestration, build/export, and packaging.

## Key Capabilities (current)
- Monorepo workspace (`pnpm` + Tauri) with linting, formatting, CI, and Tailwind design tokens.
- React shell featuring sidebar navigation across panels (Home, Design, Content, Animations, AI & Build, Preview).
- Zustand state management for project metadata, design controls, content ingest, animations, AI session, preferences.
- Template library UI sourcing metadata via Tauri command; search + selection flows feed project init.
- Preset storage CRUD (save/apply/delete) persisted in `~/.ai-web-builder/presets`.
- Project initialization form validates inputs, verifies template metadata, and tracks recents.
- JSON schema + AJV validation safeguarding template metadata.
- Extensive documentation in `docs/` capturing each task’s deliverables, decisions, and follow-ups.

## Repo Structure
```
apps/
  desktop/             # Tauri + React source (Vite frontend + Rust backend commands)
    src/
      components/      # Shared UI primitives (PanelShell, EmptyState)
      features/        # Route-specific feature panels (home, content, animations, ai, preview)
      hooks/           # React hooks (template catalog, presets)
      lib/             # Form helpers, Tauri invoke wrappers, validation schemas
      store/           # Zustand slices + persistence
      src-tauri/       # Rust commands (templates, presets)
packages/
  config/              # Placeholder for future shared config packages
templates/
  meta.schema.json     # Template metadata schema (draft-07)
  samples/             # Example template metadata files
  docs/                # Template authoring guidelines
docs/
  phase-0..phase-3/    # Task-by-task documentation
plan.md                # Master execution plan (updated as tasks complete)
README.md              # Project overview (this file)
```

## Getting Started
1. **Install prerequisites**
   - Node.js ≥ 18.18.0 with pnpm (`corepack enable`).
   - Rust stable toolchain with `rustfmt` + `clippy` (`rustup default stable`).
   - Tauri dependencies (per OS): see [Tauri prerequisites](https://tauri.app/v1/guides/getting-started/prerequisites).
2. **Install JS dependencies**
   ```bash
   pnpm install
   ```
3. **Run development shell**
   ```bash
   cd apps/desktop
   pnpm tauri dev
   ```
   The app launches with the current React shell; template/preset actions operate on local metadata.
4. **Lint & validate**
   ```bash
   pnpm lint          # ESLint + typecheck
   pnpm format:check  # Prettier
   pnpm validate:templates  # AJV schema validation for template metadata
   ```
5. **Build desktop binaries (debug)**
   ```bash
   cd apps/desktop
   pnpm tauri build --debug
   ```

## Template & Preset Workflow
- Template packs provide `*.meta.json` descriptors validated against `templates/meta.schema.json`.
- Presets persist under `~/.ai-web-builder/presets/<id>.json`; the Home screen exposes CRUD UI, while backend commands handle filesystem operations.
- Project initialization ensures a template is selected and metadata is valid before registering workspace details and recents.

## Documentation
- **Execution plan:** `plan.md`
- **Task logs:** `docs/phase-*/task-*.md`
- **Template authoring guide:** `templates/docs/template-pack-guidelines.md`
- **Preset storage notes:** `docs/phase-3/task-20-preset-storage.md`
- **Project init flow:** `docs/phase-3/task-21-project-init.md`

## Roadmap (next phases)
- Spec management + diff workflows (Phases 4–7).
- Dev server orchestration, preview embedding, build/export tooling (Phases 8–9).
- Guardrails, telemetry toggles, packaging, and QA (Phase 10).
- Optional enhancements (preset marketplace, deployment adapters, semantic search) tracked in plan backlog.

## Contributing
1. Create feature branches off `main`.
2. Ensure lint/type checks + template validation pass.
3. Document changes in relevant `docs/phase-*` entries if they correspond to roadmap tasks.
4. Use conventional commit style (e.g., `feat:`, `chore:`) when possible.

---

Maintained by PuzzleOP.
