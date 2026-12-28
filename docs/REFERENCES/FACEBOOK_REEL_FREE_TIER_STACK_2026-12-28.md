# External Reference Note — Facebook Reel: Free-Tier Website Stack

**Captured:** 28 December 2026  
**Source:** https://www.facebook.com/reel/1499234744950069  
**Publisher shown by Facebook:** Revoply AI  
**Reference type:** Inspiration / future technical option — not an implementation decision.

## What the Reel claims

The Reel caption describes building a website with a database, user sign-in, email and file storage, with a stated $0.00 bill when each service stays within its free-tier limits. It explicitly notes that a custom domain is not included in the free offer.

The caption lists these services:

| Service | Potential role suggested by the Reel | SmartPickHub relevance |
|---|---|---|
| Cloudflare Pages | Website hosting / deployment | Already used for SmartPickHub Pages; no migration implied |
| Neon | Managed database | Possible future option if the project needs persistent relational data |
| Clerk | Authentication / user sign-in | Possible only if member accounts or protected user areas become a real requirement |
| Resend | Transactional email delivery | Possible for future account, contact, or notification emails |
| Cloudflare R2 | Object/file storage | Possible for future user uploads or larger managed media assets |
| Revoply AI | Named in the Reel as the publisher/creator tool | Its exact role and suitability were not established from the accessible caption |

## Important qualifications

- The $0.00 statement is the Reel's claim, not a verified cost estimate for SmartPickHub.
- Free tiers have usage limits, eligibility conditions, and may change. Exceeding limits can create charges.
- A custom domain is explicitly excluded from the Reel's free-cost claim; SmartPickHub already has its own production domain, so domain cost/ownership must be treated separately.
- The accessible Facebook page exposed the caption and service links, but not enough of the actual video demonstration to verify setup steps, architecture, quotas, security configuration, or current pricing.
- No claim is made that these services are required, superior to the current setup, or compatible with every existing project workflow without further review.

## Future-use decision

Keep this as a reference only. Revisit the stack only when a concrete requirement appears:

1. Database-backed features or structured data beyond the current static catalogue → evaluate Neon (and alternatives).
2. Customer/member login or protected dashboards → evaluate Clerk, including privacy, data export, and account lifecycle.
3. Transactional email requirement → evaluate Resend, deliverability, sender-domain setup, and limits.
4. User file uploads or object storage requirement → evaluate Cloudflare R2, access controls, lifecycle, and egress/operation costs.
5. Continue using Cloudflare Pages for the existing static site unless a measured requirement justifies a change.

Before adopting any service, verify official current pricing/free quotas, data location and privacy terms, security controls, integration effort, and total cost at the expected usage. Do not add accounts, credentials, dependencies, infrastructure, or billing commitments merely because they appear in this Reel.

## Project status

- **Reviewed:** Facebook Reel metadata/caption and the service names/links it exposed.
- **Documented:** This future-reference note on an isolated documentation branch.
- **Not done:** No service signup, integration, code change, dependency addition, DNS/domain change, deployment, or billing action.
- **Next:** Keep the note for future architecture decisions; no immediate implementation task is opened.
