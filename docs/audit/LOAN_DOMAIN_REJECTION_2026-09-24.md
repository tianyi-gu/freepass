# Apple loan-service domain rejection — September 24, 2026

**Current status: FreePass 1.0 (15) is REJECTED.** Apple cited 3.2.1(viii) and requested that Product Page domains be owned/controlled by the submitting loan-service organization and match email domains of Apple Accounts registered to the developer team. The message also reiterates financial-provider enrollment requirements and warns about repeated unresolved submissions. It does not repeat the AI-consent findings; this is not blanket approval of every other requirement.

## Verified facts

App Store Connect API checked September 24 at 16:05 UTC:

| Item | Current value | Consequence |
| --- | --- | --- |
| Support URL | `https://www.fountainfund.org/` | Organization website, but no matching email-domain user on this team. |
| Privacy Policy URL | `https://freepass-privacy.vercel.app` | Shared hosting domain does not establish Fountain Fund ownership/affiliation. |
| Marketing URL | Empty | No replacement needed unless a first-party marketing page is introduced. |
| Account Holder/Admin emails | `gmail.com` and `sas.upenn.edu` domains | None matches `fountainfund.org`. No team user at any role uses that domain. |
| Signing profile TeamName | `Michael Butler` | Legal enrollment type/entity must be confirmed; display/team name alone is not proof. |
| Version/build | 1.0 (15), REJECTED, MANUAL release | No new resubmission or public release performed for this finding. |

Local credential-free snapshot: `.context/audit/loan-domain-rejection-2026-09-24.json`.

The Foundation publicly lists `mbutler@fountainfund.org` for Philadelphia. This is an existing contact to ask about, not a verified Apple Account or authorization to invite/grant access.

## App behavior relevant to Apple's classification

- `app/loan-inquiry.tsx` describes the lender's eligibility/program and opens an external Google Sites loan-inquiry page.
- `app/(drawer)/learning-academy.tsx` and `app/money-smart.tsx` contain loan-inquiry calls to action.
- `app/fountain-fund.tsx` uses first-person lending language.
- These are real product features; a claim that the app contains no loan service would not accurately describe the current presentation. Loan-feature removal would be a separate product decision, not a hidden review-only switch.

## Required resolution

1. The account holder must confirm the developer membership's legal entity/type. If it is an individual enrollment, coordinate with Apple Developer Support about the correct organization enrollment/conversion path. Changing an Apple Account email does not itself convert the membership.
2. Align genuine Account Holder/responsible Admin Apple Accounts with the Foundation's company domain. Do not use a fabricated identity, unrelated domain or newly created Gmail account as evidence of lender affiliation.
3. Publish the full FreePass-specific privacy policy and a real support page under the Foundation's domain. Preserve the prior OpenAI disclosures. The proposed paths `/freepass-privacy` and `/freepass-support` are not live URLs and must not be entered into metadata before publication and verification. Confirm the responsible support/privacy contact.
4. Verify live pages and registered account roles/domains, then update Product Page metadata. Update in-app privacy/support links and produce a new binary if those links change. Preserve the current consent controls.
5. Record genuine domain/account/entity evidence in reviewer notes before resubmission. Separately, clarify whether 3.2.2(ix) applies to the informational screens/external inquiry link. Apple did not cite missing loan terms in the September 24 rejection. Asking for lender-approved terms was a precaution, not a confirmed requirement to resolve this rejection; do not present it as an unconditional owner task or invent disclosure values.

## September 25 clarification: lender versus app functionality

- The live Foundation [What We Do page](https://www.fountainfund.org/what-we-do) explicitly identifies the organization as a nonprofit lender that provides microloans, in addition to financial education and community support.
- The live [Loan Inquiries page](https://www.fountainfund.org/loan-inquiries) links to the same Google Sites inquiry destination used by the app. Embedded form contents were not available in the browser text extraction; no form was submitted.
- A fresh review of the app routes, loan references and Supabase source found no native loan application, underwriting, disbursement or repayment workflow. `app/loan-inquiry.tsx` opens the website using `lib/links.ts` / `Linking.openURL`; its question CTA opens the ordinary question modal, which inserts into `questions`.
- The app does present first-person lender language, program eligibility and dedicated inquiry calls to action. Those are a plausible explanation for Apple's lending classification, not confirmation of the reviewer's exact reasoning.
- The known rejection is about Product Page domain ownership and developer affiliation under 3.2.1(viii). Whether the additional personal-loan disclosure rule applies to this resource/community app requires separate assessment/clarification. Absence of a native application is relevant evidence for that discussion but does not by itself overturn the domain rejection.
- The unsent Mike email now focuses on account affiliation, membership entity and the website contact. The unsent reviewer draft asks about classification and disclosure applicability. No app behavior, live metadata, accounts or submission state were changed.

The actual Foundation domain/website administrator and account holder are needed for the unresolved ownership steps. No account roles, emails, DNS, app behavior or production metadata were changed in this investigation.

## Prepared handoff

`.context/fountain-fund-domain-handoff.zip` contains the existing policy in HTML/Markdown, precise website/account steps and an **unsent** App Review clarification draft. The packet preserves the current operational privacy contact until the Foundation confirms an appropriate replacement. It has not been sent to anyone or published.

## Primary sources

- The September 24 rejection supplied by the owner.
- [Apple 3.2.1 / 3.2.2 and financial-service guidelines](https://developer.apple.com/app-store/review/guidelines/#acceptable).
- [Organization enrollment and individual conversion](https://developer.apple.com/help/account/membership/program-enrollment).
- [Updating membership information](https://developer.apple.com/help/account/membership/updating-your-account-information).
- [The Fountain Fund's published contact](https://www.fountainfund.org/questions).
