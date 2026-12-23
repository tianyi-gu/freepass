# FreePass launch checklist

See the [live December 22 review check](audit/REVIEW_2026-12-22.md). Build 15 remains rejected under 3.2.1(viii). All previous TestFlight builds have expired.

- [x] December 23. Verified [account email](audit/EMAIL_SETUP.md) with two disposable signups on production. Confirmation is required. The scheduled health check verifies configuration only.
- [x] Deploy Casey v3 and check voice, consent, routing and signed-in recommendations against published resources.
- [x] Apply the website corrections and PA CareerLink West map pin. Confirmed all 102 published listings have map coordinates and at least one contact method.
- [x] December 23. The Account Holder confirmed acceptance of the updated agreement. App Store Connect access, reviewer sign-in and profile access were verified.
- [ ] Confirm the appropriate enrollment and domain requirements with App Review given Mike’s ownership and the external lender.
- [x] December 23. Published the [corrected policy](https://freepass-privacy.vercel.app/) and [support page](https://freepass-privacy.vercel.app/support/) on the existing host with the existing public contact. Restored scheduled monitoring and added checks for both pages.
- [x] Replaced the outage notice with confirmation and password reset instructions after delivery tests passed.
- [x] Saved the FreePass Philly U.S. listing, support URL and screenshots.
- [ ] Verify updated review notes and attachments when selecting the new build. Confirm distribution territories.
- [ ] Upload a new build, test on physical devices via TestFlight and resolve the outstanding review issue before submitting again.

## Historical checks for build 15

- [x] Replace Gemini/Groq with server-side OpenAI and strict directory-only decisions.
- [x] Deploy the Edge Function, security migration and content corrections.
- [x] Remove provider keys from new mobile code and production EAS public variables.
- [x] Name OpenAI in the permission heading/button and disclose chat, microphone, read-aloud and optional survey sharing.
- [x] Require new local disclosure-version-3 consent from existing users; keep survey sharing separately off by default each session.
- [x] Provide decline, in-chat review/revocation, Account privacy controls and continued non-AI access.
- [x] Pass TypeScript, ESLint, 43 unit tests, iPhone/iPad browser consent checks and the native Release build.
- [x] Complete native consent acceptance and live backend/reviewer checks for the replacement candidate.
- [x] Publish the matching updated policy and refresh reviewer instructions/evidence.
- [x] Verify current published App Privacy declarations against the data inventory.
- [x] Prepare tested [app PR #7](https://github.com/tianyi-gu/freepass/pull/7) for the authorized merge; the linked GitHub status records the merge result.
- [x] Upload build 15 and verify Apple processing as VALID.
- [x] Resubmit build 15 with revised reviewer instructions and the native consent screenshot; September 22 receipt was WAITING_FOR_REVIEW; superseded by the September 24 rejection.
- [x] Keep App Store release timing **Manual**.
- [ ] Release manually after Apple approves and the owner decides to launch.

Prior directory/security owner sign-offs, email checks and operations work remain documented in [release acceptance](audit/RELEASE_ACCEPTANCE.md) and [operations](audit/OPERATIONS.md). They are historical evidence, not newly repeated tests.

## Follow-up limits acknowledged by the owner

- Test the actual TestFlight build on physical iPhone/iPad: microphone/audio quality, camera, native photo picker, accessibility and real-device email flows. No physical device was connected. Additional native automation attempts failed at the XCTest driver connection, before app steps ran; prior successful native evidence remains documented.
- Test email delivery to another recipient domain and monitor the initial Gmail 20-emails/hour cap. Expiry rejection was checked by aging only a synthetic account's recovery timestamp, not by waiting an hour in real time.
- Decide on Supabase capacity/paid hosting, scheduled off-site backups, provider spending alerts and human support/moderation coverage. The project remains Free; the new encrypted backup is local, not an automatic disaster-recovery service.
- Continue dependency maintenance. The owner reports the security assessment complete; this does not imply every transitive build-tool advisory was removed from the lockfile.

See [production audit](PRODUCTION_READINESS_HANDOFF.md) for the full evidence and scope. Build 14 was submitted after that preparation; no public release has occurred.
