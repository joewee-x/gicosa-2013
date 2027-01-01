# AGENTS.md — AI Coding Agent Entry Point

> **MANDATORY FIRST INSTRUCTION**
>
> Before beginning any task, read `AGENTS.md`, `PROJECT_STATUS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md` and `docs/MILESTONE_LOG.md`.
>
> Inspect the actual implementation before making assumptions.
>
> Never depend on previous chat history as the source of project truth.
>
> After completing any milestone, update the documentation so another AI agent can continue immediately.

---

## 1. Project Overview

- **Repository / Package:** `gicosa2013-frontend` (display identity is `"GICOSA"` with `"Set 2013"`).
- **Type:** Frontend-only recreation of an alumni/class association website using React, Vite, JavaScript (ES Modules), and Tailwind CSS v4.
- **Reference Website:** https://msgoba-2-k13.vercel.app/
- **Official Brand Palette:** Green `#036632` is primary and yellow `#FBE230` is secondary. The official emblem is delivered from Cloudinary through the centralized image library.
- **Cloudinary:** Public delivery uses cloud name `ssmu1zpo`. Central helper: `src/data/cloudinary.js`; image library: `src/data/images.js`; reusable component: `src/components/common/CloudinaryImage.jsx`. Never add API secrets or upload credentials to frontend files.
- **Core Rule:** Recreate the reference website's visual structure, responsiveness, and frontend functionality while keeping all association-specific identity, copy, media, and links replaceable. **Do not invent the target association's name, members, history, bank details, or contact information.**

## 2. Technology Stack

| Layer | Technology | Version (`package.json`) |
| --- | --- | --- |
| UI Framework | React | `^19.3.1` |
| DOM Renderer | React DOM | `^19.3.1` |
| Routing | React Router DOM | `^7.18.8` |
| Icons | Lucide React | `^1.96.0` |
| Build Tool / Dev Server | Vite | `^8.4.6` |
| Vite React Plugin | `@vitejs/plugin-react` | `^6.4.0` |
| Styling | Tailwind CSS v4 | `^4.3.5` |
| Tailwind Vite Integration | `@tailwindcss/vite` | `^4.3.5` |

No TypeScript, ESLint, Prettier, state management library, or automated test runner is installed at this stage.

## 3. Current Development Phase

- **Milestone 01 (`a6bea31`):** Complete and Approved — Project Foundation and Architecture.
- **Milestone 02 (`c669a3d`):** Complete and Approved — Design System and Visual Reconnaissance.
- **Documentation & Knowledge Transfer (`85e52b8`):** Complete — Comprehensive project knowledge base established.
- **Milestone 03:** Navigation and Shared Layout Implementation — **COMPLETE**.
- **Milestone 04:** Homepage Implementation — **COMPLETE**.
- **Milestone 05:** Public inner pages — **COMPLETE**.
- **Milestone 06:** Authentication pages — **COMPLETE; awaiting user review**.
- **Milestone 07:** Registration enhancement and member onboarding — **COMPLETE**.
- **Milestone 08:** Member dashboard and profile management — **COMPLETE**.
- **Milestone 09:** Skills, services and community support — **IMPLEMENTED; awaiting user review**.
- **Milestone 10:** Member directory and discovery — **IMPLEMENTED; awaiting user review** (`230b1d3`).
- **Milestone 11:** Admin dashboard and role architecture — **IMPLEMENTED; awaiting user review**.
- **Milestone 12 (`400d45b`):** Admin Members Management & Profile Review — **IMPLEMENTED; awaiting user review**.
- **Milestone 13 (`8efd4a5`):** Events and Announcements Management — **IMPLEMENTED; awaiting user review**.
- **Milestone 14 (`8acdb68`):** Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings — **IMPLEMENTED; awaiting user review** (recovered and completed from interrupted Antigravity work).
- **Pre-Milestone 15 improvement:** Public Events Page and Homepage Integration — **COMPLETE; awaiting user review**. `/events` (+ `/events/:eventId`) replaces the public News & Articles page, `/news` redirects to `/events`, the homepage gained an upcoming-events section, and public surfaces exclude drafts and fictional demo records (ADR-037/ADR-038).
- **Milestone 15:** Frontend Integration & Final QA — **IMPLEMENTED AND VERIFIED; awaiting user review**. See [docs/milestones/15-frontend-integration-final-qa.md](./docs/milestones/15-frontend-integration-final-qa.md).
- **Next work:** Stop for user review. Backend authentication, real delivery providers, deployment, and push work remain separately scoped and require explicit approval.

## 4. Documentation Map

Read these in order before changing code:

1. [AGENTS.md](./AGENTS.md) — Rules, workflow, and entry instructions (this file).
2. [PROJECT_STATUS.md](./PROJECT_STATUS.md) — Quick-reference current status and next action.
3. [docs/PROJECT_CONTEXT.md](./docs/PROJECT_CONTEXT.md) — Scope, purpose, pages, and constraints.
4. [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Current vs planned structure, routing, and data flow.
5. [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Exact colors, typography, spacing, tokens, and utilities.
6. [docs/MILESTONE_LOG.md](./docs/MILESTONE_LOG.md) — Chronological record of completed milestones.

Supporting references:

- [docs/REFERENCE_ANALYSIS.md](./docs/REFERENCE_ANALYSIS.md) — Page-by-page breakdown of the reference website.
- [docs/DEVELOPMENT_GUIDELINES.md](./docs/DEVELOPMENT_GUIDELINES.md) — Coding, styling, accessibility, testing, and Git rules.
- [docs/DECISIONS.md](./docs/DECISIONS.md) — Recorded technical and architectural decisions.
- [docs/milestones/01-project-foundation.md](./docs/milestones/01-project-foundation.md) — Milestone 01 record.
- [docs/milestones/02-design-system.md](./docs/milestones/02-design-system.md) — Milestone 02 record.
- [docs/milestones/03-navigation-and-shared-layout.md](./docs/milestones/03-navigation-and-shared-layout.md) — Milestone 03 record.
- [docs/milestones/04-homepage-implementation.md](./docs/milestones/04-homepage-implementation.md) — Milestone 04 record.
- [docs/milestones/05-public-inner-pages.md](./docs/milestones/05-public-inner-pages.md) — Milestone 05 record.
- [docs/milestones/06-authentication-pages.md](./docs/milestones/06-authentication-pages.md) — Milestone 06 record.
- [docs/milestones/07-registration-enhancement-member-onboarding.md](./docs/milestones/07-registration-enhancement-member-onboarding.md) — Milestone 07 record.
- [docs/milestones/08-member-dashboard-profile-management.md](./docs/milestones/08-member-dashboard-profile-management.md) — Milestone 08 record.
- [docs/milestones/09-skills-services-community-support.md](./docs/milestones/09-skills-services-community-support.md) — Milestone 09 record.
- [docs/milestones/10-member-directory-and-discovery.md](./docs/milestones/10-member-directory-and-discovery.md) — Milestone 10 record.
- [docs/milestones/11-admin-dashboard-and-role-architecture.md](./docs/milestones/11-admin-dashboard-and-role-architecture.md) — Milestone 11 record.
- [docs/milestones/12-admin-members-management-and-profile-review.md](./docs/milestones/12-admin-members-management-and-profile-review.md) — Milestone 12 record.
- [docs/milestones/13-events-and-announcements-management.md](./docs/milestones/13-events-and-announcements-management.md) — Milestone 13 record.
- [docs/milestones/14-communications-reports-insights-admin-settings.md](./docs/milestones/14-communications-reports-insights-admin-settings.md) — Milestone 14 record (includes recovery findings, preserved Antigravity work, repairs, and test evidence).
- [docs/milestones/public-events-page-and-homepage-integration.md](./docs/milestones/public-events-page-and-homepage-integration.md) — Pre-Milestone 15 public Events page and homepage integration record (recovery findings, preserved prior-agent work, repairs, Hangout findings, and test evidence).
- [docs/milestones/15-frontend-integration-final-qa.md](./docs/milestones/15-frontend-integration-final-qa.md) — Milestone 15 route, responsive, interaction, build, and known-limitations report.
- [docs/milestones/cloudinary-image-infrastructure.md](./docs/milestones/cloudinary-image-infrastructure.md) — Cloudinary configuration and usage.
- [README.md](./README.md) — Developer setup, commands, and overview.

## 5. Current Folder Structure

```text
.
├── .git/
├── .gitignore
├── README.md
├── backend/
│   └── README.md
├── docs/
│   └── GIT_AUDIT_REPORT.md
└── frontend/
    ├── .env.example
    ├── AGENTS.md
    ├── PROJECT_STATUS.md
    ├── README.md
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── docs/
    └── src/
```

## 6. Coding Standards & Architecture Rules

- Use **JavaScript ES Modules** (`.js` / `.jsx`). Do not introduce TypeScript unless requested.
- Follow React 19 functional component patterns with clean, explicit imports and default or named exports consistently.
- Keep **application-wide configuration and mock/replaceable content** inside `src/data/` — never hardcode site branding, nav items, or association copy inside UI components.
- Render configured images through `IMAGES` and `CloudinaryImage`; do not import the removed `src/assets/images/gicosa.jpg` or duplicate the emblem URL in components.
- Place reusable UI primitives in `src/components/common/`, layout wrappers (header, footer, page shells) in `src/components/layout/`, navigation controls in `src/components/navigation/`, and route-level screens in `src/pages/`.
- Reuse existing utilities and components before adding new abstractions. Do not create empty placeholder files for future features without a clear reason.
- `/dashboard/directory` uses fictional data from `src/data/memberDirectory.js`; project records through `src/utils/memberDirectoryPrivacy.js` before searching, filtering, or rendering. Client-side filtering is not real security.
- Role-based access uses `src/data/roles.js` (`MEMBER`, `ADMIN`, `SUPER_ADMIN`), pure fail-closed helpers in `src/utils/roleAccess.js`, and the reusable `src/components/auth/RoleGuard.jsx`. Every administrator retains access to `/dashboard` using the same identity/profile. Client-side role checks are demonstrations only, not production security.
- Admin member management uses the unified fictional dataset in `src/data/adminMembers.js`, pure helpers in `src/utils/adminMemberHelpers.js`, and the shared `calculateProfileCompletion` utility. Profile edits pass through the `EDITABLE_ADMIN_MEMBER_FIELDS` allowlist in `MemberProfileContext`; `role` and `accountStatus` are not editable through the profile form, and the primary `SUPER_ADMIN` account cannot be suspended.
- Events and announcements share one single source of truth in `MemberProfileContext` (`src/data/events.js`, `src/data/announcements.js`, `src/utils/eventHelpers.js`, `src/utils/announcementHelpers.js`). Member-facing views must strictly filter through `isEventVisibleToMembers` (`PUBLISHED`/`COMPLETED` only) and `isAnnouncementVisibleToMembers` (`PUBLISHED` only). Only `DRAFT` events can be deleted. Cover images reuse `CloudinaryImage` via `EventCoverImage` with existing verified demo assets or `http(s)` URLs. Public event surfaces (`/events`, `/events/:eventId`, and the homepage Upcoming Gatherings section) must additionally filter through `isEventVisibleToPublic` plus the public upcoming/past/Hangout helpers in `eventHelpers.js`: drafts are never rendered publicly, fictional `isDemo` records render only with explicit Demo Data labelling, `MemberProfileContext.createEvent` authors records with `isDemo: false` (`event-record-` IDs), and the public spotlight uses `selectPublicFeaturedEvent` (a verified upcoming published Hangout first, otherwise the featured-flagged upcoming record such as the yearly reunion, otherwise the earliest upcoming event) with the GICOSA Hangout gates requiring complete non-TBD details — never fabricate Hangout or event information.
- Milestone 14 communications, notifications, preferences, and admin settings also live exclusively in `MemberProfileContext` (`communications`, `memberNotifications`, `notificationPreferences`, `adminSettings` plus `adminActivity`); never create competing contexts or legacy notification arrays. All delivery is simulated only: never claim real email, SMS, or WhatsApp delivery, and only `IN_APP` simulated sends create `memberNotifications` items. Drafts and non-`SENT` items must never reach members.
- Member notification lists, unread counts, filters, and mark-read actions must all pass through `isNotificationVisibleToMember` with `getViewerSectors(profile, adminMembers)` (bridging employment-type `profile.employmentSector` and industry-sector roster `employmentSector`). `ADMINISTRATORS` notifications are visible only when `canAccessAdminPortal(currentRole)` is true.
- Admin communications and settings mutations must stay guarded by `canAccessAdminPortal(currentRole)`, field allowlists (`EDITABLE_COMMUNICATION_FIELDS`, `EDITABLE_ADMIN_SETTINGS_FIELDS`), lifecycle guards (`DRAFT`-only edit/delete, `DRAFT`/`SCHEDULED` send), and validation (including `isSafeHttpUrl` `http(s)`-only URLs). Both `ADMIN` and `SUPER_ADMIN` may edit/reset Admin Settings; only `SUPER_ADMIN` may appoint/revoke `ADMIN` roles. Policy flags (`registrationOpen`, `defaultDirectoryVisibility`, default notify flags) are informational only and must never alter `/register` or member preferences.
- Reports & Insights (`/admin/reports`) must derive metrics from live context datasets (`src/utils/reportHelpers.js`), label `registrationsByMonth` as a demo registration-date snapshot (not growth), and export RFC 4180 CSVs of filtered rows only with no passwords, tokens, emails, phones, or WhatsApp contacts. Do not remove M11's `ADMIN_DEMO_STATS` or `ADMIN_DEMO_NOTIFICATIONS` sample bell items without explicit approval (see ADR-026 through ADR-036 in `docs/DECISIONS.md`). Also keep Tailwind arbitrary-value class examples out of Markdown files (Tailwind v4 scans `.md` files).
- Use **semantic HTML** (`header`, `nav`, `main`, `section`, `article`, `footer`, proper heading hierarchy) and preserve keyboard/ARIA accessibility.
- Keep auth frontend-only until a backend/security scope is approved: never fake success, persist credentials in browser storage, or introduce authentication endpoints/tokens. Public registration must always assign `MEMBER` by default.
- `/register` is a focused frontend demo registration form for Sections A-C. Successful submission may update shared `MemberProfileContext` and redirect directly to `/dashboard/profile`; it must not show a welcome/onboarding/confirmation intermediate screen.
- `/login` is frontend-only. Successful demo validation redirects immediately to `/dashboard`; do not restore a welcome or intermediate success screen.
- Public header navigation places Members immediately after Home and uses a Registration action linking to `/register`; do not restore the former Magazine action.
- Dashboard primary navigation order is Overview, Member Directory, My Skills, My Business, Services Offered, Events. Preserve remaining routes in secondary member tools/quick access rather than duplicating them.
- Profile editing owns Sections D-E (education and supporting-one-another) plus directory/privacy preference. Directory visibility is separate from terms/privacy consent. Public registration must always assign `MEMBER` by default.
- Executive accounts remain ordinary `ADMIN` or protected `SUPER_ADMIN` roles; executive positions are separate appointment records in `MemberProfileContext`. Only SUPER_ADMIN may manage `/admin/executives`; public `/executives` displays only published active appointments linked to existing member/admin records.
- Profile photographs use the shared `profileImage` model (`url`, `publicId`, `updatedAt`) with `photoPreview` retained only for compatibility. Local file previews must be revoked; demo saves must not fake or persist Cloudinary uploads. API secrets, unsigned presets and browser-side asset deletion are prohibited.
- Do not add unnecessary dependencies. Ask or document clearly in `docs/DECISIONS.md` before adding any package.

## 7. Styling Conventions (Tailwind CSS v4)

- Design tokens live in `src/styles/tokens.css` inside `@theme static { ... }` and `:root { ... }`.
- Global base styles and minimal reusable component classes live in `src/index.css` inside `@layer base` and `@layer components`.
- Use Tailwind CSS v4 utility classes and registered institutional tokens (`bg-brand-green`, `text-brand-yellow`, `bg-brand-light-green`, `text-brand-text`, `text-brand-muted`, `bg-surface-header`, `bg-surface-dark`, `font-heading`, `font-sans`, etc.).
- Do not introduce a conflicting CSS framework, `tailwind.config.js` (Tailwind v4 uses CSS-first configuration), or unnecessary inline styles.
- Preserve visual fidelity to `https://msgoba-2-k13.vercel.app/` — do not invent personal design preferences.

## 8. Rules for Modifying Existing Components & Milestones

- **Inspect before editing:** Read every file you plan to touch and check its imports/usages across `src/`.
- **Stay strictly inside the active milestone scope.** Never pre-implement future milestones (e.g., do not build homepage sections during a navigation milestone).
- **Do not rewrite completed milestones** (`a6bea31`, `c669a3d`) unnecessarily. Make minimal, targeted edits when integrating new work (such as wrapping routes in a shared layout shell in Milestone 03).
- Preserve all existing routes unless the user explicitly approves route changes; dashboard route metadata lives in `src/data/routes.js`.
- Directory search, filters, cards, and previews must consume `src/utils/memberDirectoryPrivacy.js` projections, never raw profile/contact objects.
- Client-side directory privacy is a demonstration only, not server-side access control.

## 9. Testing Requirements

Before committing any code milestone:

1. Run `npm run build` and confirm it exits with code `0` and produces valid `dist/` bundles.
2. Start the dev server (`npm run dev`) and verify affected routes respond cleanly with HTTP `200` and render without broken imports.
3. Verify affected UI visually at desktop (`1440px`), tablet (`768px`), and mobile (`390px`) viewports when UI changes are made.
4. Check the browser console for runtime errors or warnings.
5. Verify Tailwind utilities and design tokens render properly.
6. Record exact commands run, results, and any verification limitations honestly (never claim unrun tests passed).

## 10. Git Commit Requirements

- Commit only after verification and build succeed (and after documentation is updated).
- Use clear Conventional Commits messages matching project history (e.g., `chore:`, `feat:`, `fix:`, `docs:`).
- Review `git status` and `git diff` before committing to ensure no secrets, `.env` files, `node_modules/`, or `dist/` artifacts are staged.
- **Do not push to GitHub** unless the user explicitly instructs you to do so.
- Current branch: `main`, tracking `origin/main`. The `origin` remote is configured; do not push unless the user explicitly requests it.

## 11. Mandatory Documentation Protocol (Every Future Milestone)

After completing any milestone — **before** creating its final Git commit — the implementing AI agent MUST:

1. Update `PROJECT_STATUS.md`.
2. Update `docs/MILESTONE_LOG.md`.
3. Create or update the individual milestone record in `docs/milestones/`.
4. Update `docs/ARCHITECTURE.md` if architecture, routes, or folder structure changed.
5. Update `docs/DESIGN_SYSTEM.md` if design tokens or global styles changed.
6. Update `docs/DECISIONS.md` when new technical or architectural decisions are made.
7. Update `AGENTS.md` if development rules, stack, or instructions changed.
8. Record all files created and modified.
9. Record exact testing and build results.
10. Record the Git commit hash (note: commit hashes created *by* the milestone commit itself must be recorded accurately as pending until committed, or appended via a short follow-up note/log update if desired — never invent a hash).

No milestone may be marked complete without completing this documentation checklist.
