# Task 07 — Coding Standards & Tooling

## Objective
Establish repository-wide linting, formatting, and typing standards covering TypeScript, ESLint, Prettier, Tailwind, and Husky-powered pre-commit hooks.

## Actions Taken
- Authored root `package.json` scripts for linting (`lint:eslint`, `lint:types`), formatting, and type-check workflows.
- Declared dev dependencies for TypeScript, ESLint ecosystem, Prettier, TailwindCSS, PostCSS, Husky, and lint-staged (versions pinned for reproducibility).
- Added `tsconfig.base.json` defining strict compiler options, shared path aliases, and DOM/ES libs.
- Configured ESLint via `.eslintrc.cjs` with React, TypeScript, import ordering, Tailwind plugin, and key rule customizations.
- Created Prettier config (`.prettierrc.json`) plus `.prettierignore` and `.editorconfig` for consistent formatting across files.
- Introduced `tailwind.config.ts` and `postcss.config.cjs` stubs that will be consumed by the desktop app once scaffolded.
- Initialized Husky pre-commit hook (`.husky/pre-commit`) that runs `pnpm lint-staged`; added `.husky/.gitignore` to keep generated helpers out of VCS.

## Follow-ups / Outstanding Items
- Run `pnpm install` after PNPM is available to materialize `node_modules` and Husky `_` helper scripts (`pnpm prepare`).
- Populate lint-staged targets with additional file types as sub-packages emerge (e.g., Rust, Markdown linting).
- Evaluate inclusion of Prettier Tailwind plugin once component library work begins.

## Verification
- Manual inspection confirms JSON/TS configs parse (no syntax errors).
- Husky hook references `_` shim; run `pnpm dlx husky install` post-install to generate script before committing.
