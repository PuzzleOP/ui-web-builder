# Task 10 — Secrets Management & Environment Templates

## Objective
Define how contributors should handle sensitive configuration (AI CLI credentials, signing keys) and provide `.env` templates to standardize local setup without risking accidental commits.

## Actions Taken
- Added root `.gitignore` with explicit exclusions for `.env*`, build artifacts, and platform-specific clutter.
- Created `apps/desktop/.env.example` capturing expected environment variables:
  - `CLAUDE_CLI_API_KEY` / `CODEX_CLI_API_KEY` for AI model CLIs when sourcing credentials from env vars.
  - `AI_WEB_BUILDER_DATA_DIR` to override default preset/config directory.
  - `TAURI_SIGNING_*` placeholders for release signing.
- Documented recommended storage practices (macOS Keychain, Windows Credential Manager, `pass`/`gopass` on Linux) and guidance on injecting secrets at runtime rather than committing plaintext.
- Noted CI requirements: signing keys remain empty for debug builds; production pipelines must inject via repository secrets + environment protection rules.

## Storage Guidelines
1. **Local Development:** Keep `.env` files out of version control. Reference `.env.example` to create `.env.local`, leveraging OS-native secret stores where possible.
2. **CLI Credentials:** Prefer reading from OS keychain wrappers or prompting the user. If env vars are necessary, load them via `dotenv` only in dev builds and avoid logging their values.
3. **Signing Keys:** Store private keys encrypted (e.g., macOS Keychain, Windows Credential Manager). For CI, configure GitHub Actions secrets `TAURI_SIGNING_PRIVATE_KEY` and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` when release automation is introduced.
4. **User Data Directory:** Default to `~/.ai-web-builder`; allow overrides through env var or in-app settings while validating paths to prevent directory traversal.

## Follow-ups
- Implement runtime utilities (frontend + Tauri) to read `.env` values safely, redacting sensitive fields in logs.
- Extend documentation once deploy hooks or additional third-party services are integrated.
- Add security review checklist before enabling automated release signing.

## Verification
- Manual inspection confirms `.gitignore` excludes secret files.
- `.env.example` provides canonical variable names without values, reducing onboarding friction.
