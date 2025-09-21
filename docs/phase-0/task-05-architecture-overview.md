# Task 05 — Architecture Overview

## Purpose
Describe the high-level architecture for the Cross-platform AI Web Builder, mapping relationships between React frontend panes, Zustand stores, Tauri backend commands, and external toolchain interactions.

## Layered View
```
+--------------------------------------------------------------+
|                    Desktop Shell (Tauri)                     |
|  +------------------------+   +----------------------------+ |
|  | React Frontend (Vite)  |   | Rust Commands (`tauri::`)  | |
|  |                        |   |                            | |
|  | - Panels (Home,... )   |   | - spawn_process            | |
|  | - shadcn/ui components |   | - apply_patchset           | |
|  | - Zustand stores       |   | - write_files              | |
|  | - react-hook-form/Zod  |   | - ensure_template          | |
|  | - Preview WebView      |   | - detect_dev_port          | |
|  +-----------+------------+   | - zip_dir                  | |
|              |                | - watch_path               | |
+--------------|----------------+----------------------------+-+
               |
               v
+----------------------------------------------------------------+
|                  Workspace & External Dependencies              |
|  - Template packs (npm projects with meta.json)                 |
|  - Project directories (spec.json, assets, git repo)            |
|  - External CLIs (Claude Code CLI / Codex CLI, Node, PNPM)      |
|  - Dev server processes (Vite/Next/Astro)                       |
+----------------------------------------------------------------+
```

## Data Flow Summary
1. **State Management:** UI controls mutate Zustand slices → validation via Zod → `spec.json` sync through Tauri `write_files` command.
2. **Template Lifecycle:** Home panel requests template list → Tauri `ensure_template` verifies availability → project init scaffolds workspace and seeds spec.
3. **AI Workflow:** Prompt submission → Tauri `spawn_process` executes selected CLI with generated prompt/spec payload → CLI emits diffs → frontend diff viewer consumes streamed patches → user approves → `apply_patchset` applies to workspace.
4. **Preview Loop:** User starts dev server → Backend spawns `dev` command → `detect_dev_port` returns host/port → WebView loads preview → filesystem watchers trigger reload signals.
5. **Build & Export:** Build command executed via `spawn_process` → logs streamed to Build panel → on success, `zip_dir` packages output for download → optional deploy hook executed within controlled commands.

## Key Modules & Responsibilities
- **React Panels:** Encapsulate feature domains (Design, Content, Animations, AI & Build, Preview) with shared layout shell.
- **Zustand Store Slices:**
  - `projectSlice`: metadata, paths, active template/preset.
  - `designSlice`: slider values, color palette, typography scale.
  - `contentSlice`: JSON data status, asset manifests.
  - `animationSlice`: selected catalog entries, intensities.
  - `aiSlice`: model selections, prompt history, session logs.
- **Validator Layer:** Zod schemas per slice ensures front-end validation prior to backend operations; shared schema definitions reused by Rust via `schemars` or bridging JSON spec.
- **Rust Command Modules:** Organized under `tauri/src/commands/` for process management, filesystem, templates, networking, ensuring minimal surface and clear test coverage.
- **Workspace Watcher:** Rust `notify` crate monitors project directories → emits events to frontend for spec/preview refresh cues.

## Integration Points
- **External CLIs:** Access restricted to whitelisted binaries, commands surfaced to user with logs.
- **Template Packs:** Versioned directories managed by app; metadata consumed in UI for selection and spec defaults.
- **Persistent Storage:** User presets and settings stored under `~/.ai-web-builder`, respecting OS-specific conventions.

## Observability & Telemetry
- Streaming logs from spawned processes displayed in Build/AI panels.
- Optional telemetry adapter emits anonymized event data aligned with success metrics (Task 02).
- Local log files retained per session for debugging (opt-in).

## Security Considerations
- Command execution guardrails (whitelist, argument sanitation).
- Filesystem scope controlled via `tauri.conf.json` except project directories.
- Diff approval ensures no direct blind writes from AI output.

## Maintenance Notes
- Update diagram as new commands or panels are introduced.
- Cross-reference with risk register (Task 04) when architecture changes alter mitigations.
