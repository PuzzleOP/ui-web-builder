# Task 03 — Competitive Scan

## Scan Scope (2025-09-21)
Focused on AI-assisted website builders targeting small businesses, agencies, or designers. Mix of desktop and web SaaS tools to contextualize differentiators for the Tauri-based AI web builder.

## Summary Matrix
| Product | Modality | Strengths | Constraints | Notable References |
|---------|----------|-----------|-------------|--------------------|
| Wix ADI / Wix Studio | Web SaaS | Mature template ecosystem, robust CMS, integrated hosting, AI copy & image generation | Limited code export flexibility, vendor lock-in, heavy UI | Widely used baseline for non-technical users |
| Framer AI | Web SaaS | High-fidelity design output, smooth animations, strong designer adoption, custom code blocks | Requires Framer hosting for production hand-off, limited backend integration | Competitive on motion/visual polish |
| Durable AI Website Builder | Web SaaS | Ultra-fast single-page generation, includes CRM & business tools | Minimal customization depth, simplistic design controls | Targets small businesses wanting speed |
| Relume AI (and Library) | Web SaaS (Figma + Webflow) | Component library with AI sitemap, integrates with Webflow, strong wireframing workflow | Dependent on Webflow for production, split tooling (Figma/Web) | Appeals to agencies for speed-to-wireframe |
| Dorik AI | Web SaaS | Simple pricing, straightforward builder, supports exporting HTML/CSS | Limited advanced animations, less template variety | For simple landing pages |
| TeleportHQ | Web/SaaS | Code export (React, Next.js), AI-assisted components, design-to-code capabilities | Enterprise pricing, less polish in AI copy | Closer to developer-centric outcomes |
| Uizard | Web SaaS | Design-from-sketch, mobile/web prototypes, AI design suggestions | Focus on prototyping rather than production code | Inspiration for sketch ingestion workflows |
| Vercel v0 (early access) | Web | Natural language to React/Tailwind components, integrates with Next.js ecosystems | Early-stage reliability, limited template curation | Strong developer alignment |

## Key Insights
- **Code Ownership Gap:** Most competitors are SaaS-first with limited local control. Delivering a desktop app with on-disk projects, git integration, and template customization addresses developer/designer desire for ownership.
- **Template Depth:** Established players offer rich template libraries. Our differentiator must be curated templates with high-quality `meta.json` metadata and animation presets to compete on polish.
- **AI Diff Safety:** Few tools expose unified diffs or approval workflows—provides a trust differentiator if we emphasize transparency and rollback.
- **Animations & Motion:** Framer sets the bar for motion design. Including curated animation catalog with preview will position our offering as a motion-aware alternative to static generators.
- **Offline/Local Workflow:** Tauri desktop approach bypasses browser resource constraints, enables integration with local CLIs, and appeals to privacy-sensitive agencies.
- **Extensibility Opportunity:** Exposing CLI hooks and template authoring docs invites developer ecosystem contributions, unlike closed SaaS builders.

## Risks Observed
- Users expect turnkey hosting. Our current scope stops at export; ensure messaging clarifies deployment responsibility or prioritize deploy hooks later.
- Competitors invest heavily in marketing copy/image generation; need to integrate with existing CLIs or outline third-party guidance to avoid perception of feature gaps.
- Animation-rich templates can impact performance; align success metrics to monitor build size and runtime metrics to avoid being perceived as heavy.

## Actionable Differentiators for v1
1. Emphasize diff approval and spec transparency to build trust versus black-box AI outputs.
2. Provide high-quality template packs tailored to verticals underserved by generic builders (clubs, salons, events) with associated content schema.
3. Highlight local asset ownership and ability to integrate with existing git workflows as a unique selling proposition.
4. Offer structured prompt presets informed by template metadata to reduce trial-and-error compared to open-ended competitors.

## Maintenance Notes
- Revisit competitor scan each milestone; track emerging players (e.g., newly launched local-first builders).
- Collect user feedback referencing alternative tools to keep the matrix relevant.
