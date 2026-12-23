# Foundation email follow-up — October 22, 2026

## New information and live checks

The owner supplied the email chain through October 19. Mike reported on October 1 that the account is under his personal name and that accepting the work-email invitation failed. On October 19 he asked where the privacy policy was and said The Fountain Fund is the submitting organization. These statements do not establish the formal Apple membership entity/type; obtain Membership Details from the account holder instead of assuming either Individual or Organization enrollment.

Read-only App Store Connect/API and public-policy checks at 2026-10-22T07:39:38Z:

- FreePass 1.0, build 15: REJECTED, MANUAL release.
- Mike's Foundation-domain invitation: ADMIN, expired September 29. No accepted Foundation-domain user appears in the complete user list. The old invitation was already expired by his October 1 attempt; the exact UI error was not provided.
- Support URL: `https://www.fountainfund.org/`. Privacy URL: `https://freepass-privacy.vercel.app`.
- The public policy returned HTTP 200, included OpenAI disclosures, and matched the prepared HTML byte for byte. No replacement Foundation policy URL appears in the supplied chain; publication elsewhere on that site was not exhaustively checked.
- No invitation was sent/resent, no email was sent, and no account, production metadata, app implementation or submission state was changed.

Credential-free check receipt: `.context/audit/email-followup-2026-10-22.json`.

## Who does what

| Item | Developer work | Foundation/account-holder work |
| --- | --- | --- |
| Policy | Send the actual live policy link and prepared HTML; update app/ASC links after publication. | Website manager publishes the complete FreePass policy on the Foundation domain and returns its URL. |
| Expired invitation | Resend/coordinate the Admin invitation when recipient is ready; troubleshoot any fresh error. | Accept within three days using the intended Foundation-domain Apple Account; share exact error if it fails. |
| Membership | Read the Membership Details evidence and prepare any Apple Support request. | Supply entity/type evidence; the authorized holder/organization representative completes any required enrollment/legal verification. |
| Resubmission | Verify affiliation/URLs, make needed app changes, build, retest live services and reviewer paths, refresh metadata/notes and resubmit when ready. | Resolve ownership/website dependencies. |

The normal individual-to-organization conversion documentation has eligibility conditions, including founder/cofounder status; do not promise that Mike can simply convert an individual enrollment. If needed, ask Apple for the supported path for the authorized Foundation representative.

Loan-terms disclosure applicability remains a separate clarification, not a confirmed item in the September 24 rejection. Do not reintroduce an unconditional request for APR/repayment terms in this email.

The earlier ownership/infrastructure handoff topics in the chain are not established complete by these checks. Existing physical-device, email capacity, backups and human operations limits remain in `LAUNCH_CHECKLIST.md`; they are separate from this email's immediate App Review dependencies.

## Prepared artifacts

`.context/email-followup-2026-10-22/` contains the unchanged policy HTML/Markdown and an unsent response. The draft's attachment must actually be attached, and its future invitation-resend action must be coordinated; neither was performed by the read-only investigation.

## Sources

- Owner-provided email chain, read in full; raw personal email text is kept out of tracked files.
- [Apple invitations: expire after three days](https://developer.apple.com/help/app-store-connect/manage-your-team/add-and-edit-users/).
- [Apple membership updates and organization conversion](https://developer.apple.com/help/account/membership/updating-your-account-information/).

## Later authorized contact update — October 22

The owner requested `mbutler@fountainfund.org` as the policy contact. Updated the policy source and all prepared HTML/Markdown copies, set the policy update date to October 22, and refreshed the handoff archive. Privacy-site [PR 4](https://github.com/tianyi-gu/freepass-privacy/pull/4) passed deployment checks and was merged as `03dfc6777594b0a3a1d40f59ce32982d781ddf16`.

At 07:54:41 UTC the live Vercel policy returned HTTP 200, matched the updated attachment byte for byte, contained the new contact and no longer contained the old developer email. Receipt: `.context/audit/privacy-contact-2026-10-22.json`. Only the contact/date paragraph changed; no AI/data disclosures changed. This publication does not complete the separate Foundation-domain hosting requirement. No email or invitation was sent and no app was resubmitted.
