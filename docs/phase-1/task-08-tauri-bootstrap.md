# Task 08 — Tauri Bootstrap

## Objective
Initialize the Tauri + React desktop application scaffold within `apps/desktop`, pin the Rust toolchain, and document launch validation steps.

## Actions Taken
- Created Vite + React frontend structure (`index.html`, `src/` with `App.tsx`, Tailwind-ready `styles.css`, and `vite.config.ts`).
- Authored `apps/desktop/package.json` with Tauri/Vite scripts, React dependencies, and workspace TypeScript linkage.
- Added `tsconfig.json` extending root compiler config and including `src-tauri` for shared typing.
- Established Tauri backend skeleton under `apps/desktop/src-tauri`:
  - `Cargo.toml` referencing `tauri`, `serde`, and `tauri-build`.
  - Minimal `src/main.rs` bootstrapping `tauri::Builder`.
  - `tauri.conf.json` wiring dev/build commands and basic window metadata.
  - `rust-toolchain.toml` pinning stable channel plus `rustfmt`/`clippy` components for reproducibility.
- Seeded Tailwind token variables and placeholder UI in React to confirm styling pipeline later.

## Environment Notes
- `pnpm` and Rust toolchain are not currently installed on this machine, preventing live execution of `pnpm install`, `pnpm tauri dev`, or `cargo` commands.
- Verified absence via `pnpm --version` and `cargo --version`; install steps documented for future execution.

## Verification Steps (Pending Dependencies)
1. Install PNPM (`npm install -g pnpm` or corepack) and run `pnpm install` at repo root.
2. Change into `apps/desktop` and execute `pnpm tauri dev` to launch the desktop shell once Rust toolchain is available (`rustup` with stable channel).
3. Ensure the app window renders the placeholder counter UI and hot reload functions.
4. Run `pnpm tauri build` to confirm bundling after dependencies resolve.

## Follow-ups
- Integrate ESLint/Tailwind configs with this package once dependencies are installed.
- Extend Tauri configuration with command allowlist as commands implement (see Task 17+).
- Add cross-platform CI checks in Task 09 after ensuring toolchains available in automation environment.
