# Milestone Log

Chronological history of the project. Every milestone record must be backed by actual repository state and Git history — never invent hashes or unrun test results.

---

## Milestone 01 — Project Foundation and Architecture

- **Milestone Number:** 01
- **Title:** Project Foundation and Architecture
- **Approval Status:** **COMPLETE AND APPROVED**
- **Git Commit:** `a6bea31` (full: `a6bea315d02c0616da15ea734fc265e123a100e0`)
- **Commit Date:** `2026-12-28 20:13:43 +0100`
- **Commit Message:** `chore: initialize React application and project architecture`
- **Detailed Record:** [docs/milestones/01-project-foundation.md](./milestones/01-project-foundation.md)

### Objective & Scope
Initialize the React + Vite (JavaScript) application with Tailwind CSS v4, React Router DOM, and Lucide React, establish the complete `src/` directory structure, register 12 temporary placeholder routes, set up Git + `.gitignore`, and document setup/status. No design tokens, navigation shell, or page designs were included.

### Summary of Completed Work
- Initialized React + Vite project (`package.json`, `vite.config.js` with `@vitejs/plugin-react` and `@tailwindcss/vite`, `index.html`).
- Created full `src/` directory structure with `.gitkeep` markers for empty folders.
- Centralized route config (`src/data/routes.js`) and neutral site config (`src/data/siteConfig.js`).
- Implemented reusable `PlaceholderPage.jsx` and wired 12 routes + `*` fallback in `src/App.jsx`.
- Created `.gitignore`, `README.md`, and `PROJECT_STATUS.md`.

### Files Created (21 files)
`.gitignore`, `PROJECT_STATUS.md`, `README.md`, `index.html`, `package-lock.json`, `package.json`, `vite.config.js`, `src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/data/routes.js`, `src/data/siteConfig.js`, `src/pages/PlaceholderPage.jsx`, and `.gitkeep` files in `src/assets/icons/`, `src/assets/images/`, `src/components/common/`, `src/components/layout/`, `src/components/navigation/`, `src/hooks/`, `src/styles/`, `src/utils/`.

### Files Modified
None (initial root commit).

### Dependencies Installed
- Runtime: `react ^19.3.1`, `react-dom ^19.3.1`, `react-router-dom ^7.18.8`, `lucide-react ^1.96.0`
- Dev: `vite ^8.4.6`, `@vitejs/plugin-react ^6.4.0`, `tailwindcss ^4.3.5`, `@tailwindcss/vite ^4.3.5`

### Testing & Build Results
- `npm run build` succeeded (`dist/index.html 0.40 kB`, `dist/assets/index-UqBOviv4.css 9.95 kB`, `dist/assets/index-Bz2kDCZR.js 262.34 kB`, built in `1.69s`).
- Tailwind CSS v4 utility compilation verified in CSS output (`min-h-screen`, `bg-slate-50`, `display:flex`).
- Vite dev server verified HTTP `200` on all 12 routes with `<div id="root">`.
- `lucide-react` `Route` export verified via Node.
- Live browser console check was **not** run during Milestone 01 (later verified in Milestone 02).

### Known Issues at Completion
- No live browser DOM check performed in Milestone 01.
- LF/CRLF Git warnings on Windows (harmless).

---

## Milestone 02 — Design System and Visual Reconnaissance

- **Milestone Number:** 02
- **Title:** Design System and Visual Reconnaissance
- **Approval Status:** **COMPLETE AND APPROVED**
- **Git Commit:** `c669a3d` (full: `c669a3dd8ebd7cec4c1f00e0ead76cf731b0a63f`)
- **Commit Date:** `2026-12-28 20:35:37 +0100`
- **Commit Message:** `feat: establish global design system and visual tokens`
- **Detailed Record:** [docs/milestones/02-design-system.md](./milestones/02-design-system.md)

### Objective & Scope
Inspect `https://msgoba-2-k13.vercel.app/` in a browser across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) viewports plus accessible inner routes, extract the visual design system, implement centralized Tailwind CSS v4 tokens, typography, global base styles, and minimal reusable utilities without building navigation, footer, or page layouts.

### Summary of Completed Work
- Inspected reference site CSS bundle (`/_next/static/chunks/16tm3pw5dsxjz.css`), DOM classes, and bounding boxes across desktop, tablet, mobile, and inner routes.
- Created `src/styles/tokens.css` using `@theme static` so every token emits to `:root` immediately (brand palette, dark surfaces, fonts, type scale, weights, leading, tracking, spacing, containers, radii, shadows, blurs, transitions, breakpoints).
- Added Fontshare `Satoshi` and Google Fonts `Inter` `<link>` tags in `index.html`.
- Updated `src/index.css` with `@layer base` defaults (`::selection`, smooth scroll, body ivory/slate, Satoshi) and `@layer components` utilities (`.site-container`, `.section-space*`, `.type-*`, `.eyebrow-label`, `.btn*`, `.glass-nav`, `.glass-dark`, `.text-shadow-sm`).
- Aligned `PlaceholderPage.jsx` and `src/data/siteConfig.js` to demonstrate the new tokens and updated `PROJECT_STATUS.md`.

### Files Created
- `src/styles/tokens.css`

### Files Modified
- `index.html`
- `src/index.css`
- `src/pages/PlaceholderPage.jsx`
- `src/data/siteConfig.js`
- `PROJECT_STATUS.md`

### Dependencies Installed
None (reused Milestone 01 packages).

### Testing & Build Results
- Static token check confirmed all brand colors, dark surfaces, fonts, shadows, radii, container tokens, spacing tokens, glass utilities, and `::selection` are emitted in compiled CSS.
- Dev server route script confirmed HTTP `200` on all 12 routes with `<div id="root">`.
- Browser verification (`127.0.0.1:4175`) passed at desktop (`1440×900`) and mobile (`390×844`) with `0` console errors, `17/17` same-origin `200 OK` requests, no horizontal overflow, and verified navigation across `/`, `/about`, `/members`, and `/login`.
- Final `npm run build` succeeded (`dist/index.html 1.16 kB`, `dist/assets/index-_owP5A6L.css 17.50 kB`, `dist/assets/index-Bzm7mF2f.js 262.43 kB`, built in `1.40s`).

### Known Issues / Limitations
- Direct `getComputedStyle()` / `document.fonts` JS queries were unavailable in the browser worker sandbox; exact CSS tokens were read from the reference CSS bundle instead.
- External CDN font requests (`api.fontshare.com`, `fonts.googleapis.com`) were not recorded in the local same-origin browser network log, though `<link>` tags are present and Satoshi rendered visually.
- `src/styles/tokens.css` comment line 4 mentions `(@theme)` while line 10 uses `@theme static`.
- `"Inter Fallback"` `@font-face` metrics are not declared in our CSS.
- Tailwind CSS v4 scans Markdown files by default (utility names mentioned in docs slightly increase CSS size unless `@source not` is added later).
- Partially inspected inner routes remain documented in `docs/REFERENCE_ANALYSIS.md`.

---

## Documentation & Knowledge Transfer — Complete

- **Status:** **COMPLETE** (documentation-only; no application source code changes).
- **Git Commit:** `85e52b8` (full: `85e52b8ed855baf1fd7401bb49351e7d4a8c738e`)
- **Commit Date:** `2026-12-28 20:42:47 +0100`
- **Commit Message:** `docs: establish comprehensive project knowledge base`
- **Scope:** Established the comprehensive project knowledge base (`AGENTS.md`, `PROJECT_STATUS.md`, `README.md`, and `docs/` records) so future AI agents can continue without chat history.

---

## Milestone 03 — Navigation and Shared Layout Implementation

- **Milestone Number:** 03
- **Title:** Navigation and Shared Layout Implementation
- **Approval Status:** **COMPLETE**
- **Git Commit:** `99b1ef7` (full: `99b1ef7e963966fac2f4c7512bc6d7cff1670607`)
- **Commit Message:** `feat: implement responsive navigation and shared layouts`
- **Detailed Record:** [docs/milestones/03-navigation-and-shared-layout.md](./milestones/03-navigation-and-shared-layout.md)

### Objective & Scope
Implement the fixed responsive public header, mobile drawer, scroll-triggered glass state, shared 4-column footer, public/auth layout shells, and route integration without changing page content or adding future page functionality.

### Summary of Completed Work
- Added centralized primary and footer navigation data.
- Added `Navbar`, `BrandLink`, `Footer`, `MainLayout`, and `AuthLayout`.
- Integrated public and authentication routes with nested layout routes.
- Preserved all 12 registered routes and wildcard fallback behavior.
- Added Escape dismissal and body-scroll locking for the mobile drawer.

### Testing & Build Results
- `npm run build` succeeded with `dist/index.html 1.16 kB`, `dist/assets/index-CUNPUyr9.css 34.88 kB`, `dist/assets/index-Cgde8tnI.js 270.81 kB`.
- All 12 routes loaded under the local Vite server.
- Browser verification passed at `390×844`, `768×1024`, `1024×768`, `1280×900`, and `1440×900` with no horizontal overflow.
- Mobile open, close, Escape, route-selection close, and scroll-lock behavior passed.
- The official green/yellow brand update uses dark-green header surfaces, a green glass scroll state, yellow active accents, and the emblem asset in `src/assets/images/gicosa.jpg`.
- Desktop 10-link navigation was confirmed at `1280px` and `1440px`.

### Known Limitations
- The reference magazine PDF target is unavailable, so the Milestone 03 header action is a neutral placeholder label.
- No association-specific logo, contact data, social URLs, or real association footer copy is available.
- The mobile interface is intentionally used below `1280px` to prevent crowding of the 10-link desktop navigation.

---

## Milestone 04 — Homepage Implementation

- **Milestone Number:** 04
- **Title:** Homepage Implementation
- **Approval Status:** **COMPLETE**
- **Git Commit:** `67a1c7a` (full: `67a1c7abe4e211c20814a21115bc7d4190de4154`)
- **Commit Message:** `feat: implement responsive GICOSA homepage`
- **Detailed Record:** [docs/milestones/04-homepage-implementation.md](./milestones/04-homepage-implementation.md)

### Objective & Scope
Recreate the reference homepage composition at `/` using the GICOSA green/yellow institutional identity, official emblem, shared layouts, and neutral replaceable content.

### Summary of Completed Work
- Added centralized homepage content in `src/data/home.js`.
- Added the hero, highlights, foundation, legacy, mission/vision, network, archives, and gatherings sections.
- Added `HomePage.jsx` and replaced the `/` placeholder route.
- Preserved registered inner routes and shared navigation/footer behavior.
- Avoided fabricated GICOSA history, statistics, testimonials, leadership names, event details, or official photography.

### Testing & Build Results
- `npm run build` succeeded after the homepage components were implemented.
- Final bundle: `dist/assets/index-BvWYHtBB.js` (`285.33 kB`) and `dist/assets/index-6uE9OE2I.css` (`37.63 kB`).
- All 12 registered routes loaded in the local Vite server.
- Desktop, tablet, and mobile viewport checks confirmed no horizontal overflow.
- Homepage h1 measured `72px` at desktop/tablet and `30px` at mobile.
- The emblem loaded successfully, mobile drawer behavior remained usable, and no browser console errors were captured.

### Known Limitations
- The reference's association-specific photography and official GICOSA copy were unavailable.
- The foundation, leadership, archive, and gathering areas intentionally use replaceable placeholders.
- The reference's upcoming-event and testimonial data must not be copied because it belongs to another association.

---

## Cloudinary Image Infrastructure

- **Infrastructure Task:** Public Cloudinary image delivery setup
- **Status:** **COMPLETE**
- **Git Commit:** `e81d2f8` (full: `e81d2f8c99739635fe5c3ff428cb44c6a6250bdb`)
- **Commit Message:** `feat: integrate Cloudinary image delivery`
- **Detailed Record:** [docs/milestones/cloudinary-image-infrastructure.md](./milestones/cloudinary-image-infrastructure.md)

### Summary
- Added cloud name and URL helper in `src/data/cloudinary.js`.
- Added centralized image categories in `src/data/images.js`.
- Added reusable `CloudinaryImage` and development-only test component.
- Replaced the shared header/footer emblem with the verified Cloudinary secure URL.
- Verified HTTP `200`, natural dimensions `1061 × 1024`, responsive rendering, and no console errors.

### Security
- No API secret or upload credentials are stored.
- Member uploads and unsigned uploads remain unimplemented.

---

## Focused Bugfix — Deleted Local Emblem Imports

- **Status:** **VERIFIED**
- **Fix Commit:** `aeb7febfa5b1d4823fcc200196b8fc555a8c6217`
- **Report:** [docs/bugfixes/emblem-deletion-react-crash.md](./bugfixes/emblem-deletion-react-crash.md)

### Root Cause and Changes
- `src/assets/images/gicosa.jpg` was deleted from the working tree, but `HeroSection.jsx` and `FoundationSection.jsx` still imported that path. Vite failed production build with two `UNRESOLVED_IMPORT` errors before React could mount.
- Replaced both local imports with the existing `IMAGES.branding.emblem` configuration and `CloudinaryImage`.
- Added a reusable `fallback` prop to `CloudinaryImage`; the shared header/footer and homepage emblem placements render clear accessible fallback content if delivery fails.
- Updated image metadata with the verified source dimensions (`1061 × 1024`) and descriptive alt text.

### Verification
- `npm run build`: **PASSED**.
- Vite development server started at `http://127.0.0.1:5174/`; all 12 registered routes and the not-found route rendered in-browser.
- Cloudinary returned HTTP `200` (`image/jpeg`); all 4 emblem instances loaded at desktop (`1440 × 900`), tablet (`768 × 1024`), and mobile (`390 × 844`), preserving natural dimensions and aspect ratio.
- No horizontal overflow or browser console errors/failed requests occurred in normal browser verification.
- Simulated an image request failure by blocking the Cloudinary emblem URL; header, footer, hero, and foundation fallbacks displayed as expected. The resulting network errors were intentional in this failure-path test.

### Working-Tree Note
- The local emblem deletion was present before implementation and remains a user-owned unstaged change; it was not restored or included in the fix commit.

---

## Milestone 05 — Public Inner Pages

- **Milestone Number:** 05
- **Title:** Public Inner Pages
- **Approval Status:** **COMPLETE**
- **Git Commit:** `1f5b8cb` (full: `1f5b8cb73cba679d1b33b13bb6e2a0c90634fd0a`).
- **Detailed Record:** [docs/milestones/05-public-inner-pages.md](./milestones/05-public-inner-pages.md)

### Objective & Scope
Implement dedicated responsive pages for `/about`, `/members`, `/executives`, `/gallery`, `/news`, `/impact`, `/businesses`, `/donate`, and `/contact`, preserving the homepage, authentication placeholders, shared layouts, and all registered routes.

### Summary of Completed Work
- Added nine page components, reusable inner-page primitives, centralized replaceable copy, and shared document-title handling.
- Mapped the nine public inner routes to their pages while preserving `/`, `/login`, `/register`, and the unmatched-route fallback.
- Reused the centralized Cloudinary emblem on About; did not invent additional media IDs or URLs.
- Used explicit pending/empty states for unavailable member, executive, gallery, news, impact, business, donation, and contact information. Search and gallery category controls remain disabled where there is no approved data.
- Updated the shared footer's stale temporary-placeholder description without redesigning the shared shell.
- Updated the reference analysis to record all nine inspected routes and the measured reference `/members` overflow observation. Reference association identity/content was not copied.

### Testing & Build Results
- `npm run build`: **PASSED** (`dist/index.html` 1.15 kB, CSS 40.14 kB, JS 308.89 kB; Vite 8.4.6, built in 510 ms).
- Browser verification: all 12 registered routes loaded at `1440×900`, `768×1024`, and `390×844`; every route rendered one `h1` and the expected GICOSA document title.
- No horizontal overflow, broken `<img>` elements, invalid internal route links, browser console errors, or failed browser requests were observed in the route/viewport run.
- Mobile navigation opened and closed at `390×844`; the unmatched-route fallback also rendered as expected.
- About's emblem and shared header/footer emblems loaded from the verified Cloudinary URL. Natural size was `1061×1024`; images used `object-fit: contain` and retained their aspect ratio.

### Limitations and Next Steps
- Approved association records, profiles, photos, articles, project metrics, business listings, bank instructions, and contact channels are still needed to replace pending states.
- Authentication implementation, backend services, upload workflows, and deployment configuration remain outside this milestone.
- Subsequent authentication page implementation was separately scoped as Milestone 06.

---

## Milestone 06 — Authentication Pages

- **Milestone Number:** 06
- **Title:** Authentication Pages
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `dc4d75e` (full: `dc4d75ee5bb4c6eb236c3e09c0f248144cc0fcdc`).
- **Detailed Record:** [docs/milestones/06-authentication-pages.md](./milestones/06-authentication-pages.md)

### Objective & Scope
Implement polished, accessible Login (`/login`) and Registration (`/register`) pages using GICOSA's existing design system and `AuthLayout`. The scope is frontend-only validation; backend authentication and account creation are expressly excluded.

### Summary of Completed Work
- Replaced the two existing auth-route placeholders with dedicated `LoginPage` and `RegisterPage` components without adding routes or changing the public layouts.
- Added shared `AuthPageCard` and `AuthField` components. `BrandLink` now supports the existing inverse-on-light-background use case for the auth cards.
- Login validates required email/password and email format, offers a password visibility control, and identifies password recovery as unavailable.
- Registration validates required first/last names, email format, a minimum eight-character password, and matching confirmation; password fields can be revealed independently.
- Inline error/help associations, `aria-invalid`, accessible status/alert announcements, visible focus styling, and first-invalid-field focus support keyboard and assistive technology use.
- Valid submissions display truthful inactive-service notices. Neither form sends or stores credentials or claims authentication/account creation.
- Reused GICOSA tokens and the centralized Cloudinary emblem; added no dependencies.
- Inspected the available reference `/login` and `/register` pages and used only general layout patterns, not another association's identity or private information.

### Testing & Build Results
- `npm run build`: **PASSED** — Vite 8.4.6; `dist/index.html` 1.15 kB, CSS 42.51 kB, JS 317.75 kB; built in 1.25 s.
- Browser route checks passed for `/`, all nine public inner pages, `/login`, `/register`, and the unknown-route fallback.
- Both auth routes were checked at `1440×900`, `768×1024`, and `390×844`. No horizontal overflow was measured; the Cloudinary emblem loaded in each viewport. Card widths were 448 px (login) and 672 px (registration) at desktop/tablet, and approximately 343 px at the mobile viewport.
- Interaction checks passed for required/email validation, first-invalid focus, both route links, login password visibility, registration minimum-length and password-match errors, and truthful inactive-service statuses.
- Verified submission did not change local/session storage and produced no fetch/XHR or non-GET form requests.
- Browser recorded zero console errors, page errors, or failed requests during route, viewport, and form checks.
- A second development-server launch was declined by Vite because an existing server already held the project lock at `127.0.0.1:5184`; that responsive server was reused for browser verification.

### Backend Dependencies and Known Limitations
- Authentication, account creation, credential transport/storage, sessions, email verification, password recovery, and any membership eligibility checks are not implemented.
- An approved backend, secure credential/session design, and any applicable privacy/terms policy are prerequisites to enabling real authentication or requesting additional personal data.
- No automated test runner, linter, or formatter is configured; the milestone was verified with the production build and browser-driven checks.

### Next Milestone
- **Next milestone:** None authorized.
- **Approval status:** Await user review. Do not start backend authentication or another milestone without separate explicit approval.

---

## Milestone 07 — Registration Enhancement and Member Onboarding

- **Milestone Number:** 07
- **Title:** Registration Enhancement and Member Onboarding
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `3b3ea22` (full: `3b3ea22600dc216adba33c4eb5cfead012166c9b`)
- **Detailed Record:** [docs/milestones/07-registration-enhancement-member-onboarding.md](./milestones/07-registration-enhancement-member-onboarding.md)

### Objective & Scope
Enhance `/register` for full name, optional nickname, WhatsApp, email, city/town, state/country, password, confirmation, and required consent while adding a frontend-only personalized welcome and profile-completion preview.

### Summary of Completed Work
- Replaced the earlier first-name/last-name registration fields with the required full-name, location, WhatsApp, email, password, confirmation, and consent structure.
- Added international phone, email, required-field, password-length, password-match, and consent validation with inline errors and first-invalid-field focus.
- Added independent password visibility controls and a cleared-password post-success state.
- Added the personalized welcome message, simulated-registration notice, platform benefits, onboarding progress preview, seven profile sections, Continue, and Skip behavior.
- Kept directory visibility separate from registration consent and did not add Milestone 08 profile management or routes.

### Testing & Build Results
- `npm run build`: **PASSED** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `43.20 kB`, JS `326.47 kB`, built in `524 ms`.
- Browser interaction checks passed for empty submission, invalid phone/email/password/mismatch/consent, valid registration without nickname, valid registration with nickname, welcome personalization, onboarding preview, Continue, Skip, and return behavior.
- Desktop `1440×900`, tablet `768×1024`, and mobile `390×844` checks showed no horizontal overflow.
- All 12 registered routes rendered with no broken images or horizontal overflow during the route regression pass.
- Browser storage checks showed no localStorage entries, no sessionStorage entries, and no cookies. Password fields were cleared after successful submission.

### Known Limitations
- No real account, authentication, backend, database, API, credential transport, or persistent member data was introduced.
- Detailed profile collection and directory management remain Milestone 08 scope.
- No Terms or Privacy route was invented.
- No automated test runner, linter, or formatter is configured.

### Next Milestone
- Milestone 08 — detailed member profile completion and member dashboard shell.
- Do not begin Milestone 08 until Milestone 07 is reviewed and explicitly approved.

---

## Milestone 08 — Member Dashboard and Profile Management

- **Milestone Number:** 08
- **Title:** Member Dashboard and Profile Management
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `3a50812` (full: `3a50812d4902d96525f6ca02fb67c15103257e89`)
- **Detailed Record:** [docs/milestones/08-member-dashboard-profile-management.md](./milestones/08-member-dashboard-profile-management.md)

### Objective & Scope
Create a responsive frontend-only member dashboard and profile-management experience while preserving public and authentication routes.

### Summary of Completed Work
- Added dedicated dashboard, profile and account-settings routes with a responsive dashboard layout.
- Added a personalized welcome, completion overview, quick-access cards and demo membership summary.
- Added personal, location, career/occupation and education profile editors.
- Added reusable profile-section and overall completion calculations.
- Added local profile-photo preview, replacement, removal and validation.
- Added private/basic/extended directory visibility choices and demo account settings.
- Linked successful login and registration onboarding to the demo dashboard without implementing authentication.

### Testing & Build Results
- `npm run build`: **PASSED** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `49.05 kB`, JS `364.00 kB`, built in `587 ms`.
- Browser interaction checks passed for location save/cancel, completion update, career business-description reveal, photo preview/removal/type rejection, password validation, privacy selection and login demo navigation.
- Desktop `1440×900`, tablet `768×1024` and mobile `390×844` checks showed no horizontal overflow.
- Dashboard/profile/settings and public/auth routes showed no broken images or horizontal overflow in the route pass.

### Known Limitations
- Profile and preference state reset on full reload.
- Passwords are never changed or persisted.
- Profile photos are local previews only.
- Real authentication, account security, profile persistence and directory enforcement remain deferred.

### Next Milestone
- Member directory and skills/services discovery require explicit approval after Milestone 08 review.

---

## Milestone 09 — Skills, Services and Community Support

- **Milestone Number:** 09
- **Title:** Skills, Services and Community Support
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `763b788` (full: `763b788d8c2f214d0333d207bd5089fcc4705cb0`)
- **Detailed Record:** [docs/milestones/09-skills-services-community-support.md](./milestones/09-skills-services-community-support.md)

### Objective & Scope
Add frontend-only skill/service/business management, support requests, mentorship preferences and community-support contributions to the existing member dashboard.

### Summary of Completed Work
- Added dedicated dashboard routes for skills, services, businesses, opportunities, mentorship and community support.
- Added dummy-data add/edit/delete interactions with validation and empty states.
- Added mentorship offered/needed preferences and active/inactive support requests.
- Added dashboard summary cards and integrated navigation.
- Preserved privacy explanations and deferred real directory/backend behavior.

### Testing & Build Results
- `npm run build`: **PASSED** — Vite 8.4.6, `dist/index.html 1.15 kB`, CSS `49.42 kB`, JS `393.00 kB`, built in `554 ms`.
- Browser checks passed for skill required validation/add/edit/delete, service/business/support/mentorship/community add flows and dashboard summary rendering.
- Desktop `1440×900`, tablet `768×1024` and mobile `390×844` route checks showed no horizontal overflow.

### Known Limitations
- Module state resets on full reload.
- No backend, directory enforcement, mentor matching or real support listings.
- No automated test runner, linter or formatter is configured.

### Next Milestone
- Member directory and discovery belong to Milestone 10 after explicit review and approval.

---

## Milestone 10 — Member Directory and Discovery

- **Milestone Number:** 10
- **Title:** Member Directory and Discovery
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `230b1d3` (full: `230b1d3083a46baef3fdf1cb5d4a418afe031f9f`)
- **Detailed Record:** [docs/milestones/10-member-directory-and-discovery.md](./milestones/10-member-directory-and-discovery.md)

### Objective & Scope
Create a frontend-only member directory in the member dashboard using clearly identified fictional records, privacy-aware search and filtering, grid/list display, pagination, and profile previews.

### Summary of Completed Work
- Added 18 fictional sample profiles with varied locations, occupations, skills, services, businesses, and Private/Basic/Extended visibility.
- Added a reusable allowlisted privacy projection that removes private/invalid records before all UI operations and omits contact and account details.
- Integrated the existing shared profile visibility setting so the current demo profile can be hidden or its professional details shown immediately.
- Added case-insensitive search; six composable filters; filter-derived option lists; grid/list modes; six-at-a-time load more; and fictional featured/recent samples.
- Added an accessible responsive profile-preview dialog with Escape dismissal, focus cycling/return and body scroll handling; guessed IDs show a generic unavailable/private state without looking up record data. Profiles with no approved professional information receive a neutral empty-state message.
- Added dashboard navigation and quick access while preserving public routes and dashboard sections.

### Testing & Build Results
- `npm run build`: **PASSED** — Vite 8.4.6; HTML `1.15 kB`, CSS `52.41 kB`, JS `430.79 kB`; built in `1.55 s`.
- Standalone Node assertions passed for private exclusion, Basic and Extended allowlisting, education opt-in and contact/birth-field exclusion.
- Browser checks passed for search by name/nickname/occupation/skill/business, all six filters and combinations, empty results, clear actions, grid/list, pagination, Basic/Extended previews, missing-professional-information message, private-member exclusion and generic guessed-ID fallback.
- Existing privacy settings correctly removed/restored the current demo profile and controlled Extended profile details.
- Directory checked at `1440×900`, `768×1024` and `390×844` with no horizontal overflow; route checks covered dashboard, settings, skills, login, home and public `/members`.
- No broken images, console errors, page errors or failed browser requests were observed.

### Known Limitations
- All sample records are fictional and not actual GICOSA members or statistics.
- Directory state uses static data and existing in-memory React context; state resets on reload.
- Client-side privacy projection is not real security; the backend must enforce visibility before transmitting data.
- No backend, database, API, authentication, persistent directory, contact sharing or member messaging was introduced.
- Public `/members` remains a placeholder pending approved real membership records; the demo directory is dashboard-only.

### Next Milestone
Do not begin Milestone 11 until the user reviews and explicitly approves Milestone 10.

---

## Milestone 11 — Admin Dashboard and Role Architecture

- **Milestone Number:** 11
- **Title:** Admin Dashboard and Role Architecture
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `7faf7af` (full: `7faf7afd423ed1a5df59d0870896d5518cb4caa1`)
- **Detailed Record:** [docs/milestones/11-admin-dashboard-and-role-architecture.md](./milestones/11-admin-dashboard-and-role-architecture.md)

### Objective & Scope
Implement the permanent three-role frontend architecture (`MEMBER`, `ADMIN`, `SUPER_ADMIN`), reusable role-aware route guards, shared member-dashboard integration for every role, a separate responsive administrator portal (`/admin`), Administrator Overview, future module placeholders, and `SUPER_ADMIN`-only Super Admin Management.

### Summary of Completed Work
- Added `src/data/roles.js` and `src/utils/roleAccess.js` with fail-closed role checking and promotion/revocation policy helpers.
- Extended `MemberProfileContext` with `currentRole` (default `MEMBER`), `setDemoRole`, `adminUsers`, `adminActivity`, `promoteMemberToAdmin`, and `revokeAdminRole`.
- Added reusable `RoleGuard.jsx`, `DemoRoleSwitcher.jsx` (clearly labelled testing-only control), and `AccessDeniedPage.jsx`.
- Updated `DashboardLayout.jsx` so every role keeps access to `/dashboard` using the same profile identity; `ADMIN` and `SUPER_ADMIN` receive an additional **Administration → Admin Dashboard** entry in desktop and mobile navigation, while `MEMBER` does not.
- Built `AdminLayout.jsx` with a dark-green responsive sidebar, mobile drawer, header notification preview popover, shared administrator profile area, and prominent **Back to Member Dashboard** links.
- Built `AdminOverviewPage.jsx` with clearly labelled fictional sample data, 5 stat cards, dependency-free membership overview bars, recent registrations, live activity feed, quick actions, and notifications preview.
- Built `SuperAdminManagementPage.jsx` (`SUPER_ADMIN` only) with search/filter, protected `SUPER_ADMIN` account, accessible promotion/revocation confirmation modal, temporary-demo notice, and live feedback.
- Built `AdminSectionPlaceholderPage.jsx` for future `/admin/members`, `/admin/events`, `/admin/announcements`, `/admin/communications`, `/admin/reports`, and `/admin/settings` modules.
- Recorded permanent role and initial `SUPER_ADMIN` seeding architectural decisions in `docs/DECISIONS.md` (`ADR-022`, `ADR-023`).

### Testing & Build Results
- Role-access Node assertions: **PASSED (`ALL_ROLE_ACCESS_ASSERTIONS_PASSED`)**.
- `npm run build` (final after mobile header fix): **PASSED** — Vite `8.4.6`, `dist/index.html 1.15 kB`, CSS `63.76 kB`, JS `496.50 kB`, built in `793ms`.
- Browser verification (`http://localhost:5173/`): **PASSED** for `MEMBER`, `ADMIN`, and `SUPER_ADMIN` access flows, notification popover Escape dismissal, temporary promote/revoke modal workflows + live activity updates, desktop/tablet/mobile (`1440×900`, `768×1024`, `390×844`) layout and overflow checks (including re-check after compact mobile `DemoRoleSwitcher` polish), and direct-load regression checks on `/`, `/members`, `/login`, `/register`, and `/dashboard/directory`. Zero console errors, page errors, broken images, or failed requests.

### Known Limitations
- All roles, user records, statistics, notifications, and activity entries are frontend-only mock state and reset on reload.
- Client-side role checks are demonstrations only; real RBAC must be enforced server-side.
- `DemoRoleSwitcher` is a testing control only and must be removed/replaced before production.
- No automated test runner, ESLint, or Prettier is configured.

### Next Milestone
Do not begin Milestone 12 until the user reviews and explicitly approves Milestone 11.

## Milestone 12 — Admin Members Management & Profile Review

- **Milestone Number:** 12
- **Title:** Admin Members Management & Profile Review
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `400d45b` (full: `400d45b5bbdb1d45fadf42683c3ff56720fff083`)
- **Detailed Record:** [docs/milestones/12-admin-members-management-and-profile-review.md](./milestones/12-admin-members-management-and-profile-review.md)

### Objective & Scope
Replace the `/admin/members` placeholder with a frontend-only admin member management experience backed by one unified fictional dataset: search and combined filters, profile completion review, allowlisted temporary profile editing with validation, suspension/reactivation confirmation modals, and live synchronization with the Administrator Overview. Preserve all existing routes and completed milestones.

### Summary of Completed Work
- Added 12 strictly fictional unified demo records, account status constants, and an editable-field allowlist in `src/data/adminMembers.js`, plus pure helpers in `src/utils/adminMemberHelpers.js` reusing the shared `calculateProfileCompletion` utility.
- Extended `MemberProfileContext` with `adminMembers`, role-guarded `updateAdminMember` and `setAdminMemberStatus` (blocking suspension of the primary `SUPER_ADMIN`), and live `adminActivity` logging.
- Built `/admin/members` with live stats, search, composable status/completion/location/sector filters, `?view=incomplete` deep link, responsive table/cards, empty states, and protected `SUPER_ADMIN` row.
- Built `/admin/members/:memberId` with completion review, section-by-section missing-field breakdown, full admin-only detail sections A–G, read-only role note, and unknown-ID fallback.
- Added `AdminMemberEditForm` (allowlisted fields, required/format validation, inline errors, first-invalid focus) and reusable `MemberStatusConfirmModal` (Escape/backdrop cancel, focus/scroll handling).
- Synchronized Administrator Overview stats, membership bars, recent registrations (linked to detail pages), and activity feed with `adminMembers`; marked the two member-management quick actions `Available` and updated notification copy.
- Removed `future: true` from the Members admin nav item and added the dynamic `Member Profile Review` page title for detail routes.

### Testing & Build Results
- Standalone Node assertions: **PASSED (`ALL_NODE_ASSERTIONS_PASSED`)** for dataset uniqueness, exact baseline stats, search/filters, validation, completion parity, editable-field allowlist, and role guards.
- `npm run build`: **PASSED** — Vite `8.4.6`, `dist/index.html 1.15 kB`, CSS `65.07 kB`, JS `559.72 kB`, built in `411ms`.
- Chrome CDP browser verification (`http://localhost:5173/`): **PASSED** across direct-load regression, Milestone 11 role restrictions, Overview live sync, quick-action deep link, search/combined filters, edit validation/save, suspend/reactivate modals, protected `SUPER_ADMIN`, unknown-ID fallback, and `1440×900` / `768×1024` / `390×844` responsive checks (no horizontal overflow, broken images, console errors, page errors, or failed requests beyond the pre-existing `/favicon.ico` 404).
- Confirmed and fixed one issue: `/admin/members?view=incomplete` left the incomplete filter stuck when navigating back to `/admin/members`; `AdminMembersPage.jsx` now tracks the previous `view` parameter and resets `completionFilter` to `ALL` when the parameter is removed.

### Known Limitations
- Fictional demo data and role/profile/status edits live in React state only and reset on full reload.
- Client-side role checks and field allowlisting are demonstrations only; backend authorization is required.
- `DemoRoleSwitcher` remains a testing control to remove before production.
- No automated test runner, ESLint, or Prettier is configured.

### Next Milestone
Do not begin Milestone 13 until the user reviews and explicitly approves Milestone 12.

---

## Milestone 13 — Events and Announcements Management

- **Milestone Number:** 13
- **Title:** Events and Announcements Management
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `8efd4a5` (full: `8efd4a516368797ce1db2991ee3973f4837c375a`)
- **Detailed Record:** [docs/milestones/13-events-and-announcements-management.md](./milestones/13-events-and-announcements-management.md)

### Objective & Scope
Implement a connected, frontend-only Events and Announcements system across the Administrator Portal (`/admin/events`, `/admin/announcements`) and Member Portal (`/dashboard/events*`, `/dashboard/announcements*`) using shared `MemberProfileContext` state with zero duplicate datasets. Preserve Milestones 01–12.

### Summary of Completed Work
- Added fictional demonstration datasets `src/data/events.js` (7 records) and `src/data/announcements.js` (6 records) plus pure helpers `src/utils/eventHelpers.js` and `src/utils/announcementHelpers.js`.
- Extended `MemberProfileContext` with role-guarded, allowlisted, activity-logging mutations for events (`createEvent`, `updateEvent`, `setEventStatus`, draft-only `deleteEvent`) and announcements (`createAnnouncement`, `updateAnnouncement`, `setAnnouncementStatus`).
- Built reusable `EventCoverImage` (wrapping `CloudinaryImage` with existing verified demo presets and branded fallback), `ContentBadges`, `ContentConfirmModal`, `AdminEventForm`, and `AdminAnnouncementForm`.
- Replaced `/admin/events` and `/admin/announcements` placeholders with full CRUD, statistics, search/filters, validation, cover image selection/preview, and confirmation modals.
- Built `/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, and `/dashboard/announcements/:announcementId` with strict visibility rules (`DRAFT` events and `DRAFT`/`ARCHIVED` announcements never exposed to members), upcoming/past distinction, featured events, priority distinction, and no booking/registration UI.
- Integrated Admin/Member navigation and updated Administrator Overview quick actions with live counts.

### Testing & Build Results
- Standalone Node assertions: **PASSED (`ALL_MILESTONE_13_NODE_ASSERTIONS_PASSED`)**.
- `npm --prefix frontend run build`: **PASSED** — Vite `8.4.6`, `dist/index.html 1.15 kB`, CSS `70.46 kB`, JS `674.69 kB`, built in `3.04s`.
- Headless Chrome CDP browser verification: **PASSED (`ALL_BROWSER_VERIFICATION_CHECKS_PASSED`)** at `1440×900`, `768×1024`, and `390×844` — zero horizontal overflow, zero broken images, zero console errors, zero page errors, zero failed requests (excluding pre-existing `/favicon.ico` 404).

### Known Limitations
- All content, edits, status transitions, and activity logs live in React state and reset on reload.
- Event booking/registration, image uploads, and real notification delivery are out of scope.
- Client-side role checks and visibility filtering are demonstrations only.

### Next Milestone
Do not begin Milestone 14 until the user reviews and explicitly approves Milestone 13.

---

## Milestone 14 — Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings

- **Milestone Number:** 14
- **Title:** Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `8acdb68` (full: `8acdb689c0e4a37abed25d04b5e8fb3370c62106`)
- **Recovery Note:** Started by Google Antigravity, which stopped mid-milestone; recovered in place by another agent. All 13 Antigravity-created M14 source modules and 9 modified tracked files were preserved and completed — no reset, clean, stash, restore, push, or deploy was performed.
- **Detailed Record:** [docs/milestones/14-communications-reports-insights-admin-settings.md](./milestones/14-communications-reports-insights-admin-settings.md)

### Objective & Scope
Deliver frontend-only Communications Centre, member Notification Centre, Notification Preferences, Reports & Insights (with RFC 4180 CSV export), and Admin Settings using a single shared `MemberProfileContext` state source. Preserve three-role RBAC (`MEMBER`, `ADMIN`, `SUPER_ADMIN`), privacy rules, and Milestones 01–13 without backend, database, real APIs, chart libraries, test runners, or new npm packages.

### Summary of Completed Work
- Preserved and completed Antigravity's 13 new source files: `src/data/communications.js` (6 seed communications: 2 `DRAFT`, 1 `SCHEDULED`, 2 `SENT`, 1 `FAILED`; 4 simulated channels, 4 audiences), `src/data/notifications.js` (6 seed notifications; 4×5 default notification preferences), `src/data/adminSettings.js` (`DEFAULT_ADMIN_SETTINGS` 16 fields with placeholder contact values), `src/utils/communicationHelpers.js`, `src/utils/reportHelpers.js`, `src/utils/adminSettingsHelpers.js`, `AdminCommunicationForm.jsx`, `CommunicationPreviewModal.jsx`, `AdminCommunicationsPage.jsx`, `AdminReportsPage.jsx`, `AdminSettingsPage.jsx`, `MemberNotificationsPage.jsx`, and `NotificationPreferencesPage.jsx`.
- Repaired and hardened `MemberProfileContext.jsx`: added role-guarded (`canAccessAdminPortal`), allowlisted (`EDITABLE_COMMUNICATION_FIELDS`, `EDITABLE_ADMIN_SETTINGS_FIELDS`), validated context actions for communications (`createCommunication`, `updateCommunication`, `sendCommunication`, `scheduleCommunication`, `cancelScheduledCommunication`, `deleteCommunication`), notifications (`markNotificationRead`, `markAllNotificationsRead`), preferences (`updateNotificationPreferences`), settings (`updateAdminSettings`, `resetAdminSettings`), and CSV logging (`logReportExport`). Removed legacy competing `notifications`/`setNotifications` slice.
- Enforced simulated-only delivery: only `IN_APP` sends create `memberNotifications` items (`SENT` status); `EMAIL`/`WHATSAPP`/`SMS` record simulated delivery counts only. Centralized `isNotificationVisibleToMember` (status, audience `ADMINISTRATORS`/`BY_SECTOR`/`ALL_MEMBERS`/`ACTIVE_MEMBERS`, fail-closed unknown audiences) applied to lists, filters, unread badges, and mark-read actions, bridged across the two sector schemas by `getViewerSectors`.
- Replaced M11 placeholders at `/admin/communications`, `/admin/reports`, and `/admin/settings` with full pages; added `/dashboard/notifications` and `/dashboard/settings/notifications`. Updated admin/member nav, `DashboardPage` quick-access cards, `AdminOverviewPage` quick-action icons and activity categories, and `routes.js`. Updated `AccountSettingsPage` to a read-only live preference summary and fixed its duplicate document-title suffix. Deleted unused `AdminSectionPlaceholderPage.jsx` and removed `ADMIN_PLACEHOLDER_SECTIONS`.
- Implemented live derived reports (membership status/location/sector/occupation/completion, registration-date month snapshot explicitly not labelled growth, events by status/category, announcements by status/priority, communications by status/channel) with CSS-only bars, date-range and per-section filters, and RFC 4180 CSV export of filtered rows excluding passwords, tokens, emails, phones, and WhatsApp contacts. Settings include general association placeholders, platform preferences (`compactTables` live-drives Communications desktop table density), informational membership/privacy policy flags (never close `/register` or overwrite member preferences), and filterable `adminActivity` history. Both `ADMIN` and `SUPER_ADMIN` may save/reset settings (ADR-031).

### Testing & Build Results
All verification scripts ran from outside the repo in `C:\Users\chind\AppData\Local\Temp\opencode\` (not committed; no test runner added to `package.json`). Node `v26.15.1`, Chrome `159.0.8154.113` over CDP, against existing Vite dev server `http://localhost:5173/` (left running).
- Pure Node assertions: `node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-unit.mjs"` — **exit 0, PASSED** (`All 10 pure-module assertion groups passed.`).
- Functional Chrome CDP suite A: `node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-browser-a.mjs"` — **exit 0, PASSED** (`ALL 13 browser functional assertion groups PASSED.`) across `MEMBER`, `ADMIN`, `SUPER_ADMIN` with SPA state persistence, 8 `/admin/*` URL denials for `MEMBER`, privacy/unread/read filters, 4×5 preferences sync to Account Settings, full Communications lifecycle, 4 CSV downloads parsed with RFC 4180 and verified row counts/no PII, settings tabs/validation/save/`compactTables`/reset/informational flags, and M11–M13 regressions. Zero page errors, `console.error` calls, or non-favicon HTTP ≥400 responses.
- Viewport & mobile Chrome CDP suite B: `node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-browser-b.mjs"` — **exit 0, PASSED** (`ALL 17 viewport & mobile interaction assertion groups PASSED.`) — 9 direct full-page loads and 111 route × viewport combinations (`1440×900`, `768×1024`, `390×844`) plus mobile chip nav, mobile notification details, admin drawer, preview modal bounds at 390/768, CSS report bars, mobile CSV, settings reset modal, and Super Admin page at 390. Zero horizontal overflow, broken images, oversized inputs, console errors, page errors, failed requests, and **0 console/log warnings**.
- Extra M11–M13 regression: `node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-m13-regression.mjs"` — **exit 0, 3/3 PASSED** (seed event/announcement visibility per status for `MEMBER`, `MEMBER` blocked from `/admin/members/gicosa-demo-001`, `ADMIN` member detail has 0 promote/revoke buttons, `SUPER_ADMIN` management loads).
- Production build: `npm --prefix frontend run build` — **exit 0, PASSED** on both runs:
  - With final source (pre-doc): Vite `8.4.6`, `✓ built in 438ms`; `dist/index.html` `1.15 kB` (gzip `0.55 kB`), CSS `71.56 kB` (`index-DISOuR26.css`, gzip `11.76 kB`), JS `787.35 kB` (`index-Byg3GBg2.js`, gzip `185.05 kB`).
  - Re-runs on the committed tree after `.md` doc updates: Vite `8.4.6`, `✓ 2347 modules transformed`, `✓ built in 518ms` / `✓ built in 413ms` (byte-identical outputs); `dist/index.html` `1.15 kB` (gzip `0.55 kB`), `dist/assets/index-6BGROa1E.css` `71.65 kB` (gzip `11.77 kB`), `dist/assets/index-CVyZQCSP.js` `787.35 kB` (gzip `185.05 kB`). (Tiny CSS delta is from Tailwind v4 scanning Markdown utility examples; no `src/` file changed after tests passed.) Only pre-existing >500 kB chunk advisory.

### Known Limitations
- In-memory React state resets on full page reload; client-side RBAC/privacy is a demonstration only, not real security.
- Delivery is simulated only; scheduled messages do not auto-send when time passes; preference flags do not suppress Notification Centre items; policy flags (`registrationOpen`, `defaultDirectoryVisibility`, default notify flags) are informational only.
- `getViewerSectors` bridges employment-type `profile.employmentSector` and industry-sector roster `employmentSector` via `fullName` matching (requires immutable user IDs and normalized schema on a real backend).
- M11 static `ADMIN_DEMO_STATS` and `ADMIN_DEMO_NOTIFICATIONS` sample bell items remain (labelled Sample Data) alongside live datasets; `DemoRoleSwitcher` is demo-only; `/favicon.ico` 404, Vite >500 kB chunk warning, pre-existing duplicate `| GICOSA` titles on several M08–M10 pages (e.g. `/dashboard/directory`), and outdated live Vercel deployment are unchanged.

### Next Milestone
Milestone 14 is implemented and awaiting user review. Do not begin Milestone 15 until the user reviews and explicitly approves Milestone 14.

---

## Milestone 15 Placeholder — Public Events Page and Homepage Integration (Pre-Milestone 15 Improvement)

- **Improvement Number:** Pre-Milestone 15 (Milestones 01–14 unchanged)
- **Title:** Public Events Page and Homepage Integration
- **Approval Status:** **IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `c08f3f3` (full: `c08f3f3d6c6594b2cc975299bc38339a7707c897`) plus demo-data linkage amendment `f30ab5c` (full: `f30ab5c793b53c9fafcac3aa92471b02f5f134b5`), recorded via short follow-up documentation commits.
- **Recovery Note:** Started by prior agents (Antigravity lineage, then Big Pickle/OpenCode) and stopped mid-implementation; recovered in place with all staged work preserved and completed — no reset, clean, restore-discard, stash, push, or deploy.
- **Detailed Record:** [docs/milestones/public-events-page-and-homepage-integration.md](./milestones/public-events-page-and-homepage-integration.md)

### Objective & Scope
Replace the public News & Articles page with a dedicated public Events experience at `/events` (with `/events/:eventId` details), publish eligible existing events — particularly the GICOSA Hangout — without fabricating information, and add an upcoming-events section to the homepage sharing the single events dataset. Preserve Milestones 01–14, member/admin event workflows, and role restrictions. No backend, authentication, persistence, new packages, or Milestone 15 work.

### Summary of Completed Work
- Replaced `/news` with `/events` in route metadata, primary navigation (Events replaces News & Articles), and footer community links; `/news` now client-redirects to `/events`; deleted `NewsPage.jsx` and its copy block; added the public `/events/:eventId` detail route.
- Created `PublicEventsPage.jsx` (hero, data-integrity notice, upcoming and past event sections with count chip and honest empty states, featured Hangout spotlight), `PublicEventDetailPage.jsx` (full metadata, paragraphed description, no-booking notice, safe unavailable state), and reusable `PublicEventCard.jsx`; all reuse `EventCoverImage`, `ContentBadges`, `InnerPageHero`, `SectionHeading`, `EmptyState`, and existing design tokens.
- Added public helpers in `eventHelpers.js` (`isEventVisibleToPublic`, `getPublicUpcomingEvents`, `getPublicPastEvents`, `isGicosaHangoutEvent`, `hasEssentialEventDetails`, `isVerifiedHangoutEvent`, `selectPublicHangoutEvent`) with strict draft/demo/past-time exclusion and Hangout verification gates that fail closed on TBD or incomplete data.
- Repaired the recovered implementation so fictional `isDemo` seed events never render on public surfaces (ADR-037) and `createEvent` authors genuine `event-record-` records (`isDemo: false`) that reach public views when published; admin role guards and allowlists untouched.
- Verified no GICOSA Hangout record exists anywhere in the dataset (missing date, times, venue, description, category, organizer, cover image); nothing was invented — the spotlight shows an explicit pending panel listing required verified information.
- Rebuilt `GatheringsSection.jsx` into the homepage upcoming-events section: View All Events link, verified Hangout feature card, up to three shared upcoming event cards, and empty state; homepage layout/order otherwise unchanged and no duplicate dataset created.

### Testing & Build Results
- Pure Node assertions (temp script outside the repo): **PASSED (`ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`)** — seed integrity, public draft/demo exclusion, admin-authored public flow and ordering, Hangout fail-closed gates, unchanged member/admin helper stats.
- `npm --prefix frontend run build`: **PASSED** — Vite `8.4.6`, built in `958 ms`; `dist/index.html` `1.15 kB`, CSS `72.34 kB`, JS `810.15 kB`; only the pre-existing >500 kB chunk advisory.
- Built-bundle checks confirm public Events copy present and the removed News & Articles label absent. Live dev-server/browser viewport sweeps were not run in this session (server starts blocked by the execution environment) and are recorded as an honest verification gap.

### Known Limitations
- Public upcoming/past lists and the homepage section display the shared demo dataset with explicit Demo Data labelling (ADR-039); the spotlight features the yearly set reunion demonstration record until a verified GICOSA Hangout with complete details is published. GICOSA Hangout details are still pending from the user.
- All event state is in-memory and resets on reload; client-side visibility/role checks are demonstrations only.

### Amendment — Demo-Data Linkage and Featured Reunion Spotlight (ADR-039)

Following user review feedback that everything is intentionally dummy data for now and that member/admin events should also reflect publicly, with a selected event (such as the yearly reunion) featured on the homepage events section:
- `isEventVisibleToPublic` now equals member visibility, so `/events`, `/events/:eventId`, and the homepage section render the shared demo dataset; drafts remain strictly hidden and every fictional record keeps its explicit Demo Data badge, cover-fallback label, and detail-page notice.
- Added `selectPublicFeaturedEvent(events)` (`{ event, kind }`): a verified upcoming published GICOSA Hangout (ADR-037 gates retained) outranks everything; otherwise the featured-flagged upcoming record with complete essential details is spotlighted — today the yearly set reunion demonstration record (`event-demo-001`) — otherwise the earliest upcoming event; null only when no publicly visible upcoming event exists.
- The `/events` featured section and the homepage feature card both consume this selection and render the selected event's own title with Featured Event / GICOSA Hangout plus Demo Data badges; the details-pending panel now appears only when no public upcoming event exists at all.
- Verification re-run: pure Node assertions passed (`ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`) covering demo record ordering on public upcoming/past lists, reunion spotlight selection, Hangout precedence over the featured record, draft exclusion, fail-closed Hangout gates, and unchanged member/admin helper statistics; production build passed (Vite `8.4.6`, `715 ms`, `dist/index.html` `1.15 kB`, CSS `72.34 kB`, JS `811.07 kB`; only the pre-existing chunk advisory).

### Next Milestone
This pre-Milestone 15 improvement is complete and awaiting user review. Milestone 15 frontend integration and final QA is now complete; see the entry below.

---

## Dashboard Navigation and Direct Login Improvement

- **Improvement:** Dashboard navigation and authentication flow
- **Approval Status:** **IMPLEMENTED AND BROWSER-VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `0fa7522` (full: `0fa7522599f272169e3404b4d209519420db2a23`)
- **Detailed Record:** [docs/milestones/dashboard-navigation-direct-login.md](./milestones/dashboard-navigation-direct-login.md)

### Summary

The desktop dashboard sidebar is fixed, mobile/tablet navigation is sticky below the header, and profile routes use the existing responsive profile-section menu. Primary navigation is ordered Overview, Member Directory, My Skills, My Business, Services Offered, Events. Remaining member tools remain in the secondary desktop section and dashboard quick access. Valid demo login now redirects immediately to `/dashboard`.

Browser verification passed at `390×844`, `768×1024`, and `1440×900` for direct login, link order/routes, sticky/fixed positioning, role access, and horizontal overflow.

## Public Header Navigation Update

- **Change:** Members appears immediately after Home; the former Magazine action is replaced with Registration linking to `/register`.
- **Approval Status:** **IMPLEMENTED AND BROWSER-VERIFIED**
- **Git Commit:** `07e4345` (full: `07e4345ee95befaf271c6d3f5099c5ce94b04704`)

Browser verification confirmed desktop and mobile link order, `/register` navigation, and no horizontal overflow at `1440×900` and `390×844`.

## Executive Management and Public Executives Page

- **Improvement:** Shared executive appointment and public leadership system
- **Approval Status:** **IMPLEMENTED AND BROWSER-VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `31bffd3` (full: `31bffd3367b5e90db9cef53015314780e284c00f`)
- **Detailed Record:** [docs/milestones/executive-management.md](./milestones/executive-management.md)

### Summary

Added `/admin/executives` for SUPER_ADMIN appointment and profile management and updated `/executives` to render published shared appointments. Executive positions remain separate from account roles and existing member identities supply names, occupation and photographs. Browser verification confirmed public rendering, shared appointment updates, and zero horizontal overflow at desktop, tablet and mobile viewports.

## Member Profile Image Management

- **Improvement:** Shared member profile photographs
- **Approval Status:** **IMPLEMENTED AND BROWSER-VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `c7cdaaf` (full: `c7cdaaf98b95fff413679fae9bf8ac64352c49c5`)
- **Detailed Record:** [docs/milestones/member-profile-image-management.md](./milestones/member-profile-image-management.md)

### Summary

Added 5 MB JPEG/PNG/WebP validation, local readability checks and preview, demo save/removal confirmation, shared `profileImage` metadata and reusable `ProfileAvatar`. Same-session directory verification confirmed the saved photograph appears in the featured directory card. Production build and viewport overflow checks passed.

## Member Directory Cleanup and Daily Featured Profiles

- **Improvement:** Public and dashboard Member Directory cleanup
- **Approval Status:** **IMPLEMENTED AND BROWSER-VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `3fa9033` (full: `3fa90336a4e611ffd816568643807d0d2438be7d`)
- **Detailed Record:** [docs/milestones/member-directory-featured-cycle.md](./milestones/member-directory-featured-cycle.md)

### Summary

Removed directory statistics cards and Recently Added Profiles from both Member Directory surfaces. Added one shared daily Featured Profiles section to `/members` and `/dashboard/directory`, backed by a privacy-filtered shuffled cycle persisted in `localStorage`. The browser-verified 18-profile simulation featured all profiles once across six selections before repetition; private/suspended eligibility guards and zero-overflow responsive checks passed.

## Pre-Milestone 15 — Registration Form Redesign and Member Profile Integration

- **Improvement Number:** Pre-Milestone 15 registration/profile improvement
- **Title:** Registration Form Redesign and Member Profile Integration
- **Approval Status:** **IMPLEMENTED AND LOCALLY VERIFIED — AWAITING USER REVIEW**
- **Git Commit:** `99eb435` (full: `99eb435630b67551ec9d502b6714b862679269f8`)
- **Detailed Record:** [docs/milestones/registration-form-profile-integration.md](./milestones/registration-form-profile-integration.md)

### Objective & Scope

Redesign `/register` for a focused frontend-only registration experience, collect Sections A-C of the Set 013 bio-data form, integrate values with the shared member profile, remove welcome/onboarding intermediates, and make Sections D-E plus directory/privacy preferences available through profile editing. Preserve role architecture and all prior work.

### Summary of Completed Work

- Replaced the old welcome/onboarding registration flow with a grouped, minimal form.
- Added full name, nickname, WhatsApp, alternative phone, email, birth day/month, marital status, location, hometown/LGA, occupation, workplace, sector, conditional business offering, password, confirmation and terms acceptance.
- Added inline validation, password visibility toggles, phone/email/password checks and terms acceptance enforcement.
- Registration now writes the existing shared profile object and defaults the demo role to `MEMBER`.
- Successful registration navigates directly to `/dashboard/profile`.
- Added profile support and directory/privacy sections, with education fields remaining editable and optional.
- Separated directory inclusion preference from terms/privacy acceptance and keep private contact/birth fields out of directory projections.

### Testing & Build Results

- Valid registration and direct profile redirect were verified in the browser.
- Empty required fields, invalid email, short password and mismatched confirmation produced inline errors.
- Own-business conditional field appeared and submitted profile data was visible.
- Private preference excluded the current member from the directory.
- Desktop/tablet/mobile viewports `1440×900`, `768×1024`, `390×844` had no horizontal overflow.
- `npm --prefix frontend run build` passed; only the existing >500 kB chunk advisory remained.

### Known Limitations

- Frontend-only demo only; no real account, credentials persistence or membership screening.
- Directory privacy remains client-side presentation filtering, not server-side access control.

### Next Milestone

Do not begin Milestone 15. Wait for user approval of this improvement and all prior awaiting-review milestones.

---

## Milestone 15 — Frontend Integration & Final QA

- **Status:** Implemented and browser/build verified; awaiting user review.
- **Implementation commit:** `ce6acd401adc9f6eb368121e2523fd8512dc13de`.
- **Detailed report:** [docs/milestones/15-frontend-integration-final-qa.md](./milestones/15-frontend-integration-final-qa.md).

### Audit and changes

- Confirmed Vite at `http://localhost:5173/` serves the `frontend/` application and registered public, auth, member, and admin routes render the intended components.
- Corrected duplicate document titles. `useDocumentTitle` appends the configured site name; profile, directory, professional-module, and community-support callers had redundantly included `| GICOSA`.
- No navigation, routing, auth, role, privacy, or profile data behavior needed code changes. Completion status is based on the seven currently required registration/profile fields; all 12 seeded admin profiles satisfy them. Optional fields account for partial completion percentages. The older M12 6/6 baseline predates the changed required-field set and was retained as historical documentation rather than treated as current behavior.

### Verification

- Browser route sweep: 29 routes at 1440×900, 768×1024, and 390×844 (87 route/viewport checks); all returned HTTP 200, rendered an `h1`, had no horizontal overflow, and contained no broken images.
- Responsive profile navigation: mobile/tablet toggle and six links, active Location section, successful Career navigation and auto-close; desktop sidebar visible and mobile toggle hidden.
- Dashboard navigation remained sticky below the existing header; the desktop sidebar remained intact.
- Demo login navigated to `/dashboard`; valid registration navigated directly to `/dashboard/profile`.
- `MEMBER`, `ADMIN`, and `SUPER_ADMIN` navigation and role guards were exercised; privileged admin routes remained restricted to the appropriate role.
- Post-fix browser title checks passed for `/dashboard/profile`, `/dashboard/directory`, the unavailable directory profile, skills, services, businesses, opportunities, mentorship, and community support. Each title had exactly one `| GICOSA`; no page errors were captured.
- `npm --prefix frontend run build`: **PASSED** — Vite 8.4.6, 2,355 modules, 845.08 kB JavaScript, 73.12 kB CSS; existing Vite advisory for the >500 kB JavaScript chunk only.

### Limitations and remaining observations

- No automated test runner, ESLint, or Prettier is configured; verification used the live browser and production build.
- The >500 kB JS chunk advisory and `/favicon.ico` 404 remain. Deployment/Vercel configuration was not changed or verified as part of this local-only audit.
- Authentication, persistence, RBAC, and directory privacy remain frontend demonstrations. No backend work, push, or deployment was performed.
- **Next action:** Await user review and approval before starting any further work.

## Future Work (Not Yet Authorized)

Milestone 16 and backend work require separate scoping and explicit approval. Backend authentication, initial `SUPER_ADMIN` backend seed script, persistent member/content/communication storage, real email/WhatsApp/SMS delivery providers, server-side scheduling, server-enforced RBAC/report field projections, approved association content/media/contact details, deployment publishing and Vercel configuration remain outside the completed frontend-only audit.

## Follow-up — Reunion-only Homepage Events Preview

- **Request:** Show only the Sample Annual Set Reunion in the homepage Events & Gatherings section.
- `GatheringsSection.jsx` now renders only published/upcoming `event-demo-001` once. Other upcoming events remain on `/events`, which was not changed.
- The section copy clarifies that the reunion is a fictional demo preview; its empty state explains when the reunion itself is unavailable.
- Homepage, public, member, and mobile admin event cards now use neutral borders and restrained shadows, with stronger shadows on hover; yellow remains in badges and action accents, not card outlines.
- Browser verification at 1440×900, 768×1024, and 390×844 confirmed the homepage contains exactly the reunion event, card borders are neutral with nonzero shadows, and there is no horizontal overflow. `/events` retained all three upcoming events. No page errors were captured.
- Production build passed; only the existing >500 kB JavaScript chunk advisory remains.
