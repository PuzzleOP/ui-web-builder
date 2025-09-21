# Task 17 — Template Directory Schema

## Objective
Define the metadata schema for template packs, provide validation assets, and document authoring guidelines.

## Deliverables
- `templates/meta.schema.json`: JSON Schema (draft-07) describing required metadata fields (id, name, version, tags, defaults, build commands, content mapping, asset paths, dependencies, preview hints, instructions).
- `templates/samples/next-tailwind-shadcn.meta.json`: Example metadata file demonstrating a Next.js + Tailwind template.
- `templates/docs/template-pack-guidelines.md`: Authoring guide covering directory expectations, required fields, sample usage, and validation steps.

## Notes
- Schema enforces product guardrails (≤20 images, hex colors, semver versioning) and declares optional fields for future features (dependencies, preview instructions).
- Upcoming tasks will use this schema for runtime validation (Task 18 loader, Task 22 automated tests).
- The schema `$id` may be updated once hosted; currently references `https://example.com/...` placeholder.
