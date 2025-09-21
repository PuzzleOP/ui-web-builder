# Task 21 — Project Initialization Flow

## Objective
Wire template selection into project metadata and provide a form to initialise workspaces, verifying templates via the Tauri backend.

## Implementation
- **Template Selection:**
  - Expanded project store metadata (`templateName`, `templatePath`, `templateTags`) and added `selectTemplate` + `initializeProject` actions (`apps/desktop/src/store/projectSlice.ts`).
  - `TemplateGalleryPanel` now highlights the active template and dispatches selection to the store.
  - `TemplateCard` reflects selected state visually.
- **Backend Support:**
  - Added `ensure_template` Tauri command returning `TemplateSummary` to confirm metadata availability (`apps/desktop/src-tauri/src/commands/templates.rs`), registered in `main.rs`.
- **Frontend Helpers:**
  - `ensureTemplate` helper (`lib/tauri/templates.ts`) invokes the command with graceful fallbacks.
  - New validation schema `projectInitSchema` ensures project name and workspace path inputs.
- **NewProjectPanel:**
  - Replaced placeholder with form collecting project name and workspace path.
  - Displays the currently selected template with tags.
  - On submission, calls `ensureTemplate`, hydrates project metadata, and updates recents list via store.
  - Provides inline status messaging for success/error states.

## Follow-ups
- Integrate native folder pickers and actual template copying/export steps in future tasks.
- Persist additional project metadata (preset selection) once CRUD flows mature.
- Add toast notifications and telemetry once UX layer available.

## Verification
- Manual reasoning shows that selecting a template updates store state and highlights the card.
- Creating a project without a template shows error messaging; with a template it stores metadata and updates recents.
- Backend command reuses template discovery logic; safe fallback when template missing.
