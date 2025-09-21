# Project: Cross‑platform AI Web Builder (Tauri + React)

## 0) Objectives

* Cross‑platform desktop app (Windows/macOS/Linux) for generating websites via AI (Claude Code CLI / Codex CLI) with:

  * Preset templates library (verticals: restaurant, café, club, salon, event, portfolio, etc.)
  * Design controls: minimalist↔complex, effects density, motion vs static, modernity, minimalism, color palette (3–4 colors with picker + RGB/hex), typography scale.
  * Content ingest: JSON data file (business info), logo file, up to 20 photos.
  * Prompt box + model dropdown (Claude Code CLI / Codex CLI).
  * Animations tab: choose up to 10–15 named animations (or free‑text), preview them.
  * Embedded browser with hot reload.
  * One‑click export/build & optional deploy hooks.

---

## 1) Architecture Overview

**Frontend (React + Vite + Tailwind + shadcn/ui):**

* Panels: Presets, Controls, Animations, Assets, Preview, Build Log.
* State management: Zustand (or Redux Toolkit) + Zod for schema validation.
* Diff viewer modal to approve AI file changes before applying.

**Bridge (Tauri):**

* Rust `#[tauri::command]` for: process spawning/streaming, file I/O, template operations, animation previews (if local), port detection, zipping/building, and watching filesystem.

**Generators (External CLIs):**

* Claude Code CLI or Codex CLI invoked with:

  * A structured spec (`spec.json`), user prompt, chosen template, and current workspace path.
  * Instruct model to return **unified diffs** or a file patch set (to keep deterministic applies).

**Preview Runtime:**

* Preferred: run dev server (Vite/Next/Astro) in workspace; WebView points to `http://localhost:<port>` (HMR).
* Alternative: file:// preview + a tiny WS reload server (Tauri command broadcasts reload).

---

## 2) Template & Preset System

### 2.1 Template Packs

* Each template pack = npm project scaffold + `/templates/<pack>/meta.json` describing:

  * Name, vertical tags, default colors, default typography, default animations.
  * Build commands: `dev`, `build`, `export`.
* Examples: `next-tailwind-shadcn`, `astro-restaurant`, `vite-landing`.

### 2.2 Presets (User‑selectable)

* Stored under `~/.ai-web-builder/presets/*.json`.
* Contains values for sliders, toggles, color palette, typography scale, selected animations, content mapping.
* UI: Left sidebar gallery with search, tags, and preview thumbnail.

### 2.3 Spec Normalization

* A single normalized `spec.json` is emitted into the project root on every change (see §6).

---

## 3) Animations Catalog & Previews

* `/catalog/animations.json` with \~30 curated options (select up to 10–15):

  * "fade-in-up", "slide-left", "scale-in", "staggered-cards", "parallax-hero", "reveal-on-scroll", "marquee", "tilt-card", "hover-lift", "button-ripple", etc.
* Each entry specifies:

  * id, name, description, CSS/JS snippet hints, recommended library (Framer Motion/GSAP/vanilla CSS), intensity range (0–3), accessibility notes.
* **Preview:** A dedicated React route renders a demo area that loads the snippet; WebView shows live.

---

## 4) UI Layout (Screens)

1. **Home / New Project**

   * Choose Template Pack
   * Choose Preset (optional)
   * Create project folder
2. **Design**

   * Sliders: `complexity`, `effectsDensity`, `staticness`, `modernity`, `minimalism` (0–100)
   * Color pickers: primary, secondary, accent, neutral (RGB/hex + preview swatches)
   * Typography scale (e.g., 0.8–1.4), radius scale
3. **Content**

   * Drop JSON (validated by Zod) → maps fields into spec
   * Upload logo (png/svg), photos (1–20), alt text generator button
4. **Animations**

   * Multi‑select from catalog (max 15) + free‑text tags
   * Intensity slider (global) + per‑animation overrides
5. **AI & Build**

   * Model dropdown (Claude Code CLI / Codex CLI)
   * Prompt textarea (with variables e.g., {brand}, {colors})
   * Buttons: "Generate", "Apply Diffs", "Revert Last", "Run Dev Server", "Build", "Export Zip"
   * Build Log (streaming)
6. **Preview**

   * Embedded WebView to dev server (auto‑detect port)
   * Reload button + auto‑reload toggle

---

## 5) Folder Structure (Monorepo style)

```
web-builder/
  apps/
    desktop/              # Tauri + React app
      src/
        components/
        pages/
        hooks/
        store/
        lib/              # api bridges, validators, utils
        catalog/animations.json
      tauri/
        src/
          commands/
            process.rs
            files.rs
            templates.rs
            preview.rs
            watchers.rs
          main.rs
        tauri.conf.json
  templates/
    next-tailwind-shadcn/
      meta.json
      template/**
    astro-restaurant/
      meta.json
      template/**
```

---

## 6) Spec Schema (Zod)

```ts
// /apps/desktop/src/lib/spec.ts
export type Color = { hex: string; rgb: { r:number; g:number; b:number } };
export type AnimationRef = { id: string; intensity?: number };
export interface Spec {
  project: {
    name: string;
    templateId: string; // e.g. "next-tailwind-shadcn"
  };
  design: {
    complexity: number;       // 0–100
    effectsDensity: number;   // 0–100
    staticness: number;       // 0–100 (higher = less motion)
    modernity: number;        // 0–100
    minimalism: number;       // 0–100
    colors: { primary: Color; secondary: Color; accent?: Color; neutral?: Color };
    typographyScale: number;  // 0.8–1.4
    radiusScale: number;      // 0–1
  };
  content: {
    data: any;                // from uploaded JSON, validated per template
    logoPath?: string;        // copied into project/assets
    photos: string[];         // copied paths under project/assets/images
  };
  animations: AnimationRef[]; // max 15
  ai: {
    model: "claude-code" | "codex";
    prompt: string;
  };
}
```

**Persisted at:** `<projectRoot>/spec.json`. Updated whenever UI changes.

---

## 7) Tauri Commands (Rust)

1. `spawn_process(cmd: string, args: string[], cwd?: string) -> Stream<TokenizedLine>`

   * For AI CLIs, dev servers, and builds. Multiplex stdout/stderr.
2. `write_files(files: Array<{path: string; content: string}>, cwd: string)`
3. `apply_patchset(patch: string, cwd: string)`

   * Expects unified diff; returns list of changed files; conflict errors bubble to UI diff tool.
4. `watch_path(path: string) -> Stream<FileEvent>`

   * For external edits; trigger preview reload if file types match.
5. `ensure_template(templateId: string) -> TemplateInfo`

   * Copies `templates/<id>/template` into project folder if missing.
6. `detect_dev_port(cwd: string) -> number`

   * Parses dev server stdout or scans open ports for Vite/Next banner.
7. `zip_dir(src: string, destZip: string)`

> Security: restrict `cmd`/`cwd` to whitelisted executables/dirs; disallow arbitrary shell.

---

## 8) AI Orchestration Flow

1. **Prepare Context**

   * Ensure template scaffold present.
   * Write/refresh `spec.json` + `README-GEN.md` (short instructions for model: coding style, libraries, animations mapping, color tokens, accessibility goals).
2. **Prompt Construction**

   * System guidance (fixed):

     * "Generate changes as **unified diffs** against the repo root. No prose."
     * "Respect `spec.json` for design/animations/content."
     * "Prefer Tailwind + shadcn; map animations to Framer Motion unless specified."
   * User prompt (from UI) appended.
3. **Run CLI** (Claude/Codex) with working dir = project root.
4. **Receive & Validate** diff/patch output; show **Diff Viewer**.
5. **Apply** upon approval via `apply_patchset`.
6. If dev server running → HMR updates preview; else prompt to start.

**Rollback:** Keep `git init` in project root; every apply = commit; a “Revert Last” button runs `git reset --hard HEAD~1`.

---

## 9) Preview & Hot Reload

* Default: `npm run dev` for template pack; UI shows toggle to auto‑start on project open.
* WebView src = `http://localhost:<port>`; `detect_dev_port` listens to process output for the banner (`Local: http://localhost:5173`).
* If static preview mode: inject a small WS client into index and broadcast `reload` from Tauri on file changes.

---

## 10) Assets Pipeline

* On import, copy logo/photos to `<projectRoot>/public/assets/...` (or `src/assets`) according to template.
* Generate optimized variants (optional, later): create AVIF/WebP using a Node script (`sharp`) triggered via Tauri command.
* Alt text suggestions (later): small AI call on each image filename.

---

## 11) Color & Token Emission

* Emit Tailwind tokens in `tailwind.config.ts` and CSS variables in `globals.css`:

  * `--color-primary: <hex>`; etc.
* Provide a preview strip (primary/secondary/accent/neutral) and contrast checks (AA/AAA).

---

## 12) Error Handling & UX

* Banner warnings for missing CLIs (Claude/Codex) with “How to fix” links.
* Validate JSON data against template’s `content.schema.json`.
* Guardrails: max 20 photos, max 15 animations, sliders 0–100.
* Show process time + last success state.

---

## 13) Packaging & Updates

* `tauri.conf.json` configured for:

  * File system scope: project dirs, templates dir, temp dir only.
  * Allowed executables: node, npm, pnpm, bun, claude/codex CLIs.
* `npm run tauri build` produces MSI/DMG/AppImage.
* Optional: Tauri updater for delta updates.

---

## 14) Milestones (Execution Plan)

**M1 — Scaffold & Preview (2–3 days)**

* Tauri + React app bootstrapped
* WebView preview of a sample Vite app
* Process runner + streaming log pane

**M2 — Templates & Spec (2–4 days)**

* Template pack loader + project create
* Zod spec, color pickers, sliders wired; spec.json written to project

**M3 — Assets & Animations (3–5 days)**

* JSON/logo/photo ingest to project assets
* Animations catalog UI + demo preview route

**M4 — AI Integration (4–7 days)**

* Model dropdown + prompt builder
* CLI runner → diff viewer → patch apply → git commit

**M5 — Build/Export & Polish (3–5 days)**

* Start/stop dev server, detect port
* Export Zip, basic error states, guardrails

**M6 — QA & Packaging (2–4 days)**

* Cross‑platform tests (Win/macOS/Linux)
* Signed builds, minimal telemetry (optional)

---

## 15) Future Enhancements

* One‑click deploy (SSH/rsync to your Proxmox web host; Netlify/Vercel integration for demos)
* Component marketplace (hero variants, menu blocks, galleries)
* Data mapping UI (bind JSON fields to components)
* Analytics/SEO checklist & autogen metadata
* Multi‑model pipelines (draft via Codex, refine via Claude)
* Local semantic search over the project to let AI reason about codebase

---

## 16) Acceptance Criteria (v1)

* Create project from a template and preset.
* Adjust sliders/colors; `spec.json` updates instantly.
* Import JSON/logo/photos (≤20) → copied to project.
* Select up to 15 animations from catalog; preview in app.
* Choose model + enter prompt; run AI → review diffs → apply.
* Start dev server; Preview panel updates via HMR.
* Export zip of built site.

---

## 17) Minimal Contracts / APIs

**IPC (frontend → tauri)**

* `spawn_process({cmd, args, cwd}) -> stream`
* `apply_patchset({patch, cwd}) -> {changedFiles: string[]}`
* `write_files({files, cwd})`
* `watch_path({path}) -> stream`
* `ensure_template({templateId, dest}) -> {ok: true}`
* `detect_dev_port({cwd}) -> {port}`
* `zip_dir({src, dest}) -> {zipPath}`

**Template meta.json example**

```json
{
  "id": "next-tailwind-shadcn",
  "name": "Next + Tailwind + shadcn",
  "build": {"dev": "npm run dev", "build": "npm run build", "export": "npm run export"},
  "contentSchema": "./content.schema.json",
  "assets": {"logoPath": "public/assets/logo", "imagesPath": "public/assets/images"},
  "defaults": {"colors": {"primary": "#7C3AED", "secondary": "#10B981", "accent": "#F59E0B"}}
}
```

**Spec usage note in AI prompt**

* "Use `spec.design.colors` to set CSS variables in `globals.css` and Tailwind theme; map `spec.animations` to Framer Motion variants in components; load images from `public/assets/images`."

---

## 18) Security & Privacy

* Restrict command execution to a whitelist; show the full command line to the user.
* Sandboxed project dir; never read outside without user consent.
* Optional: redact secrets in logs.

---

## 19) Tooling & Libraries (v1)

* React, Vite, TypeScript, Tailwind, shadcn/ui, react-hook-form, Zustand, Zod
* Tauri, Rust crates: `tauri`, `tokio`, `notify`, `anyhow`, `git2`, `zip`
* Optionally: `framer-motion` inside templates

---

## 20) Definition of Done

* Builds install & launch on Windows/macOS/Linux
* Template → Spec → AI → Diff → Apply → Preview → Export loop works end‑to‑end
* No crashing paths when CLIs are missing; clear errors & recovery
