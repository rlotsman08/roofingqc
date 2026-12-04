## V6.8
- Removed Home links from navigation across all pages; logo home links retained.
- Removed homepage video control; muted looping playback respects reduced motion.

## V6.7
- Removed the Services dropdown footer note on Home, Services and About. Other service disclosures remain unchanged.

# V6.0
Fresh navy/ivory/copper company template; split hero, service-first homepage, roof-only reference imagery and mobile layouts. Existing APIs and account pages retained. Images are illustrative, not verified RQC photographs. Five competitor sites inspected; Tiger Team project page inaccessible.
# V5.9 — Company introduction

Six public marketing pages redesigned. Private account and backend retained. Roofing illustrations are not verified project photographs. Public service and system copy is curated in HTML. Contact uses phone links.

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

## V4.5
- Compact responsive homepage with title-only downward ticker, pause on hover/focus, accessible article dialog.
- Optimized shared logo, restored Feedback navigation.
- Safe DOM rendering rather than HTML interpolation of database content.
- Public catalog and history distinguish empty successful responses from API failures; labeled bundled fallback, no fabricated posts.
- Year filters with hover and selection effects; compact permit rows; design detail panel.
- Existing backend tests passed (14 groups). Live URL DNS/access failed; local browser navigation blocked.

## 4.6
- Enriched all 20 public BuildZoom sample permits with dates, addresses, valuations, fees and permit classifications where available; preserved five previously collected municipal references.
- Added missing permit identifiers and complete Margate identifier.
- Added source-attributed score, activity, pricing distribution, experience and licensing data to the company profile, with address discrepancy disclosed.
- Added expandable permit details and chronological ordering within each year; added individual design descriptions.
- Added additive Neon schema and one-time metadata migration. No changes to R2-free architecture.

## 4.7
- Added a documented roof-system collection to Designs, with links to individual permit records and clear separation from illustrative designs.
- Rechecked BuildZoom public sample; general gallery is not RQC work. No third-party gallery photos imported.
- No database schema changes.

## v4.8 visual refinement
- Added transparent-background RQC logo asset and favicon icon.
- Updated homepage hero to emphasize company name and roofing capabilities.
- Refreshed management dashboard layout and styling.
- Added favicon links across public HTML pages.

## 4.9.0 — Navigation and staff workspace
- Redesigned public header and responsive navigation, with a versioned stylesheet and high-contrast transparent logo.
- Rebuilt staff workspace with a light content surface, dark sidebar, overview links and API-backed first-page counts (24+ indicates more records may exist).
- Existing backend and database schema unchanged. No R2 required.
- Syntax checks and 14 backend tests pass. Live DNS and local browser navigation unavailable in the testing environment; visual layout is not verified.

## V5.0 — Interaction design
- Shared button styles and delegated press/release events across all HTML pages.
- Distinct navigation, selection, hover, press, release, keyboard focus and disabled states.
- Shorter headings and introductory copy; preserve business records and attribution.
- Backend, database schema and R2-free deployment unchanged.

## V5.2 — Daylight refresh
- Bright responsive roofing background, localized contrast and reduced visual clutter.
- Restored original catalog IDs and corrected detail-page logos. New concept images are used for matching seed records; no live database writes.
- Removed fabricated fallback company posts; unavailable feed uses a compact status.
- Syntax checks and 14 mocked backend tests passed; live deployment and browser rendering not verified.

## V5.4
Removed homepage secondary copy and badges, services/design/history introductory banners, duplicate documented-roof grid, and history search filters. Retained year selection, design catalog, permit details and staff APIs. Updated display mapping for legacy history images.

## V5.6 — interactive 3D meshes
- Replaced main roof and profile SVG previews with local Wavefront OBJ geometry and depth-tested WebGL rendering.
- Added nine roof shapes and 18 material-profile meshes, drag/keyboard rotation, zoom and reset.
- Model geometry is illustrative and original; researched CC0 external downloads were unavailable. No third-party meshes bundled.

## V5.7
Replaced 3D viewer with manual selection and right-side details. Added native color picker and hue slider. Real photo references link to external galleries; existing local illustrations explicitly labeled. Image downloads unavailable.

## 5.8
Architectural showroom layout, service detail dialogs, selectable design references and manufacturer visualizer links. No database changes.

## 6.2.0
Home and Services use six service categories and five roof types from Art’s Roofing navigation, with original descriptions and explicit availability labels. Unverified categories are inquiries, not confirmed offerings. Missing suitable imagery uses neutral placeholders. Backend unchanged.

## 6.3.0
Reference-inspired full homepage: introduction, experience, six service cards, roofing types, finish comparison, filterable permit portfolio, FAQ and contact. No competitor claims or imagery copied.

## 6.4
Reference-based public layout, service navigation, larger service imagery and RQC credentials section. Original reference styles could not be retrieved.

## 6.5.0
- Five-second user-selected video and screenshot-based hero.
- Six image-led hover menu entries with keyboard and touch access.
- Existing service pages and backend retained.

## V6.6
Compact Home and video controls; compact six-item dropdown; public-domain photo URLs and local fallback.
