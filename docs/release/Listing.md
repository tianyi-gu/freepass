# Proposed App Store listing

## Name
FreePass Philly

## Subtitle
Philadelphia reentry guide

## Description

Returning home to Philadelphia? Find local resources, save useful contacts, and connect with others in your community.

• Search more than 100 organizations by name or topic, including housing, food, employment, health care, and legal aid.
• Get directions, call a provider, or save a resource for later.
• Explore community events, ask public questions, and share advice.
• Learn about budgeting and credit through free courses. Keep a personal spending record on your device.
• Ask Casey, an optional AI assistant, to help you navigate the directory. You choose whether to share messages and audio with OpenAI.

Browse the directory without signing in. A free account lets you save resources, store documents, and participate in the community.

Michael Butler independently owns FreePass, with support from The Fountain Fund. Organizations in the directory run their own programs. Contact them directly for current requirements and availability.

## Keywords
reentry,Philadelphia,housing,jobs,food,education,community,resources,events,employment,legal aid

## App Review notes for the revised build

FreePass is a Philadelphia reentry directory and community guide independently owned by Michael Butler. The Fountain Fund supports the project and is one of the organizations in the directory. It does not own or operate FreePass.

In response to Guideline 3.2.1(viii), we removed the loan inquiry route, dedicated lender promotion, application links and loan-specific onboarding prompt. FreePass does not accept applications, assess eligibility, make loans, collect repayments or connect to bank accounts. General provider websites can describe services, including loans. The Budget tab is a local spending log.

You can test without signing in. From Home, tap Resources to browse listings. Search for The Fountain Fund to see the same listing layout as other providers. Tap Courses to see financial education, then scroll to Explore Money Smart. In Account, you can find the owner, app support and privacy policy.

Casey is optional. Tap Casey to see the OpenAI disclosure before any chat, audio or speech request. Declining keeps non-AI features available. You can revoke permission in Account under Privacy. Sharing selected survey answers requires a separate opt-in. Use the dedicated review login fields to test account-only features.

## Publisher checklist — keep out of the listing

- Confirm the proposed name is available and Mike approves the attribution and support address. Use the new name consistently on Apple surfaces.
- Resolve provider classification with App Review. Confirm the acceptable owner-controlled domain and registered team email. Publish both pages from site/ on that domain over HTTPS and test them publicly. Set Support URL to /support/ and Privacy Policy URL to /privacy/ on it. Replace PRIVACY_POLICY_URL in constants/ai-consent.ts and the policy probe in scripts/check-production-health.mjs before the final build. Do not use a guessed URL.
- Recheck the privacy disclosures, age questions and distribution territories. Verify the reviewer account without pasting credentials into free text. Confirm all listing claims and screenshot sizes against the actual release binary.
- After agreement acceptance and access verification, build a new signed version. Verify TestFlight on physical iPhone and iPad, including audio, photo picker, login, recovery, deletion and consent. Retain manual release. Do not resubmit unchanged build 15.
