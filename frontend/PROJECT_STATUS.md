# Project Status

> **Quick-Reference Source of Truth** — Read [AGENTS.md](./AGENTS.md) first before starting any task.

## Project Identity

- **Project Name:** GICOSA — Set 2013 (package: `gicosa2013-frontend`)
- **Reference Website:** https://msgoba-2-k13.vercel.app/
- **Repository Root:** `Gicosa2013/` (frontend application in `frontend/`; backend is currently an empty reserved directory)
- **Repository Branch:** `main`; local milestone commits may be ahead of `origin/main`. No push or deployment is performed without explicit instruction.

## Current Phase

**Milestone 15 — Frontend Integration & Final QA — Implemented and verified; awaiting user review**

Milestone 15 confirmed that the local Vite server serves the `frontend/` application, exercised public/member/admin routes and role flows in the browser, and resolved duplicate `| GICOSA` document-title suffixes by correcting callers of the shared `useDocumentTitle` hook. No other behavior was changed as part of that audit. See [docs/milestones/15-frontend-integration-final-qa.md](./docs/milestones/15-frontend-integration-final-qa.md).

**Homepage events preview:** The homepage Events & Gatherings section now shows only the Sample Annual Set Reunion demo event. The full event schedule remains on `/events`.

**Member Directory Cleanup:** The public and dashboard directories share a privacy-aware Featured Profiles section. Statistics cards and Recently Added Profiles have been removed. A persisted local shuffled-cycle algorithm rotates up to three eligible profiles daily and guarantees no profile repeats before the eligible cycle completes.

Implementation commit: `3fa90336a4e611ffd816568643807d0d2438be7d`.

**Public header navigation:** Members follows Home immediately, and the former Magazine action has been replaced with a Registration link to `/register`.

Implementation commit: `07e4345ee95befaf271c6d3f5099c5ce94b04704`.

**Executive Management:** `/admin/executives` and `/executives` are implemented with shared fictional context state. SUPER_ADMIN may appoint existing ADMIN accounts, edit positions/profile data and publication, and remove appointments while preserving account roles.

Implementation commit: `31bffd3367b5e90db9cef53015314780e284c00f`.

**Member Profile Image Management:** Shared `profileImage` metadata, local preview/simulated-save removal, reusable `ProfileAvatar`, directory/admin/executive fallback integration and signed-upload contract boundaries are implemented for frontend demonstration.

Implementation commit: `c7cdaaf98b95fff413679fae9bf8ac64352c49c5`.

**Pre-Milestone 15 Registration/Profile Improvement:** Implemented and locally verified. `/register` now collects grouped bio-data Sections A-C, integrates submitted values into the shared member profile, and redirects directly to `/dashboard/profile`. Profile editing now includes education, support, and directory/privacy sections; private directory preference excludes the current demo profile.

Implementation commit: `99eb435630b67551ec9d502b6714b862679269f8`.

**Dashboard navigation/direct login improvement:** Implemented. Dashboard navigation is fixed or sticky according to viewport, the primary six-link order is enforced, and successful login redirects immediately to `/dashboard`.

Implementation commit: `0fa7522599f272169e3404b4d209519420db2a23`.

**Deployment audit:** The live Vercel homepage is behind the current `frontend/` source. Live registered-route requests return 404, and the latest Vercel check on `e3fcf12` failed. A local SPA rewrite is now defined in `frontend/vercel.json`; the Vercel dashboard Root Directory and build settings remain unverified. See [the deployment audit](../docs/deployment/live-vs-local-homepage-audit.md).

**Cloudinary infrastructure:** COMPLETE — public emblem delivery verified.

**Brand update:** The official GICOSA emblem green-and-yellow identity has been applied to the global tokens and shared navigation/footer components.

**Cloudinary infrastructure:** Public image delivery is configured for cloud `ssmu1zpo`. The verified emblem is `gicosa-logo` at `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`; the header, footer, and foundation section use it through the centralized library. The homepage hero uses the separate Cloudinary `hero.jpg` image. No local emblem file is required.

**Focused bugfix:** Removed the homepage's broken imports of the deleted local emblem, added explicit Cloudinary-load fallbacks, and verified the app build and browser behavior. See [docs/bugfixes/emblem-deletion-react-crash.md](./docs/bugfixes/emblem-deletion-react-crash.md).

Fix commit: `aeb7febfa5b1d4823fcc200196b8fc555a8c6217`.

Brand update commit: `a4a7082` (`feat: adopt green and yellow institutional branding`).

## Milestone Summary

| Milestone | Title | Status | Git Commit |
| --- | --- | --- | --- |
| **MILESTONE 01** | Project Foundation and Architecture | **COMPLETE AND APPROVED** | `a6bea31` |
| **MILESTONE 02** | Design System and Visual Reconnaissance | **COMPLETE AND APPROVED** | `c669a3d` |
| **Documentation** | Documentation & AI Knowledge Transfer | **COMPLETE** | `85e52b8` |
| **MILESTONE 03** | Navigation and Shared Layout Implementation | **COMPLETE** | `99b1ef7` |
| **MILESTONE 04** | Homepage Implementation | **COMPLETE** | `67a1c7a` |
| **MILESTONE 05** | Public Inner Pages | **COMPLETE** | `1f5b8cb` |
| **MILESTONE 06** | Authentication Pages | **IMPLEMENTED — awaiting review** | `dc4d75e` |
| **MILESTONE 07** | Registration Enhancement and Member Onboarding | **IMPLEMENTED — awaiting review** | `3b3ea22` |
| **MILESTONE 08** | Member Dashboard and Profile Management | **IMPLEMENTED — awaiting review** | `3a50812` |
| **MILESTONE 09** | Skills, Services and Community Support | **IMPLEMENTED — awaiting review** | `763b788` |
| **MILESTONE 10** | Member Directory and Discovery | **IMPLEMENTED — awaiting user review** | `230b1d3` |
| **MILESTONE 11** | Admin Dashboard and Role Architecture | **IMPLEMENTED — awaiting user review** | `7faf7af` |
| **MILESTONE 12** | Admin Members Management & Profile Review | **IMPLEMENTED — awaiting user review** | `400d45b` |
| **MILESTONE 13** | Events and Announcements Management | **IMPLEMENTED — awaiting user review** | `8efd4a5` |
| **MILESTONE 14** | Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings | **IMPLEMENTED — awaiting user review** | `8acdb68` |
| **PUBLIC EVENTS** | Public Events Page and Homepage Integration (pre-Milestone 15 improvement) | **COMPLETE — awaiting user review** | `c08f3f3` + amendment `f30ab5c` (full: `f30ab5c793b53c9fafcac3aa92471b02f5f134b5`) |
| **MILESTONE 15** | Frontend Integration & Final QA | **IMPLEMENTED AND VERIFIED — awaiting user review** | `ce6acd4` (full: `ce6acd401adc9f6eb368121e2523fd8512dc13de`) |
| **CLOUDINARY** | Public Image Infrastructure | **COMPLETE** | `e81d2f8` |

## Current Milestone

**Milestone 15 — Frontend Integration & Final QA — implemented and verified; awaiting user review.** A 29-route browser sweep at 1440×900, 768×1024, and 390×844 passed route response/render, heading, image, and horizontal-overflow checks. Login/registration redirects, role-based admin navigation, dashboard/profile navigation, and responsive behavior were exercised. Fixed duplicate brand suffixes in profile, directory, professional-module, and community-support document titles. The production build passed with the existing large-chunk advisory. Detailed evidence and limitations are recorded in [docs/milestones/15-frontend-integration-final-qa.md](./docs/milestones/15-frontend-integration-final-qa.md).

**Pre-Milestone 15 improvement — Public Events Page and Homepage Integration — COMPLETE and verified; awaiting user review.** The public News & Articles page was replaced by a dedicated Events experience at `/events` (plus public `/events/:eventId` details), the homepage gained an upcoming-events section sharing the single `MemberProfileContext` events dataset, and `/news` redirects to `/events`. Fictional demonstration event records are excluded from every public surface (ADR-037); only events authored and published by authorized administrators appear publicly. No verified GICOSA Hangout record exists in the dataset, so its spotlight renders an explicit pending panel and no Hangout date, time, venue, description, or image was invented. Recovered in place from two interrupted prior agents with all staged work preserved. See [docs/milestones/public-events-page-and-homepage-integration.md](./docs/milestones/public-events-page-and-homepage-integration.md).

**Milestone 14 — Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings** — implemented and verified (pure Node assertions, headless Chrome CDP functional suite, viewport/mobile CDP suite, and M11–M13 regression checks all passed); awaiting user review.

Milestone 14 was started by Google Antigravity, which stopped mid-milestone, and was recovered in place without discarding Antigravity's work. It implements `/admin/communications`, `/admin/reports`, and `/admin/settings` (`ADMIN`/`SUPER_ADMIN` via `RoleGuard` + `AdminLayout`), plus member-accessible `/dashboard/notifications` and `/dashboard/settings/notifications` inside `DashboardLayout`. All state (`communications`, `memberNotifications`, `notificationPreferences`, `adminSettings`, `adminActivity`) lives in `MemberProfileContext` and resets on full reload. Delivery is simulated only (`IN_APP` sends create notifications; `EMAIL`/`WHATSAPP`/`SMS` simulate delivery counts only). Legacy competing `notifications` state was removed, `AccountSettingsPage` now shows a live read-only preference summary, and `AdminSectionPlaceholderPage.jsx` was deleted (all M11 placeholders are now implemented). See [docs/milestones/14-communications-reports-insights-admin-settings.md](./docs/milestones/14-communications-reports-insights-admin-settings.md).

## Pending Milestones

Milestone 15 is implemented and awaiting review; Milestones 06 and 08–14 also remain marked as awaiting review in the table above. Do not begin backend authentication, real persistence, real email/SMS/WhatsApp delivery, server-side scheduling/RBAC, deployment publishing, or Vercel configuration until separately scoped and approved.

## Last Verified Code State

- **Milestone 15 integration and final QA:** verified the running `http://localhost:5173/` app is served from `frontend/`; 29 routes × 3 viewport sizes (87 checks) passed route response/render, heading, horizontal-overflow, and broken-image checks. Browser interaction checks passed for the six profile-section links/toggle, desktop sidebar, demo login and registration redirects, and MEMBER/ADMIN/SUPER_ADMIN navigation. A focused post-fix browser check confirmed all nine affected dashboard routes show one `| GICOSA` suffix and raised no page errors. Latest `npm --prefix frontend run build` passed with Vite `8.4.6`, 2,355 modules, 845.08 kB JS and the existing >500 kB chunk advisory. See the M15 report for exact scope and limitations.

- **Pre-Milestone 15 public Events improvement:** recovered from two interrupted prior agents with all staged work preserved, completed, and verified. Pure Node assertions (temp script outside the repo) passed (`ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`) for seed integrity, public draft/demo exclusion, admin-authored public event flow and ordering, fail-closed GICOSA Hangout verification gates, and unchanged member/admin helper statistics. Production build `npm --prefix frontend run build` passed: Vite `8.4.6`, built in `958 ms`, `dist/index.html` `1.15 kB`, CSS `72.34 kB` (`index-_mtmWBrJ.css`), JS `810.15 kB` (`index-DkUgMTxJ.js`), with only the pre-existing >500 kB chunk advisory. Built-bundle checks confirmed the public Events copy strings and removed the News & Articles navigation label. The demo-data linkage amendment (ADR-039) re-ran the pure Node assertions (`ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`, including public upcoming/past demo record ordering, featured reunion spotlight selection, and Hangout precedence/gates) and the production build: Vite `8.4.6`, built in `715 ms`, `dist/index.html` `1.15 kB`, CSS `72.34 kB` (`index-_mtmWBrJ.css`), JS `811.07 kB`, with only the pre-existing >500 kB chunk advisory. Live dev-server and headless-Chrome viewport sweeps were not executed in this session because the execution environment blocks starting servers; that verification gap is recorded honestly instead of being claimed as passed.
- Milestone 14 recovery, implementation, and verification details are recorded in [docs/milestones/14-communications-reports-insights-admin-settings.md](./docs/milestones/14-communications-reports-insights-admin-settings.md). All test scripts and logs ran from outside the repository (`C:\Users\chind\AppData\Local\Temp\opencode\`); no test runner or package was added.
- Milestone 14 pure Node assertions (`verify-m14-unit.mjs`): **PASSED (exit 0)** — `All 10 pure-module assertion groups passed.` (role guards, communication allowlist/validation, audience preview privacy, notification visibility guard, 4×5 preference shape, settings allowlist/validation/`isSafeHttpUrl`, RFC 4180 CSV escaping, derived report builders/PII-free columns, M11–M13 visibility helpers).
- Milestone 14 production build: `npm --prefix frontend run build` **passed (exit 0)** on both runs:
  - With final source and before doc edits: Vite 8.4.6, `✓ built in 438ms`; `dist/index.html 1.15 kB` (gzip `0.55 kB`), CSS `71.56 kB` (`index-DISOuR26.css`, gzip `11.76 kB`), JavaScript `787.35 kB` (`index-Byg3GBg2.js`, gzip `185.05 kB`).
  - Final build re-runs after `.md` doc updates on the committed tree: Vite 8.4.6, `✓ 2347 modules transformed`, `✓ built in 518ms` / `✓ built in 413ms` (byte-identical outputs across both runs); `dist/index.html` `1.15 kB` (gzip `0.55 kB`), CSS `71.65 kB` (`dist/assets/index-6BGROa1E.css`, gzip `11.77 kB`), JavaScript `787.35 kB` (`dist/assets/index-CVyZQCSP.js`, gzip `185.05 kB`). Slight CSS delta comes from Tailwind v4 scanning utility examples in updated Markdown (no `src/` file changed after tests ran). Only the pre-existing >500 kB chunk advisory appeared.
- Milestone 14 functional Chrome CDP suite (`verify-m14-browser-a.mjs`, against `http://localhost:5173/`): **PASSED (exit 0, `ALL 13 browser functional assertion groups PASSED.`)** — SPA state persistence, `MEMBER` denied on all 8 `/admin/*` URLs, notification privacy/unread/mark-read/filters, 4×5 preferences reflected on Account Settings, `ADMIN` access and `/admin/super-admin` denial with no promote/revoke controls, `SUPER_ADMIN` access, `ADMINISTRATORS` visibility per role, full Communications lifecycle (draft privacy, edit, preview, past-date schedule rejection, future schedule, cancel schedule, simulated send, `EMAIL`-only creating zero member notifications, `IN_APP` and `BY_SECTOR` visibility), delete Escape+confirm and `SENT` immutability, Reports filters/invalid date alert/4 RFC 4180 CSV downloads with exact filtered row counts and zero PII + `adminActivity` logging, Settings ARIA tabs/validation/`javascript:` URL rejection/save/`compactTables` live density/reset/informational policy flags, and M11–M13 admin/member regressions. Zero uncaught exceptions, `console.error` calls, or non-favicon HTTP ≥400 responses.
- Milestone 14 viewport & mobile Chrome CDP suite (`verify-m14-browser-b.mjs`): **PASSED (exit 0, `ALL 17 viewport & mobile interaction assertion groups PASSED.`)** — 9 real direct full-page URL loads and 111 route × viewport checks (`MEMBER` 7 routes, `ADMIN` 15 routes, `SUPER_ADMIN` 15 routes at `1440×900`, `768×1024`, `390×844`) plus 7 mobile interactive groups (chip navigation + preference save, notification details, admin drawer → Communications, preview modal bounds at 390/768, CSS report bars + mobile CSV, settings tabs/reset modal/bell popover, Super Admin page at 390). Zero horizontal overflow, broken images, oversized inputs, console errors, page errors, failed requests, and **0 console/log warnings**.
- Extra M11–M13 regression script (`verify-m14-m13-regression.mjs`): **PASSED (exit 0, 3/3 groups)** — `MEMBER` event/announcement status visibility, `MEMBER` denied on `/admin/members/gicosa-demo-001`, `ADMIN` member detail has 0 promote/revoke buttons, `SUPER_ADMIN` management loads.
- Milestone 13 events & announcements build and browser verification are recorded in [docs/milestones/13-events-and-announcements-management.md](./docs/milestones/13-events-and-announcements-management.md).
- Milestone 13 Node assertions: **passed** (`ALL_MILESTONE_13_NODE_ASSERTIONS_PASSED`) for datasets, stats, member visibility/timing, priority sorting, validation, allowlists, and role restrictions.
- Milestone 13 production build: `npm --prefix frontend run build` **passed** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `70.46 kB`, JavaScript `674.69 kB`; built in `3.04s`.
- Milestone 13 browser verification: headless Chrome CDP checks at `1440×900`, `768×1024`, and `390×844` passed (`ALL_BROWSER_VERIFICATION_CHECKS_PASSED`) for member/admin event & announcement visibility, validation, create/edit/publish/unpublish/complete/delete-draft/archive/restore flows, live admin↔member state sync, Overview quick-action counts, role restrictions, and Milestone 11/12/public/auth regressions. Zero console errors, page errors, broken images, horizontal overflow, or failed requests (excluding pre-existing `/favicon.ico` 404).

- Milestone 12 admin member management build and browser verification are recorded in [docs/milestones/12-admin-members-management-and-profile-review.md](./docs/milestones/12-admin-members-management-and-profile-review.md).
- Milestone 12 Node assertions: **passed** (`ALL_NODE_ASSERTIONS_PASSED`) for the 12-record fictional dataset, stats, search/combined filters, validation, shared completion parity, editable-field allowlist, and role guards.
- Milestone 12 production build (after the `?view=incomplete` filter-reset fix): `npm run build` **passed** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `65.07 kB`, JavaScript `559.72 kB`; built in `411ms`.
- Milestone 12 browser verification: Chrome CDP checks at `1440×900`, `768×1024`, and `390×844` passed for `/admin`, `/admin/members`, `/admin/members?view=incomplete`, `/admin/members/:memberId`, edit validation/save, suspend/reactivate confirmation modals, live Overview stat/activity synchronization, protected `SUPER_ADMIN`, unknown ID fallback, stacked-card mobile roster, mobile admin drawer, Milestone 11 role restrictions, and direct-load regression on all public/auth/dashboard routes. One confirmed issue (`?view=incomplete` filter sticking when navigating back to `/admin/members`) was fixed and re-verified. Zero console errors, page errors, broken images, or failed requests beyond the pre-existing `/favicon.ico` 404.
- Milestone 09 skills/services/community build and browser verification are recorded in [docs/milestones/09-skills-services-community-support.md](./docs/milestones/09-skills-services-community-support.md).
- Milestone 11 admin dashboard, role architecture, and Super Admin Management verification are recorded in [docs/milestones/11-admin-dashboard-and-role-architecture.md](./docs/milestones/11-admin-dashboard-and-role-architecture.md).
- Milestone 11 role-access Node assertions: **passed** (`ALL_ROLE_ACCESS_ASSERTIONS_PASSED`).
- Milestone 11 production build (after mobile header fix): `npm run build` **passed** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `63.76 kB`, JavaScript `496.50 kB`; built in `793 ms`.
- Milestone 11 browser verification: `MEMBER` denial on `/admin`, `ADMIN` overview/popover/placeholder/`/admin/super-admin` denial, `SUPER_ADMIN` promote/revoke confirmation modals + activity feed updates, desktop/tablet/mobile (`1440×900`, `768×1024`, `390×844`) responsive checks, mobile header spacing re-check, and direct-load regression checks passed with zero console errors, page errors, broken images, or failed requests.
- Milestone 10 directory build and browser verification are recorded in [docs/milestones/10-member-directory-and-discovery.md](./docs/milestones/10-member-directory-and-discovery.md).
- Milestone 10 production build: `npm run build` **passed** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `52.41 kB`, JavaScript `430.79 kB`; built in `1.55 s`.
- Milestone 10 browser checks: directory search and all six filters, combined filtering, clear/no-results states, grid/list and load-more, privacy previews and settings integration passed; desktop/tablet/mobile layouts had no horizontal overflow. Existing dashboard, login, home and public member route passed direct-load checks; no broken images, console errors, page errors or failed requests were observed.
- Milestone 08 dashboard/profile build and browser verification are recorded in [docs/milestones/08-member-dashboard-profile-management.md](./docs/milestones/08-member-dashboard-profile-management.md).
- Milestone 07 registration/onboarding build and browser verification are recorded in [docs/milestones/07-registration-enhancement-member-onboarding.md](./docs/milestones/07-registration-enhancement-member-onboarding.md).
- Milestone 06 final build and browser verification are recorded in [docs/milestones/06-authentication-pages.md](./docs/milestones/06-authentication-pages.md).
- Final Milestone 05 build: `npm run build` **passed** (`dist/index.html 1.15 kB`, CSS 40.14 kB, JS 308.89 kB; Vite 8.4.6, 510 ms).
- Browser verification covered all 12 routes at `1440×900`, `768×1024`, and `390×844`: no horizontal overflow, broken `<img>` elements, invalid internal links, captured console errors, or failed browser requests. Mobile navigation open/close and the unknown-route fallback were verified.
- About and shared header/footer emblems loaded from the verified Cloudinary URL with natural dimensions `1061×1024` and `object-fit: contain`.
- Detailed Milestone 05 route and viewport results are recorded in [docs/milestones/05-public-inner-pages.md](./docs/milestones/05-public-inner-pages.md).
- Historical Milestone 04 build: `dist/index.html 1.15 kB`, `dist/assets/index-6uE9OE2I.css 37.63 kB`, `dist/assets/index-BvWYHtBB.js 285.33 kB` (`412ms`).
- All 12 routes loaded under the local Vite server; no horizontal overflow or captured console errors.
- Homepage verified at `1440×900`, `768×1024`, and `390×844`; h1 sizes were `72px`, `72px`, and `30px`.
- Final Milestone 03 build: `dist/index.html 1.16 kB`, `dist/assets/index-CUNPUyr9.css 34.88 kB`, `dist/assets/index-Cgde8tnI.js 270.81 kB` (`400ms`).
- Browser route verification covered all 12 registered routes with no horizontal overflow and no captured console errors.
- Verified viewports: `390×844`, `768×1024`, `1024×768`, `1280×900`, and `1440×900`.
- Verified mobile drawer open/close, Escape dismissal, route selection close behavior, body scroll locking, and scroll-triggered `.glass-nav`.

## Current Application State

- **Implemented & Verified:**
  - React 19 + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`) + React Router DOM 7 + Lucide React setup.
  - Full `src/` folder scaffold (`.gitkeep` in empty reserved directories).
  - Existing public/auth routes and dashboard routes remain registered; `/dashboard/directory` is integrated into dashboard navigation, and `*` retains the existing fallback.
  - Global design tokens (`src/styles/tokens.css` via `@theme static`), Fontshare `Satoshi` & Google Fonts `Inter` links (`index.html`), base styles, and core typography/container utilities (`src/index.css`).
  - Centralized primary and footer navigation data in `src/data/navigation.js`.
  - Homepage data centralized in `src/data/home.js`.
  - Nine public inner-page components in `src/pages/`, with shared page primitives in `src/components/common/` and content in `src/data/innerPages.js`.
  - Homepage sections implemented in `src/components/home/`; Milestone 05 did not rebuild the homepage.
  - Separate principal and president leadership sections use replaceable portrait and speech placeholders.
  - Official emblem delivered via the centralized Cloudinary entry `IMAGES.branding.emblem`; no source import depends on `src/assets/images/gicosa.jpg`.
  - Global institutional palette: green `#036632`, yellow `#FBE230`, dark green `#024B25`, light green `#EAF4ED`, pale yellow `#FFF9D9`, neutral `#F8F9F6`, text `#202820`, muted `#68736B`, border `#E1E8E1`.
  - Fixed `96px` public navbar with scroll-triggered glass state.
  - Accessible mobile drawer with Escape handling and route-selection/body-scroll cleanup.
  - Shared responsive 4-column footer.
  - `MainLayout` for public routes and `AuthLayout` for `/login` and `/register`.
  - Dedicated `/login` and `/register` screens with required-field/email validation, accessible inline errors and first-invalid focus, and password visibility controls.
  - Registration enhancement with full name, optional nickname, WhatsApp, email, city/town, state/country, password confirmation, and required consent.
  - Personalized frontend-only welcome and a seven-section profile-completion preview with Continue and Skip actions.
  - Password fields are cleared after valid submission; no credentials or registration details are persisted.
  - No authentication API, account creation, credential persistence, or password recovery.
  - Fictional member directory with case-insensitive search, six composable privacy-derived filters, responsive grid/list display, load-more pagination, featured/recent demo panels and in-page profile preview.
  - Reusable privacy projection removes private/invalid records before search and only exposes allowlisted Basic/Extended fields; contact/account data is excluded.
  - Existing demo profile Private/Basic/Extended selection updates its directory visibility and professional projection immediately.
  - Central Cloudinary URL helper, image library, reusable image component, and header emblem integration.
  - Verified Cloudinary emblem: `gicosa-logo` at `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`.
  - Unified 12-record fictional admin member dataset (`src/data/adminMembers.js`) and pure helpers (`src/utils/adminMemberHelpers.js`) sharing `calculateProfileCompletion`.
  - `/admin/members` roster with case-insensitive search, composable status/completion/location/sector filters, `?view=incomplete` deep-link handling, live statistics, responsive table/stacked-card layouts, and protected `SUPER_ADMIN` row.
  - `/admin/members/:memberId` profile review with section completion breakdown, full A–G admin-only detail sections, allowlisted temporary profile editing with inline validation and first-invalid focus, and safe unknown-ID fallback.
  - Reusable suspend/reactivate confirmation modal with Escape/backdrop cancellation, body-scroll locking, and live `adminActivity` logging.
  - Administrator Overview statistics, membership bars, and recent registration links derived live from `adminMembers`, plus live event/announcement counts inside quick actions.
  - Connected Events and Announcements management (`/admin/events`, `/admin/announcements`) and member-facing views (`/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, `/dashboard/announcements/:announcementId`) backed by shared `MemberProfileContext` state with fictional demo data (`src/data/events.js`, `src/data/announcements.js`).
  - Public Events experience (`/events`, `/events/:eventId`) and the homepage upcoming-events section share the same events state as the member/admin portals through `isEventVisibleToPublic` public helpers: drafts never render publicly, demo records render with explicit Demo Data labelling, and the public spotlight uses `selectPublicFeaturedEvent` (a verified upcoming published GICOSA Hangout first; otherwise the featured-flagged upcoming record, currently the yearly set reunion demonstration record). `/news` redirects to `/events`.
  - Reusable `EventCoverImage` (wrapping `CloudinaryImage` with branded fallback and verified existing demo presets), `ContentBadges`, `ContentConfirmModal`, `AdminEventForm`, and `AdminAnnouncementForm`.
  - Milestone 14 Communications Centre (`/admin/communications`) with 5 live stat cards, composer (`AdminCommunicationForm`), preview/send-confirmation modal (`CommunicationPreviewModal`), inline details panel, search + status/category filters, `DRAFT`/`SCHEDULED`/`SENT`/`FAILED` lifecycle rules, and simulated-only delivery (`IN_APP` creates notifications; `EMAIL`/`WHATSAPP`/`SMS` simulate counts only).
  - Member Notification Centre (`/dashboard/notifications`) and Notification Preferences (`/dashboard/settings/notifications`) sharing `memberNotifications` and `notificationPreferences` inside `MemberProfileContext`, with single-source preference summary on `AccountSettingsPage`, live unread badge in `DashboardLayout`, and audience/status/sector filtering via `isNotificationVisibleToMember` + `getViewerSectors`.
  - Reports & Insights (`/admin/reports`) derived live from `adminMembers`, `events`, `announcements`, and `communications` with CSS-only distribution bars, global date-range and per-section filters, and privacy-safe RFC 4180 CSV export (`src/utils/reportHelpers.js`) logged to `adminActivity`.
  - Admin Settings (`/admin/settings`) with ARIA tabs (General, Platform, Membership, Activity), allowlisted validated edits (`src/utils/adminSettingsHelpers.js`), placeholder-only contact defaults, informational policy flags, confirmed reset-to-defaults, live `adminActivity` history, and live `compactTables` density on Communications desktop tables — editable/resettable by both `ADMIN` and `SUPER_ADMIN`.
- **Implemented, Not Yet Visually Exercised on Live Page Designs:**
  - `.section-space*`, `.type-display`, `.type-page-title`, `.type-card-title`, `.type-body-lg`, `.eyebrow-label`, `.btn*`, `.glass-dark`, `.text-shadow-sm`.
- **Not Yet Implemented:**
  - Backend authentication, verified association-specific history/statistics/leadership/event/news/business/donation/contact content, automated tests, and linter/formatter.

## Known Issues & Limitations

- Target association name, branding, copy, photography, bank details, and contact details are still pending from the user.
- `package.json` uses `"gicosa2013-frontend"` while `index.html` and `src/data/siteConfig.js` use the supplied identity `"GICOSA"` and `"Set 2013"`.
- Official member, executive, news, gallery, project, business, contact, and donation content/media are still unavailable; all such UI remains explicitly empty or pending.
- The reference `/members` page showed horizontal overflow at the inspected desktop and tablet widths; the GICOSA implementation has no horizontal overflow at the required viewports.
- Reference site's `/privacy` link returns HTTP `404`; `/events` redirects to `/gallery`; `/join` exists on reference footer but is not in `src/data/routes.js`.
- Minor code audit notes: `src/styles/tokens.css` line 4 comment says `(@theme)` while line 10 uses `@theme static`; `"Inter Fallback"` `@font-face` override metrics are not declared; Tailwind v4 scans `.md` files unless `@source not` is added.
- Reference inspection could not run JS `getComputedStyle()` / `document.fonts` inside the browser worker sandbox (values were read directly from the reference CSS bundle and DOM bounding boxes).
- No ESLint, Prettier, or automated test runner is installed. Milestone 14 verification scripts were standalone Node and Chrome CDP scripts run from outside the repository and are not committed as an in-repo test suite.
- Public event lists and the homepage events section display the shared demo dataset with explicit Demo Data labelling (ADR-039); the spotlight features the yearly set reunion demonstration record until a verified upcoming GICOSA Hangout with complete details is published. GICOSA Hangout details are still pending from the user and nothing was invented.
- Milestone 14 limitations: communications, notifications, preferences, and settings live in memory only (reset on full reload); all email/SMS/WhatsApp delivery and scheduling execution are simulated (scheduled messages never auto-send); notification preference flags do not filter or suppress Notification Centre items; `registrationOpen`, default notify flags, `profileCompletionReminders`, and `defaultDirectoryVisibility` are informational policy flags only; `getViewerSectors` bridges employment-type vs industry-sector fields via `fullName` roster matching; client-side RBAC is not security; both `ADMIN` and `SUPER_ADMIN` can edit/reset Admin Settings (by M14 policy decision, ADR-031).
- Remaining observations: M11 `ADMIN_DEMO_STATS` (`148` etc.) and `ADMIN_DEMO_NOTIFICATIONS` sample bell items remain static labelled samples alongside live data; `/favicon.ico` returns 404; the single JS chunk exceeds Vite's 500 kB warning threshold; `DemoRoleSwitcher` remains a demo-only control. Milestone 15 fixed the duplicated title suffixes on profile, directory, professional-module, and community-support routes.
- Live Vercel serves an older homepage state; direct requests to the 11 registered non-root routes currently return HTTP 404. The current Vercel project settings and failed build logs require account access and have not been verified. The app is not ready for production release until Vercel targets `frontend/`, applies the SPA rewrite, and a successful production deployment is verified.

## Immediate Next Action

Review and approve Milestone 15 and the prior implemented milestones that remain marked as awaiting review. No push, deployment, or backend/authentication/persistence/provider work was performed; continue only after the user's next approval and scope.

Full chronological history: [docs/MILESTONE_LOG.md](./docs/MILESTONE_LOG.md).
