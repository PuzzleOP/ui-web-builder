# Task 19 — Template Gallery UI

## Objective
Surface available template packs inside the Home workspace, allowing users to browse, search, and initiate project creation.

## Actions Taken
- Implemented Tauri client helpers (`src/lib/tauri/client.ts`, `templates.ts`) plus global typings so frontend can call `list_templates` when the desktop runtime is available.
- Added `useTemplateCatalog` hook to manage template loading state, errors, and refresh semantics.
- Built gallery UI components:
  - `TemplateCard` renders metadata summaries with tags, version, and validation status.
  - `TemplateGalleryPanel` handles search filtering, empty states, and refresh actions.
- Updated Home page layout to include the gallery ahead of project/preset panels.
- Provided graceful fallbacks when running outside Tauri (returns empty list and logs warning).

## Follow-ups / Notes
- Selecting a template currently logs to console; Task 21 will wire this into the project initialization flow.
- Future enhancements: show validation errors inline, badges for missing assets, and action buttons for installing missing templates.
- Once schema validation (Task 22) is implemented, surface validation details in card footers.

## Verification
- Manual review ensures gallery renders cards when template metadata present; search filters by name/id/tags.
- Refresh button re-invokes loader command.
- Empty state messaging differentiates between loading, error, and no results scenarios.
