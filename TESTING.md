# V4.3 validation

`npm run check` and `npm test` passed (14 groups). New tests cover text-only posts, disabled uploads and bundled image allowlist. Tests use mocked database, not live Neon. Cloudflare deployment and browser tests not performed. Historical V4.2 notes below are superseded for R2 features.

# Validation checklist

Local automated results: 13 Node test groups passed using a mock Neon adapter; JavaScript syntax checks passed. Mock SQL does not validate SQL execution or transactions. Chromium launched but navigation failed with ERR_BLOCKED_BY_ADMINISTRATOR. npm registry lookup failed (EAI_AGAIN); no real Wrangler build or lockfile. Static references checked separately.

## Before deployment
- Apply schema and seed on a backed-up staging Neon branch. Run setup a second time to verify idempotence. Confirm existing users can sign in and legacy hash upgrades preserve access.
- Verify signup, duplicate address, wrong and expired codes, resend cooldown, verification requirement, bot rejection, password reset link expiry/single use, email change and session revocation. Test suspension, restore, role changes, self-delete and developer protection. Verify no phone OTP is requested.
- Test every role using a separate browser context. Attempt prohibited operations using API requests. Verify drafts/scheduled posts and hidden feedback are not served publicly; test cache expiry. Check public media permission before and after unpublishing. Verify media byte-range playback, cleanup, upload rejection, replace/delete, and file size limits.
- Verify all history records, status labels and image permissions. Test all separate pages, account/dashboard flows, filters, pagination, keyboard and mobile viewport behavior. Homepage must fit a single viewport. Run Lighthouse for representative mobile and desktop devices; target LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1.
- Inspect Worker logs, cron execution and R2 storage cleanup, verify secrets never enter client assets, review production rate limits and dependency audit. Enable Cloudflare observability and appropriate security monitoring. Have a qualified reviewer test concurrency and access controls before public launch.

Static verification: 35 HTML files; 485 local HTML and seed references checked; zero missing.
