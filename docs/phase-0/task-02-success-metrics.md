# Task 02 — v1 Success Metrics

## Purpose
Define quantitative and qualitative indicators that validate the cross-platform AI web builder meets core user and business goals. These metrics inform acceptance testing, instrumentation, and post-launch evaluation.

## Primary Outcomes
- **Time to First Usable Site:** Measure from project creation to successful preview rendering with AI changes applied.
- **AI Change Confidence:** Track user acceptance rates of AI-generated diffs and frequency of manual reverts.
- **Build Reliability:** Ensure export/build pipelines succeed consistently across target OSes.

## Metric Catalogue
| ID | Metric | Definition | Target | Measurement Method | Notes |
|----|--------|------------|--------|--------------------|-------|
| M-01 | Time to First Preview | Median minutes for new project → dev server preview with applied AI diff | ≤ 15 min | Instrument timestamps for project creation, first AI apply, preview success event | Indicates onboarding friction and template readiness |
| M-02 | AI Diff Acceptance Rate | % of AI diff sessions applied without manual edits or reverts | ≥ 70% | Count apply events vs revert events per session | Low rates may signal prompt tuning or template issues |
| M-03 | Iteration Velocity | Average number of AI runs per project session | 3–5 runs | Log run events per session | Highlights engagement; >8 may imply prompt frustration |
| M-04 | Build Success Rate | % of build/export commands that complete without error | ≥ 95% | Capture build command exit codes | Track by OS to isolate environment gaps |
| M-05 | Build Duration | Median minutes from build start to artifact ready | ≤ 6 min | Timestamp build start/finish | Ensure template dependencies remain lean |
| M-06 | Template Validation Coverage | % of templates passing schema checks before listing | 100% | Automated validation pipeline results | Protects users from broken scaffolds |
| M-07 | Spec Integrity | # of spec validation errors per week | < 5 | Aggregate Zod validation failures surfaced to users | Identify UX confusion in controls |
| M-08 | CLI Availability Compliance | % of sessions with required CLI detected | ≥ 90% | Startup environment checks | Drives onboarding docs & warnings |
| M-09 | Crash-Free Sessions | % of sessions without unhandled error/crash | ≥ 99% | Error boundary + telemetry logs (opt-in) | Ensures stability perception |
| M-10 | Support Tickets to Sessions Ratio | # of issues logged per active user-week | < 0.1 | Manual tracking / in-app feedback | Indicates documentation + usability health |

## Leading Indicators (Pre-launch)
- **Prototype Usability Tests:** 5 user tests achieving M-01 under controlled conditions.
- **CI Build Stability:** 10 consecutive CI runs passing lint/type/Rust/Tauri smoke suite.
- **Template QA Checklists:** Each template passes manual smoke (create → preview → build) on macOS + Windows.

## Instrumentation Requirements
- Event logging for major milestones (`project_created`, `ai_run_started`, `diff_applied`, `dev_preview_loaded`, `build_succeeded`, `export_completed`).
- Timestamped backend logs for command executions.
- Optional telemetry toggle storing minimal anonymized data; fallback to local log export if telemetry disabled.
- Dashboard or periodic report summarizing metrics for release reviews.

## Maintenance
- Review targets each milestone; adjust thresholds once real usage data arrives.
- Document metric ownership (e.g., Product vs Engineering) and update responsibilities in release checklist.
