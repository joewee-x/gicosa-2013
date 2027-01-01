# GICOSA — Set 2013 Frontend

Frontend recreation of an alumni/class association website built with React, Vite, JavaScript (ES Modules), and Tailwind CSS v4. Visual structure and design tokens match the reference website while keeping association branding, copy, media, and data replaceable.

- **Reference Website:** https://msgoba-2-k13.vercel.app/
- **Package Name:** `gicosa2013-frontend`
- **Current Stage:** Milestones 01–14 are implemented. Milestone 14 adds the Communications Centre, Member Notification Centre, Notification Preferences, Reports & Insights (with CSV export), and Admin Settings on shared frontend-only state with simulated-only delivery; Milestones 13 and 14 are awaiting review.

## Technology Stack

- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`)
- **Vite** (`^8.4.6`) + `@vitejs/plugin-react` (`^6.4.0`)
- **JavaScript** (ES Modules)
- **Tailwind CSS v4** (`^4.3.5`) + `@tailwindcss/vite` (`^4.3.5`)
- **React Router DOM** (`^7.18.8`)
- **Lucide React** (`^1.96.0`)
- **Typography:** Satoshi (Fontshare CDN) + Inter fallback (Google Fonts CDN)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended; verified with `v26.15.1`)
- npm (verified with `11.21.3`)

### Installation

```bash
npm install
```

### Cloudinary Configuration

Copy `.env.example` to `.env.local` if an environment override is needed:

```text
VITE_CLOUDINARY_CLOUD_NAME=ssmu1zpo
```

The frontend uses public image delivery only. No API secret or upload credential belongs in this repository or Vite environment variables.

### Development Commands

Start the local Vite development server with HMR:

```bash
npm run dev
```

Open the local URL displayed in the terminal (typically `http://localhost:5173`).

### Production Build Commands

Build the application into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Vercel Deployment

The app is a Vite single-page application. Set the Vercel project Root Directory to `frontend`, use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory. `vercel.json` contains the SPA rewrite required for direct navigation to React Router routes. These are the expected settings; the account-level Vercel project settings have not been verified.

No Vercel environment variable is required for Cloudinary delivery: the public cloud name has a source-code fallback. See the [live-vs-local deployment audit](../docs/deployment/live-vs-local-homepage-audit.md) for current production status and release steps.

## Authentication Page Behavior

The existing `/login` and `/register` routes render dedicated responsive forms. Login remains frontend-only. `/register` collects Sections A-C, validates locally, applies the default `MEMBER` role in frontend state, updates the shared member profile, and redirects directly to `/dashboard/profile` after successful submission. No real account or credential persistence is created and passwords are not stored. Section D education and Section E support/privacy fields remain editable in the profile. Password recovery and backend authentication remain unavailable.

## Public Header Navigation

The shared public header places Members immediately after Home. It replaces the former Magazine action with a Registration link to `/register` on desktop and mobile.

Successful login validation also redirects immediately to `/dashboard`; demo roles remain unchanged and `ADMIN`/`SUPER_ADMIN` users retain their existing Admin Dashboard access.

## Dashboard Navigation

The dashboard sidebar is fixed on desktop, while the dashboard header and mobile/tablet primary navigation remain at the top while content scrolls. The primary member navigation appears in this order: Overview, Member Directory, My Skills, My Business, Services Offered and Events. Additional member tools remain available in the desktop Member tools section and dashboard quick-access areas. Profile routes use the responsive profile-section toggle instead of the general mobile dashboard link strip.

## Member Directory Demo

The member portal includes `/dashboard/directory`, a discovery interface populated exclusively with fictional sample profiles. Search, privacy-aware filters, grid/list layouts, load-more pagination and in-page profile previews are client-side only. Private records are excluded before display, and profile fields are allowlisted according to each demo member's visibility choice. This UI is not real access control; a future backend must enforce visibility server-side.

Both `/members` and `/dashboard/directory` use the same privacy-projected dataset and local daily featured selection. Eligibility excludes private, suspended, inactive or removed profiles. The frontend persists the active shuffled cycle and daily featured IDs in `localStorage`; the selection remains stable for the local calendar day and advances when the date changes. This persistence is browser-local and must be replaced with shared backend state for cross-device consistency.

## Admin Dashboard and Role Architecture Demo

Every user (`MEMBER`, `ADMIN`, `SUPER_ADMIN`) keeps access to the normal member dashboard (`/dashboard`) using the same demo identity and profile. `ADMIN` and `SUPER_ADMIN` users receive an additional **Administration → Admin Dashboard** navigation entry opening the separate `/admin` portal. Only `SUPER_ADMIN` can access `/admin/super-admin` to temporarily promote eligible demo `MEMBER` accounts to `ADMIN` or revoke ordinary `ADMIN` accounts. Public registration always assigns `MEMBER` by default; the initial `SUPER_ADMIN` will eventually be seeded securely on the backend. Client-side role checks and the clearly labelled **Demo Role Preview** switcher are demonstrations only, not production security.

## Executive Management Demo

`/executives` displays only published fictional executive appointments. `/admin/executives` is available to SUPER_ADMIN and manages appointments, positions, terms, display order, biography/message content and publication status. Appointed executives are existing ADMIN accounts with separate executive positions; removal archives the appointment but preserves the account role and member profile. All state is temporary frontend demo state and resets on reload.

## Member Profile Image Demo

Member profiles use a shared `profileImage` object (`url`, `publicId`, `updatedAt`) alongside temporary compatibility with `photoPreview`. Profile photo selection validates JPEG/PNG/WebP format and a 5 MB limit, previews locally, supports cancel/save/remove, and updates shared dashboard/directory/admin/executive appearances in the current frontend session. Actual Cloudinary upload is not enabled because no approved signed-upload backend or preset exists. Preview Blob URLs are revoked and never stored as permanent image metadata.

## Admin Member Management Demo

`/admin/members` and `/admin/members/:memberId` use one unified 12-record fictional roster (`src/data/adminMembers.js`) shared with the live Administrator Overview statistics and recent registrations. Authorized admins can search, compose status/completion/location/sector filters, use the `?view=incomplete` deep link, inspect section-by-section profile completion, make allowlisted simulated edits with validation, and suspend/reactivate non-protected accounts via confirmation modals. Edits, statuses, and activity entries are temporary React state and reset on reload; future backend endpoints must enforce RBAC, protected accounts, audit trails, and safe field projections.

## Events and Announcements Management Demo

`/admin/events` and `/admin/announcements` replace their placeholders with connected frontend-only management tools backed by shared `MemberProfileContext` state (`src/data/events.js`, `src/data/announcements.js`). Authorized admins can create, edit, validate, publish, unpublish, mark events completed, delete draft events with confirmation, and archive/restore announcements. Member-facing routes (`/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, `/dashboard/announcements/:announcementId`) reflect updates immediately and strictly exclude `DRAFT` and `ARCHIVED` records. Event cover images reuse `CloudinaryImage` with existing verified demo assets or `http(s)` URLs and branded fallbacks. Event booking/registration and real notification delivery are not implemented.

## Public Events Page and Homepage Events Section (Pre-Milestone 15 Improvement)

The public News & Articles page was replaced by a dedicated Events experience: `/events` lists published upcoming events (soonest first) and past/completed events separately, spotlights the GICOSA Hangout when an upcoming published Hangout with complete verified details exists (otherwise an explicit details-pending panel is shown — nothing is invented), and `/events/:eventId` provides full public details with an unavailable state for drafts, demo records, or unknown IDs. The homepage Upcoming Gatherings section reuses the same shared events state through public visibility helpers and links to `/events`. Public surfaces share the same dataset as the member/admin portals: drafts are never shown, current demo records are displayed with explicit Demo Data labelling, and the homepage and Events-page spotlight features the selected featured event (currently the yearly set reunion demonstration record) until a verified GICOSA Hangout is published. The former `/news` route redirects to `/events`. See [docs/milestones/public-events-page-and-homepage-integration.md](./docs/milestones/public-events-page-and-homepage-integration.md).

## Communications, Notifications, Reports & Admin Settings Demo

Milestone 14 completes the remaining M11 placeholder sections and adds member notification tools on the single `MemberProfileContext` store (`src/data/communications.js`, `src/data/notifications.js`, `src/data/adminSettings.js` and `src/utils/communicationHelpers.js`, `reportHelpers.js`, `adminSettingsHelpers.js`):

- **Communications Centre (`/admin/communications`, `ADMIN`/`SUPER_ADMIN`):** 5 live summary cards, create/edit/preview composer (`DRAFT`/`SCHEDULED`/`SENT`/`FAILED` lifecycle), draft-only editing and deletion with confirmation, scheduling with future-date validation and schedule cancellation back to `DRAFT`, simulated-send confirmation, search + status/category filters, audience preview from safe roster fields, desktop table / mobile cards (`lg`), and `compactTables` density support. All channels (`IN_APP`, `EMAIL`, `WHATSAPP`, `SMS`) are **simulated only** — no real email, SMS, or WhatsApp is sent. Only `IN_APP` simulated sends create Notification Centre items; non-`IN_APP` sends record simulated delivery counts only. Private drafts and non-`SENT` items never appear to members.
- **Member Notification Centre (`/dashboard/notifications`, all roles):** lists notifications visible to the current viewer via `isNotificationVisibleToMember` (`ADMINISTRATORS` only for `ADMIN`/`SUPER_ADMIN`, `BY_SECTOR` matched via `getViewerSectors`, non-`SENT` hidden). Supports derived unread counts, mark one read (also auto-marked when expanding `View details`), mark all visible read, expandable details, and category + read-status filters. Notification badges in member navigation derive from the same selector.
- **Notification Preferences (`/dashboard/settings/notifications`, all roles):** 4 channels (`inApp`, `email`, `whatsapp`, `sms`) and 5 categories (`generalAnnouncements`, `events`, `welfare`, `fellowshipUpdates`, `importantNotices`) saved to one shared `notificationPreferences` object. `/dashboard/settings` (`AccountSettingsPage`) displays a read-only live summary of this object and links to the preferences page. Preferences are simulation flags only and do not control real delivery or suppress Notification Centre items.
- **Reports & Insights (`/admin/reports`, `ADMIN`/`SUPER_ADMIN`):** membership (status, location, sector, occupation, completion, and a monthly registration-date snapshot explicitly labelled non-growth), events (status/category), announcements (status/priority), and communications (status/channel and simulated delivery counts) computed live from context datasets with CSS-only bars, global date-range filter with invalid-range handling, per-section status/category filters, and RFC 4180 CSV downloads of the filtered rows. Exports never contain passwords, tokens, member emails, phone numbers, or WhatsApp contacts, and log `report` entries to `adminActivity`.
- **Admin Settings (`/admin/settings`, `ADMIN`/`SUPER_ADMIN`):** ARIA tabbed interface (General, Platform, Membership, Activity) for association settings with placeholder contact values (not official details), validated email/`http(s)` URL checks, platform defaults and `compactTables`, informational policy flags (`registrationOpen`, default notify flags, `profileCompletionReminders`, `defaultDirectoryVisibility` — never close `/register` or overwrite member settings), and filterable live `adminActivity` history. Both `ADMIN` and `SUPER_ADMIN` can save and reset-to-defaults (confirmed via modal); role promotion/revocation remains `SUPER_ADMIN`-only on `/admin/super-admin`.

Everything is stored in temporary React state and resets on full reload. Client-side guards and visibility checks are demonstrations, not production security. See [docs/milestones/14-communications-reports-insights-admin-settings.md](./docs/milestones/14-communications-reports-insights-admin-settings.md).

## Folder Structure

```text
.
├── AGENTS.md                   # Entry point & mandatory rules for AI agents
├── PROJECT_STATUS.md           # Quick-reference project status
├── README.md                   # Setup guide & documentation index
├── index.html                  # HTML entry point & CDN font links
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite + React + Tailwind v4 configuration
├── vercel.json                 # Vercel SPA route fallback
├── docs/
│   ├── PROJECT_CONTEXT.md      # Purpose, scope, pages, and constraints
│   ├── ARCHITECTURE.md         # Current vs planned structure & routing
│   ├── DESIGN_SYSTEM.md        # Exact tokens, colors, typography, utilities
│   ├── REFERENCE_ANALYSIS.md   # Reference site page-by-page breakdown
│   ├── DEVELOPMENT_GUIDELINES.md # Coding, a11y, testing & Git standards
│   ├── MILESTONE_LOG.md        # Chronological history of milestones
│   ├── DECISIONS.md            # Recorded architectural decisions (ADRs)
│   └── milestones/
│       ├── 01-project-foundation.md
│       ├── 02-design-system.md
│       ├── 03-navigation-and-shared-layout.md
│       ├── 04-homepage-implementation.md
│       ├── 05-public-inner-pages.md
│       ├── 06-authentication-pages.md
│       ├── 07-registration-enhancement-member-onboarding.md
│       ├── 08-member-dashboard-profile-management.md
│       ├── 09-skills-services-community-support.md
│       ├── 10-member-directory-and-discovery.md
│       ├── 11-admin-dashboard-and-role-architecture.md
│       ├── 12-admin-members-management-and-profile-review.md
│       ├── 13-events-and-announcements-management.md
│       └── 14-communications-reports-insights-admin-settings.md
└── src/
    ├── assets/
    │   ├── images/             # Static image assets (.gitkeep)
    │   └── icons/              # Custom SVG/icon assets (.gitkeep)
    ├── components/
    │   ├── admin/              # AdminMemberEditForm, MemberStatusConfirmModal, event/announcement forms, AdminCommunicationForm, CommunicationPreviewModal
    │   ├── common/             # Shared UI primitives, page blocks, CloudinaryImage, content badges/modals
    │   ├── auth/               # Shared authentication page/form components, RoleGuard, DemoRoleSwitcher
    │   ├── layout/             # MainLayout, AuthLayout, DashboardLayout, AdminLayout, Footer
    │   ├── member/             # MemberProfileContext (single shared frontend state provider)
    │   ├── navigation/         # Navbar and BrandLink
    │   └── home/               # Homepage sections
    ├── data/
    │   ├── routes.js           # Route metadata
    │   ├── adminMembers.js     # Unified fictional admin member roster + allowlist
    │   ├── events.js           # Fictional events dataset + allowlist
    │   ├── announcements.js    # Fictional announcements dataset + allowlist
    │   ├── communications.js   # Simulated communications dataset, channels, audiences, allowlist
    │   ├── notifications.js    # Member notification seeds and default 4×5 preferences
    │   ├── adminSettings.js    # Default admin settings and editable allowlist
    │   ├── memberDirectory.js  # Fictional member directory data
    │   ├── navigation.js       # Primary and footer navigation data
    │   ├── cloudinary.js       # Cloud name and Cloudinary URL helper
    │   ├── images.js           # Centralized image references
    │   ├── innerPages.js       # Replaceable public-page copy and empty states
    │   └── siteConfig.js       # Neutral site metadata & placeholder copy
    ├── hooks/
    │   └── useDocumentTitle.js # Shared page-title hook (appends ` | GICOSA`)
    ├── pages/                  # Public/auth/member/admin pages, including Notification Centre, Preferences, Reports, Settings
    ├── styles/
    │   └── tokens.css          # Tailwind v4 @theme static design tokens
    ├── utils/
    │   ├── adminMemberHelpers.js     # Search, filters, stats, validation helpers
    │   ├── memberDirectoryPrivacy.js # Safe directory projection
    │   ├── communicationHelpers.js   # Communication validation/lifecycle/audience + notification visibility helpers
    │   ├── reportHelpers.js          # Derived report builders and RFC 4180 CSV export helpers
    │   └── adminSettingsHelpers.js   # Settings patch allowlist and validation helpers
    ├── App.jsx                 # Root router table
    ├── main.jsx                # React root & BrowserRouter mount
    └── index.css               # Tailwind import, base rules & utilities
```

## Documentation Index

| Document | Purpose |
| --- | --- |
| [AGENTS.md](./AGENTS.md) | Mandatory first read for AI coding agents |
| [PROJECT_STATUS.md](./PROJECT_STATUS.md) | Single quick-reference status sheet |
| [docs/PROJECT_CONTEXT.md](./docs/PROJECT_CONTEXT.md) | Project purpose, pages, scope, and constraints |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Current vs planned architecture & routing |
| [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) | Complete Milestone 02 design token reference |
| [docs/REFERENCE_ANALYSIS.md](./docs/REFERENCE_ANALYSIS.md) | Page-by-page reference website analysis |
| [docs/DEVELOPMENT_GUIDELINES.md](./docs/DEVELOPMENT_GUIDELINES.md) | Engineering, a11y, testing, and Git rules |
| [docs/MILESTONE_LOG.md](./docs/MILESTONE_LOG.md) | Full chronological milestone history |
| [docs/DECISIONS.md](./docs/DECISIONS.md) | Architectural Decision Records (ADRs) |
| [docs/milestones/01-project-foundation.md](./docs/milestones/01-project-foundation.md) | Milestone 01 record (`a6bea31`) |
| [docs/milestones/02-design-system.md](./docs/milestones/02-design-system.md) | Milestone 02 record (`c669a3d`) |
| [docs/milestones/03-navigation-and-shared-layout.md](./docs/milestones/03-navigation-and-shared-layout.md) | Milestone 03 navigation and layout record |
| [docs/milestones/04-homepage-implementation.md](./docs/milestones/04-homepage-implementation.md) | Milestone 04 homepage record |
| [docs/milestones/05-public-inner-pages.md](./docs/milestones/05-public-inner-pages.md) | Milestone 05 public pages record |
| [docs/milestones/06-authentication-pages.md](./docs/milestones/06-authentication-pages.md) | Milestone 06 authentication record |
| [docs/milestones/07-registration-enhancement-member-onboarding.md](./docs/milestones/07-registration-enhancement-member-onboarding.md) | Milestone 07 registration and onboarding record |
| [docs/milestones/08-member-dashboard-profile-management.md](./docs/milestones/08-member-dashboard-profile-management.md) | Milestone 08 dashboard and profile record |
| [docs/milestones/09-skills-services-community-support.md](./docs/milestones/09-skills-services-community-support.md) | Milestone 09 skills, services and community support record |
| [docs/milestones/10-member-directory-and-discovery.md](./docs/milestones/10-member-directory-and-discovery.md) | Milestone 10 member directory and discovery record |
| [docs/milestones/11-admin-dashboard-and-role-architecture.md](./docs/milestones/11-admin-dashboard-and-role-architecture.md) | Milestone 11 admin dashboard and role architecture record |
| [docs/milestones/12-admin-members-management-and-profile-review.md](./docs/milestones/12-admin-members-management-and-profile-review.md) | Milestone 12 admin member management and profile review record |
| [docs/milestones/13-events-and-announcements-management.md](./docs/milestones/13-events-and-announcements-management.md) | Milestone 13 events and announcements management record |
| [docs/milestones/14-communications-reports-insights-admin-settings.md](./docs/milestones/14-communications-reports-insights-admin-settings.md) | Milestone 14 communications, notifications, preferences, reports, and admin settings record (includes recovery findings) |
| [docs/milestones/public-events-page-and-homepage-integration.md](./docs/milestones/public-events-page-and-homepage-integration.md) | Pre-Milestone 15 public Events page and homepage integration record (includes recovery findings) |
| [docs/milestones/cloudinary-image-infrastructure.md](./docs/milestones/cloudinary-image-infrastructure.md) | Cloudinary image infrastructure |
| [docs/milestones/cloudinary-image-infrastructure.md](./docs/milestones/cloudinary-image-infrastructure.md) | Cloudinary image delivery setup |

## Git Workflow

- Work proceeds in discrete, approved milestones. The current branch is `main`, tracking `origin/main`.
- Use Conventional Commits (`chore:`, `feat:`, `fix:`, `docs:`, `refactor:`).
- Update all relevant documentation (`PROJECT_STATUS.md`, `docs/MILESTONE_LOG.md`, milestone record, and affected topic docs) **before** committing each milestone.
- Run `npm run build` and verify affected routes/UI before committing.
- **Do not push to GitHub** unless explicitly requested.

## Instructions for New AI Coding Agents

Before modifying any file:

1. Read [AGENTS.md](./AGENTS.md), [PROJECT_STATUS.md](./PROJECT_STATUS.md), [docs/PROJECT_CONTEXT.md](./docs/PROJECT_CONTEXT.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md), and [docs/MILESTONE_LOG.md](./docs/MILESTONE_LOG.md).
2. Inspect the actual source files rather than trusting prior chat history.
3. Confirm the active approved milestone before writing code; do not jump ahead to unapproved milestones.
4. Follow the mandatory documentation update protocol in `AGENTS.md` before finishing any milestone.
