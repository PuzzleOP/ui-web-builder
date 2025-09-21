# Task 18 — Template Loader Command

## Objective
Expose a Tauri command that enumerates available template packs by reading `*.meta.json` descriptors, performing basic validation, and returning metadata to the frontend.

## Implementation
- Added `apps/desktop/src-tauri/src/commands/templates.rs` with a `list_templates` command.
  - Accepts optional search options (custom paths, include samples flag).
  - Defaults to scanning `templates/` and `templates/samples/` relative to the app working directory when no paths supplied.
  - Parses each metadata file into strongly typed `TemplateMeta` structures (serde-backed) and returns `TemplateSummary` entries containing parsed metadata and validation status.
  - Handles read/parse errors gracefully by embedding error messages in response while continuing other files.
- Introduced `commands` module wiring and registered the command via `tauri::generate_handler!` in `main.rs`.
- Metadata structs mirror the schema from Task 17 (defaults, build commands, assets, dependencies, preview hints, instructions).

## Usage Notes
- Frontend can invoke `list_templates` to render gallery cards (Task 19).
- Command response includes `is_valid` flag and error list to surface schema issues to users.
- The command currently validates via strict deserialization. JSON schema validation will be expanded during Task 22.
- Optional `paths` parameter enables user-configured template directories in future settings.

## Follow-ups
- Integrate `ajv`/`jsonschema` validation for richer error reporting (Task 22).
- Extend command to ensure required template project directories/files exist (e.g., `package.json`).
- Hook into preferences to allow custom template search paths beyond defaults.
