# Template Pack Guidelines

This document defines the structure and requirements for template packs consumed by the AI Web Builder.

## Directory Layout
```
templates/
  meta.schema.json           # Canonical JSON Schema for template metadata
  samples/
    <template-id>.meta.json  # Example metadata files (reference only)
```

Each template pack exists outside this repository (npm project). It must include a `meta.json` file at the root or under a `meta/` directory depending on distribution. The metadata must conform to `meta.schema.json`.

## Required Sections
- **id** *(string, kebab-case)* — unique template identifier.
- **name / description** — human readable information.
- **version** *(semver)* — track template releases.
- **tags** — vertical or feature tags for search filtering.
- **defaults** — optional design defaults (colors, slider values) and default animations.
- **build** — package manager preference and commands for dev/build/export.
- **content** — location of JSON schema for business data and mapping hints.
- **assets** — directories for logo/images and supported formats.

Optional sections include `author`, `license`, `dependencies`, `preview`, and `instructions`.

## JSON Schema
See `templates/meta.schema.json` for contract details. Validation will occur during template discovery (Task 18 and Task 22). The schema enforces constraints such as:
- `id` pattern: `^[a-z0-9-]+$`
- Color fields must be valid hex codes.
- Asset limits align with product guardrails (≤20 images).
- Build commands and dependency hints declare required tool versions.

## Sample Metadata
Reference `templates/samples/next-tailwind-shadcn.meta.json` for an example describing a Next.js + Tailwind template. This file includes recommended defaults and annotations for upcoming features.

## Submission Checklist
1. Template project builds successfully with declared commands.
2. `meta.json` validated against schema (`pnpm dlx ajv validate -s meta.schema.json -d <meta.json>`).
3. Content schema and assets directories exist relative to metadata file.
4. Animations listed are present in catalog (Task 32).
5. Licensing information included if third-party assets are bundled.
