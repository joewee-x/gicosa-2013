# Technical & Architectural Decisions

This document records verified architectural decisions made in the repository. It intentionally avoids inventing unrecorded historical rationale — newly formalized conventions are labeled clearly.

---

### ADR-001: React + Vite (JavaScript ES Modules)
- **Decision:** Build the frontend with React 19, Vite 8, and JavaScript (`.js`/`.jsx`) ES Modules.
- **Reason:** Specified in the Milestone 01 requirements; provides fast local HMR, zero-config ESM bundling, minimal setup overhead, and clean compatibility with Tailwind CSS v4 and React Router DOM without TypeScript boilerplate.
- **Alternatives Considered:** None formally recorded in repository history (Next.js is used by the reference site, but a client-side React + Vite SPA was required for this project).
- **Consequences:** Client-side routing requires SPA fallback rewrites when deployed to static hosts. No compile-time type checking exists unless TypeScript or JSDoc checks are introduced later.

### ADR-002: Tailwind CSS v4 via Official `@tailwindcss/vite` Plugin
- **Decision:** Use Tailwind CSS v4 configured CSS-first via `@tailwindcss/vite` in `vite.config.js` and `@theme static` in `src/styles/tokens.css` (no `tailwind.config.js`).
- **Reason:** Matches the Milestone 01/02 specifications and aligns directly with the reference site (`https://msgoba-2-k13.vercel.app/`), which also uses Tailwind CSS v4 `@theme` custom properties.
- **Alternatives Considered:** Legacy Tailwind v3 config-file setup (rejected because v4 official Vite plugin was explicitly required).
- **Consequences:** `@theme` tree-shakes unused variables unless `@theme static` is used; therefore `@theme static` was chosen in Milestone 02 so all design tokens are emitted to `:root` immediately. Note: Tailwind v4 scans Markdown files by default unless excluded with `@source not`.

### ADR-003: `@theme static` for Token Emission (Milestone 02)
- **Decision:** Declare all design system tokens in `src/styles/tokens.css` using `@theme static { ... }` instead of plain `@theme { ... }`.
- **Reason:** Plain `@theme` omitted unreferenced variables (such as `--color-brand-silver` and `--color-surface-navy`) from the compiled CSS bundle during Milestone 02 verification.
- **Alternatives Considered:** Plain `@theme` (rejected because Milestone 02 required all tokens to be accessible immediately before future components reference them).
- **Consequences:** Slightly larger initial CSS output (~1.4 kB increase before compression), guaranteeing all design tokens exist in `:root` for DevTools inspection and upcoming milestones.

### ADR-004: Fontshare `Satoshi` + Google Fonts `Inter` Fallback
- **Decision:** Load `Satoshi` (`300, 400, 500, 700, 900`) from Fontshare CDN as primary sans/heading font, and `Inter` (`300..800`) from Google Fonts as secondary fallback.
- **Reason:** Direct match to the reference site's `<head>` stylesheet (`api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap`) and declared `Inter` fallback font.
- **Alternatives Considered:** System sans-serif stack only (rejected because visual fidelity is prioritized).
- **Consequences:** Fonts depend on external CDNs unless self-hosted later; `display=swap` ensures text remains visible if CDNs are slow or offline.

### ADR-005: Frontend-Only Scope at Current Stage
- **Decision:** Implement only the React frontend with replaceable client-side configuration/data (`src/data/`) and no backend API, database, or live authentication/payment service.
- **Reason:** Required by project scope while recreating visual structure and frontend behavior before replacing association information or connecting real services.
- **Alternatives Considered:** Full-stack backend integration (out of scope for current milestones).
- **Consequences:** Directories, donation copy, and authentication screens will operate purely with client-side data/state until a backend milestone is approved.

### ADR-006: Milestone-Driven Development with Approval Gates
- **Decision:** Divide implementation into discrete, approved milestones (Foundation → Design System → Navigation & Layout → etc.) and stop for explicit user approval between milestones.
- **Reason:** Explicitly mandated in Milestone 01 and Milestone 02 briefs to prevent scope creep, catch visual or structural regressions early, and keep Git history reviewable.
- **Alternatives Considered:** Building all pages in one pass (rejected due to high risk of drift and harder review).
- **Consequences:** Slower per-turn scope, but clean incremental verification and easy rollback via Git.

### ADR-007: Visual Fidelity Prioritized Over Custom Redesign
- **Decision:** Match the reference website's measured colors, typography, spacing, radii, shadows, and responsive structure rather than inventing custom aesthetics.
- **Reason:** Explicitly mandated in Milestone 02 brief ("Visual fidelity is the highest priority. Do not introduce your own design preferences.").
- **Alternatives Considered:** Customizing layout/colors early (rejected).
- **Consequences:** Neutral placeholder branding is kept cleanly isolated in `src/data/` so only content/identity changes when replacing the original association's details.

### ADR-008: Centralized `APP_ROUTES` With Incremental Page Implementations
- **Decision:** Define the 12 routes once in `src/data/routes.js` and render them through one reusable `src/pages/PlaceholderPage.jsx` component during early milestones.
- **Reason:** Milestone 01 explicitly instructed not to create empty files for every future page without a clear reason and to avoid hardcoded application-wide values.
- **Alternatives Considered:** Creating 12 empty page files upfront (rejected as unnecessary boilerplate).
- **Consequences:** Routes remain defined once in `src/data/routes.js`; implemented pages map to dedicated components, while `/login`, `/register`, and the unmatched-route fallback still use `PlaceholderPage`.

### ADR-009: Verified Local Git Commits After Each Milestone (No Push)
- **Decision:** Initialize Git locally on `master`, commit only after build/verification succeed using Conventional Commits messages, and do not push to GitHub unless requested.
- **Reason:** Required across Milestone 01, Milestone 02, and documentation briefs to maintain clean, recoverable checkpoints.
- **Alternatives Considered:** None.
- **Consequences:** Commits exist only locally until the user configures a remote and requests a push.

### ADR-010: Persistent Markdown Knowledge Base (`AGENTS.md` + `docs/`) *(Newly Established Convention)*
- **Decision:** Maintain `AGENTS.md`, `PROJECT_STATUS.md`, and `docs/` as the authoritative, persistent source of truth for both humans and future AI coding agents, updated before every milestone commit.
- **Reason:** Established by the Documentation and AI Knowledge Transfer task so any new agent can continue development accurately without chat history.
- **Alternatives Considered:** Relying on chat transcripts (rejected because context is lost across sessions).
- **Consequences:** Every future milestone has a mandatory documentation update checklist before final commit.

### ADR-011: Shared Layout Shells and `1280px` Desktop Navigation Breakpoint *(Milestone 03)*
- **Decision:** Use nested React Router layout routes for public and authentication pages, and switch from mobile drawer to desktop navigation at `1280px`.
- **Reason:** The desktop header contains 10 navigation links plus two action elements. A `1024px` breakpoint caused crowding, while `1280px` retained a clean header and matched the established `xl` Tailwind breakpoint.
- **Alternatives Considered:** Desktop navigation at `1024px` (rejected after viewport stress testing), hiding action pills at intermediate widths (rejected because it would reduce visual fidelity), and duplicating route trees (rejected to preserve centralized routing).
- **Consequences:** Tablet and widths below `1280px` use the accessible mobile drawer. Public routes receive `MainLayout`; `/login` and `/register` receive `AuthLayout` without a navbar or footer.

### ADR-012: Official GICOSA Green and Yellow Institutional Palette
- **Decision:** Replace the reference-site blue/red identity with forest green `#036632`, golden yellow `#FBE230`, dark green `#024B25`, and the supplied neutral supporting palette.
- **Reason:** The supplied `src/assets/images/gicosa.jpg` emblem establishes green and yellow as the school's official institutional identity.
- **Alternatives Considered:** Retaining blue/red as legacy brand accents (rejected because they no longer represent the official identity); creating extra palette variations (rejected in favor of a small, accessible token set).
- **Consequences:** Shared navigation, footer, placeholder, authentication, buttons, links, and selection styles use centralized green/yellow tokens. Yellow is reserved for accents and black-text interactions; it is not used as low-contrast white text.

### ADR-013: Homepage Composition With Neutral Replaceable Content
- **Decision:** Implement the reference homepage section order using neutral GICOSA content and the official emblem rather than fabricating association history, statistics, leadership, testimonials, or events.
- **Reason:** Milestone 04 requires visual fidelity, while project context explicitly prohibits inventing association-specific facts or media.
- **Alternatives Considered:** Using random stock photography (rejected as misleading) and displaying reference-original MSGOBA content (rejected as not representing GICOSA).
- **Consequences:** The homepage includes clearly replaceable foundation copy, institutional identity content, archive placeholders, and an event-details placeholder. Approved GICOSA content and photography can be substituted later.

### ADR-014: Public Cloudinary Image Delivery
- **Decision:** Use Cloudinary public delivery URLs for frontend images, with cloud name `ssmu1zpo`, centralized in `src/data/cloudinary.js` and `src/data/images.js`.
- **Reason:** The project is currently frontend-only and requires a reusable image infrastructure before future page and media implementation.
- **Alternatives Considered:** Unsigned uploads or frontend secret credentials (rejected due to security risks); member upload implementation (rejected as out of scope without a backend).
- **Consequences:** Complete Secure URLs remain unchanged, Public IDs generate `f_auto,q_auto,c_limit` URLs, and new assets can be added through the image library. No API secret or upload capability is exposed.

### ADR-015: Centralized Cloudinary Emblem With Load Fallback
- **Decision:** All shared-layout and homepage emblem instances use `IMAGES.branding.emblem` with `CloudinaryImage`; the removed local `src/assets/images/gicosa.jpg` is not an application dependency.
- **Reason:** Removing the local emblem exposed unresolved static imports in the homepage hero and foundation sections, preventing Vite from building the application.
- **Alternatives Considered:** Restore the deleted local asset or duplicate the Cloudinary URL at individual call sites (rejected because the existing public image infrastructure already centralizes the verified asset).
- **Consequences:** The verified Cloudinary Secure URL is the sole emblem source. `CloudinaryImage` accepts a caller-provided fallback that is rendered after a load failure or invalid source; header, footer, and homepage provide visible accessible fallbacks. Image display still depends on network access to Cloudinary.

### ADR-016: Public Inner Pages Use Verified Content or Explicit Empty States
- **Decision:** Implement the nine registered public inner pages with reusable page primitives and centralized copy, while leaving directories, archives, profiles, contact details, and contribution information empty or pending until the project owner supplies verified data.
- **Reason:** Milestone 05 authorizes the public page shells and presentation, but no verified member roster, executive list, media archive, articles, project metrics, business directory, bank instructions, or contact channels were available.
- **Alternatives Considered:** Reusing the reference association's content or fabricating realistic-looking GICOSA records (rejected because they would misrepresent the association); leaving all routes as generic placeholders (rejected because the milestone explicitly authorizes dedicated page designs).
- **Consequences:** Search and gallery category controls remain disabled where there are no records to filter. At Milestone 05 completion, authentication routes and the fallback still used `PlaceholderPage`; Milestone 06 replaces only the two auth screens. Approved data can later replace the centralized empty states without changing route registration.

### ADR-017: Authentication Forms Are Validation-Only Until a Backend Is Approved
- **Decision:** Implement `/login` and `/register` as responsive frontend forms that validate locally and clearly report that authentication/account creation is inactive. Do not send, persist, or otherwise process credentials.
- **Reason:** Milestone 06 authorizes auth page UI and form validation only; no authentication service, API, or approved data-handling policy exists.
- **Alternatives Considered:** Fake success, local storage, or client-side account creation (rejected because they imply security/account behavior that does not exist); adding an auth provider or backend (rejected as explicitly out of scope).
- **Consequences:** Valid submissions stop at a truthful inactive-service message; invalid submissions focus the first field error. Registration requires first name, last name, email, password (minimum 8 characters, matching the reference form's stated minimum), and password confirmation. Phone, remember-me persistence, and terms/privacy acceptance are omitted because they are not needed for this frontend-only scope and no policy/contact information has been supplied. Password recovery is a clearly identified unavailable placeholder.

### ADR-018: Registration Enhancement and Onboarding Preview Stay Frontend-Only
- **Decision:** Enhance `/register` with local React state for registration fields, consent, validation, personalized welcome, and a preview of profile-completion sections. Do not add storage, API requests, account creation, or directory-visibility controls.
- **Reason:** Milestone 07 explicitly requires registration data and consent for the frontend simulation while reserving detailed member profile collection for a later milestone.
- **Alternatives Considered:** Creating localStorage or sessionStorage account records (rejected because credentials and personal data must not be persisted); implementing a profile dashboard now (rejected because Milestone 08 owns detailed profile management).
- **Consequences:** Password fields are cleared after valid simulated submission. The welcome and onboarding preview remain in component state; continue and skip actions are explicit in-page confirmations rather than unavailable-route navigation. Directory visibility remains separate from the registration consent notice.

### ADR-019: Member Dashboard Uses React State and Dedicated Demo Routes
- **Decision:** Implement `/dashboard`, `/dashboard/profile/:section`, and `/dashboard/settings` with a dedicated dashboard layout and React context for non-sensitive demo profile/preferences state.
- **Reason:** Milestone 08 requires an editable frontend dashboard while preserving the existing public and authentication routes and avoiding an auth/state-management dependency that would imply backend behavior.
- **Alternatives Considered:** LocalStorage persistence (rejected for credentials and not required for demo state); a global state-management library (rejected as unnecessary); public-layout integration (rejected because the dashboard needs a persistent compact navigation shell).
- **Consequences:** Profile edits and visibility/notification preferences remain in component/context state and reset on a full page reload. Password values are never persisted. Photo previews use browser `FileReader` data URLs and are not uploaded. The dashboard is not a security boundary.

### ADR-020: Milestone 09 Community Modules Use Shared React Context
- **Decision:** Keep skills, services, businesses, support requests, mentorship preferences and community contributions in `MemberProfileProvider` with reusable add/edit/delete UI patterns.
- **Reason:** Milestone 09 requires connected dashboard summaries and in-page CRUD without a backend or new state-management dependency.
- **Alternatives Considered:** BrowserStorage persistence (rejected because the milestone allows only non-sensitive mock persistence and React state is sufficient); separate global stores (rejected as unnecessary duplication).
- **Consequences:** Module data resets on full reload and is clearly identified as dummy/demo data. Business and professional information remain governed by the privacy preference preview and are not published to a directory.

### ADR-021: Member Directory Uses an Allowlisted Client-Side Projection
- **Decision:** Keep the directory's fictional records in `src/data/memberDirectory.js`, project visible records through `src/utils/memberDirectoryPrivacy.js`, and render only those projected records in search, filters, cards and in-page previews. Compose the current demo profile from the existing React context so its Private/Basic/Extended setting is reflected immediately.
- **Reason:** Milestone 10 requires privacy behavior integrated with the Milestone 08 visibility setting, while explicitly keeping all interactions frontend-only and using dummy records.
- **Alternatives Considered:** Add an ID-based profile-detail route that resolves records (rejected because private records could be guessed by URL); filter only card rendering while searching raw objects (rejected because hidden information could still affect search or filters); introduce backend/API access control (out of scope). A generic `/dashboard/directory/:memberId` unavailable state is used only to show a safe return link and never looks up the requested ID.
- **Consequences:** Private and invalid-visibility records are removed before the UI pipeline; basic/extended data is allowlisted by explicit demo field choices. Contact and account data never enters projected records. This remains presentation behavior and is not real security; future backend responses must enforce visibility before transmission.

### ADR-022: Shared Member Dashboard and Separate Administrator Portal Role Architecture
- **Decision:** "Every GICOSA administrator remains a member and retains access to the normal member dashboard. ADMIN and SUPER_ADMIN users receive an additional Admin Dashboard navigation entry that opens a separate administrator portal. The same user identity and profile are used in both portals. Only SUPER_ADMIN may appoint or revoke ADMIN roles."
- **Reason:** Administrators are also members of GICOSA Set 2013. Keeping one account identity and one member dashboard prevents duplicated UX and identity fragmentation while isolating administrative controls behind role-aware routes (`/admin` and `/admin/super-admin`).
- **Alternatives Considered:** Separate administrator login page (rejected — fragments user identity); replacing `/dashboard` with `/admin` after login (rejected — hides member features from admins); allowing ordinary `ADMIN` users to appoint/revoke admins (rejected — violates governance hierarchy).
- **Consequences:** `MEMBER` users never see the Admin Dashboard link and receive `AccessDeniedPage` on `/admin*`. `ADMIN` users can access `/admin` and future admin sections, but receive an embedded `AccessDeniedPage` on `/admin/super-admin`. `SUPER_ADMIN` users access all portal views and can temporarily appoint/revoke ordinary `ADMIN` accounts in frontend state. Client-side checks are demonstrations only; future backend APIs must enforce RBAC server-side.

### ADR-023: Default Registration Role and Initial Super Admin Seeding
- **Decision:** "The initial SUPER_ADMIN account will be created through a secure backend seed script. Public registration will assign MEMBER by default. Subsequent ADMIN role assignments and revocations will be restricted to the SUPER_ADMIN."
- **Reason:** Public role selection or hardcoded frontend admin credentials create severe privilege-escalation risks.
- **Alternatives Considered:** Allowing role selection during registration (rejected as unsafe); embedding a seed script or admin password in the frontend (rejected — frontend code is public and Milestone 11 is frontend-only).
- **Consequences:** Public registration (`/register`) exposes no role selector and defaults to `MEMBER`. When backend implementation begins, an idempotent seed script must read initial `SUPER_ADMIN` credentials from secure environment variables, hash the password securely, and never overwrite/duplicate existing accounts. All subsequent `ADMIN` appointments/revocations must run through `SUPER_ADMIN`-authorized server endpoints.

### ADR-024: Unified Fictional Admin Roster With Allowlisted Temporary Edits
- **Decision:** Keep one unified 12-record fictional dataset in `src/data/adminMembers.js` for `/admin/members`, `/admin/members/:memberId`, and live Administrator Overview statistics. Route all simulated profile edits through `updateAdminMember` using the `EDITABLE_ADMIN_MEMBER_FIELDS` allowlist in `MemberProfileContext`, and guard status changes through `setAdminMemberStatus` with a protected primary `SUPER_ADMIN` account.
- **Reason:** Milestone 12 requires consistent member data across roster, detail review, and overview metrics without introducing competing mock datasets or duplicating profile-completion logic. Administrative editing must not allow privilege escalation or status bypass through the profile form.
- **Alternatives Considered:** Separate static arrays for overview and roster (rejected because stats would not stay synchronized); passing whole record objects into `updateAdminMember` (rejected because `role`, `accountStatus`, and other protected fields could be overwritten); client-side persistence in localStorage (rejected as out of scope and misleading).
- **Consequences:** Overview stat cards, membership bars, recent registrations, and activity feed update immediately when edits or status changes occur, and reset on full reload. Completion percentages come from the shared `calculateProfileCompletion` utility. `?view=incomplete` is applied only when transitioning into that query param and cleared when it disappears so deep links never leave a stale filter. All checks remain frontend demonstrations; future server endpoints must enforce RBAC, immutable audit logs, and safe field projections.

### ADR-025: Shared Events and Announcements State With Strict Visibility Projection
- **Decision:** Manage events and announcements inside the existing `MemberProfileContext` seeded from `src/data/events.js` and `src/data/announcements.js`. Route member-facing views through `isEventVisibleToMembers` (`PUBLISHED`/`COMPLETED` only) and `isAnnouncementVisibleToMembers` (`PUBLISHED` only). Restrict event deletion strictly to `DRAFT` records and reuse `CloudinaryImage` with existing verified demo assets or validated `http(s)` URLs.
- **Reason:** Milestone 13 requires administrative content updates to reflect immediately in member-facing pages with zero duplicate datasets, while preventing drafts or archived notices from leaking into member views and avoiding invented official GICOSA media or upload secrets.
- **Alternatives Considered:** Separate context or disconnected member mock files (rejected because edits would not stay synchronized); allowing deletion of published/completed events (rejected to preserve archive safety and meet draft-only requirement); building client-side upload endpoints (rejected as out of scope and unsafe without a backend).
- **Consequences:** All event and announcement actions update stats, Overview quick-action summaries, activity logs, and member pages simultaneously, and reset on full reload. All visibility and role checks remain frontend demonstrations until a backend enforces authorization server-side.
