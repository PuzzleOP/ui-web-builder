# Task 06 — Monorepo Scaffolding

## Objective
Set up the baseline repository structure for a PNPM-powered monorepo containing the desktop Tauri app and future shared packages.

## Actions Taken
- Created `apps/` and `packages/` directories with initial placeholders (`apps/desktop`, `packages/config`).
- Authored root `package.json` (private) with Node engine requirement and PNPM package manager reference (`pnpm@9.0.0`).
- Added `pnpm-workspace.yaml` covering `apps/*` and `packages/*` globs.
- Dropped README placeholders explaining planned contents for desktop app and shared config package.

## Follow-ups / Notes
- PNPM CLI not currently installed on system (`pnpm --version` missing). Documented need to install PNPM ≥9 before running workspace commands.
- `postinstall` script currently shells into `pnpm -r install`; adjust once actual package manifests exist.
- Node 18.18+ required; confirm availability during environment setup.

## Verification
- Directory structure confirmed via `ls`.
- `package.json` validates as JSON (manual inspect). No pnpm commands executed due to missing CLI.
