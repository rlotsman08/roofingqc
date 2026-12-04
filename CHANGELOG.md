# V4.3 — No R2

- Worker name rqc; removed R2 binding and runtime operations.
- Staff posts are text only. Catalog and history select bundled images.
- Setup normalizes legacy R2 references; legacy media tables retained if already present. Back up existing database first.
- 14 mocked test groups passed; live deployment untested.

# V4.2 implementation notes

Preserves original lightweight frontend, public navigation, static responsive hero, three roles, and company-specific content. See README.md for new features and remaining work. `migrations-0042.sql` documents the additive migration (also included in schema.sql, applied by setup). No credentials included. `projects-seed.json` contains 25 previously identified permit references, including multiple references to Sabal Gardens. The earlier 38-permit aggregate is not treated as a verified project count. 

Compatibility decision: Cloudflare Workers has a reported native PBKDF2 iteration ceiling of 100,000; new password hashes use HMAC pepper plus the existing PBKDF2 count instead of an unsupported 600,000 iteration count. See https://github.com/payloadcms/payload/issues/18274 and https://developers.cloudflare.com/workers/platform/limits/. Test on the deployed Worker.

## v4.4 showcase update
- Added RQC logo asset and showcase-style homepage/article feed.
- Rebuilt Services, Designs, and History public pages with static fallbacks.
- Added local posts.json and projects.json fallbacks so public pages still render without database content.
