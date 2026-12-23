# FreePass handoff

Start with the [December 22 App Store Connect check](audit/REVIEW_2026-12-22.md) and [release checklist](LAUNCH_CHECKLIST.md). Build 15 remains rejected. Michael Butler owns FreePass and The Fountain Fund supports it. The original [September rejection](audit/LOAN_DOMAIN_REJECTION_2026-09-24.md) and [October follow-up](audit/EMAIL_FOLLOWUP_2026-10-22.md) are historical.

Prior production/security evidence is retained in [production readiness](PRODUCTION_READINESS_HANDOFF.md). Deployment details are in [the OpenAI runbook](audit/OPENAI_DEPLOYMENT.md); resolved email setup and its ongoing capacity limits are documented in [email setup](audit/EMAIL_SETUP.md) and [operations](audit/OPERATIONS.md).

Current workspace branch: `project-status-overview`; target: `origin/main`. Do not rename the branch. Never commit `.context`, `.env`, signing material, service keys or raw session transcripts. Obtain reviewer credentials from App Store Connect rather than putting them in a handoff document.
