# Task 09 — CI Skeleton

## Objective
Introduce GitHub Actions workflow that exercises key quality gates: lint/type-check, Rust formatting/clippy, and a Tauri build smoke test.

## Actions Taken
- Added `.github/workflows/ci.yml` with three jobs:
  - **Lint & Typecheck:** Installs PNPM dependencies, runs ESLint, TypeScript checks, and Prettier verification.
  - **Rust fmt & Clippy:** Uses `dtolnay/rust-toolchain@stable` to ensure `rustfmt` and `clippy` run against `apps/desktop/src-tauri`.
  - **Tauri Build Smoke:** Installs Linux system deps required for Tauri, provisions Node/PNPM/Rust, and executes `pnpm tauri build --debug` to confirm bundling.
- Enabled concurrency cancellation to avoid duplicate runs per branch.
- Injected signing env vars placeholders so the Tauri action can execute without secrets during debug builds.

## Follow-ups / Notes
- Workflow assumes PNPM and Rust toolchains are accessible via corepack and rustup in GitHub-hosted runners; document in README once validated.
- `pnpm install` will fail locally until PNPM is installed; ensure repository contributors enable corepack before running CI locally.
- Consider adding cache steps for Cargo (`actions/cache`) if build times become significant.
- Future enhancements: matrix builds for macOS/Windows, artifact upload of Tauri bundles, integration test stage once preview pipeline stabilizes.

## Verification
- Workflow syntax reviewed manually; not executed locally due to lack of PNPM/Rust in current environment.
- Action references (checkout, setup-node, rust-toolchain) align with current versions as of 2025-09-21.
