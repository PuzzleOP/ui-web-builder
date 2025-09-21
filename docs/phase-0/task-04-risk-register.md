# Task 04 — Risk Register

## Purpose
Catalog major risks for the AI web builder project, categorize by impact/likelihood, and outline mitigation/contingency strategies. Review each milestone and update as scope evolves.

## Risk Matrix (Initial Assessment)
| ID | Risk | Category | Likelihood | Impact | Owner | Mitigation Strategy | Contingency Plan |
|----|------|----------|------------|--------|-------|---------------------|------------------|
| R-01 | AI-generated diffs introduce regressions or security issues | Product / Quality | Medium | High | Engineering | Enforce unified diff review, sandbox apply via git, add manual approval gates | Auto-create git checkpoint before apply; provide rollback instructions |
| R-02 | External CLIs (Claude/Codex) unavailable or rate-limited | Dependency | Medium | High | Platform | Pre-flight checks, offer offline prompt builder, document installation + quotas | Graceful degradation with mock generator; notify user to retry later |
| R-03 | Template packs become outdated or incompatible | Content | Medium | Medium | Template Guild | Automated schema validation, CI smoke builds per template, version pinning | Disable affected template with warning; provide update instructions |
| R-04 | Cross-platform packaging issues (Windows code signing, Linux dependencies) | Release | Medium | High | Release Eng | Early packaging tests, maintain OS-specific checklists, use CI matrix | Delay release on affected platform, publish workaround docs |
| R-05 | Large asset imports cause performance or storage issues | UX / Performance | Medium | Medium | Frontend | Enforce asset size checks, show storage usage, stream uploads | Abort upload with actionable error; suggest optimization tips |
| R-06 | Spec schema changes break backward compatibility | Architecture | Low | High | Tech Lead | Version spec schema, provide migration scripts, use Zod refinements | Detect outdated spec and auto-upgrade with backup |
| R-07 | Security vulnerabilities in template dependencies | Security | Medium | High | Security Champion | Dependabot-like scanning, curated dependency baselines, vulnerability alerts | Quarantine template, publish CVE notice, expedite patch |
| R-08 | Dev server port collisions or firewall blocks preview | Platform | Medium | Medium | Platform | Implement port detection with fallback, expose manual port input, document firewall setup | Prompt user to select alternative port; offline preview fallback |
| R-09 | Build/export commands fail due to environment differences | DevOps | Medium | Medium | Release Eng | Capture environment diagnostics, support pnpm/npm/bun, provide containerized fallback | Allow user to download log bundle; offer guided fix checklist |
| R-10 | Licensing issues with bundled templates/assets | Legal | Low | High | Product | Curate only permissive assets, maintain attribution metadata, legal review | Remove offending content, push template update, notify users |
| R-11 | User data privacy concerns (asset ingestion, logs) | Compliance | Low | Medium | Product | Scope filesystem access, redact sensitive data in logs, provide telemetry opt-out | Provide manual deletion tools; document data handling |
| R-12 | Incomplete documentation slows onboarding | Adoption | Medium | Medium | Product | Maintain docs per task, create quickstart + troubleshooting, gather feedback | Schedule doc sprint; embed contextual help in-app |

## Monitoring & Review
- Reassess risk levels at the end of each project phase.
- Link mitigation tasks to backlog items to ensure follow-through.
- Record occurrences/near-misses in release retrospectives.
