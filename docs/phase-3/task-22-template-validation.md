# Task 22 — Template Metadata Validation

## Objective
Automate validation of template metadata files against the canonical JSON Schema to prevent malformed packs from entering the system.

## Implementation
- Added `ajv`, `ajv-cli`, and `ajv-formats` as dev dependencies in the monorepo `package.json`.
- Introduced `pnpm validate:templates` script that runs `ajv validate -s templates/meta.schema.json -d 'templates/samples/*.meta.json' --strict=false`.
- Updated CI workflow (`.github/workflows/ci.yml`) to execute the validation step in the lint job, ensuring PRs fail if metadata drifts from the schema.

## Follow-ups
- Extend command to scan user-installed template directories once those are part of the repo.
- Add a guard in the Tauri loader (Task 18) to perform schema validation at runtime once AJV or similar is bundled client-side.

## Verification
- Command validates sample metadata file; failures produce explicit schema errors during CI runs.
- Strict mode disabled for now to avoid warnings about unknown formats; revisit once schema stabilized.
