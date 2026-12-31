# GICOSA — Set 2013 Frontend

Frontend recreation of an alumni/class association website built with React, Vite, JavaScript (ES Modules), and Tailwind CSS v4. Visual structure and design tokens match the reference website while keeping association branding, copy, media, and data replaceable.

- **Reference Website:** https://msgoba-2-k13.vercel.app/
- **Package Name:** `gicosa2013-frontend`
- **Current Stage:** Milestones 01–12 are implemented; Milestone 13 adds connected Events and Announcements Management across admin and member portals using shared frontend state, awaiting review.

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

The existing `/login` and `/register` routes render dedicated responsive forms. Login remains frontend-only. Registration collects full name, optional nickname, WhatsApp number, email, city/town, state/country, password, confirmation, and required consent. It validates locally, then shows a personalized welcome and a profile-completion preview. No account is created; credentials are neither sent nor persisted in browser storage. Password recovery and detailed profile management remain unavailable until future approved milestones.

## Member Directory Demo

The member portal includes `/dashboard/directory`, a discovery interface populated exclusively with fictional sample profiles. Search, privacy-aware filters, grid/list layouts, load-more pagination and in-page profile previews are client-side only. Private records are excluded before display, and profile fields are allowlisted according to each demo member's visibility choice. This UI is not real access control; a future backend must enforce visibility server-side.

## Admin Dashboard and Role Architecture Demo

Every user (`MEMBER`, `ADMIN`, `SUPER_ADMIN`) keeps access to the normal member dashboard (`/dashboard`) using the same demo identity and profile. `ADMIN` and `SUPER_ADMIN` users receive an additional **Administration → Admin Dashboard** navigation entry opening the separate `/admin` portal. Only `SUPER_ADMIN` can access `/admin/super-admin` to temporarily promote eligible demo `MEMBER` accounts to `ADMIN` or revoke ordinary `ADMIN` accounts. Public registration always assigns `MEMBER` by default; the initial `SUPER_ADMIN` will eventually be seeded securely on the backend. Client-side role checks and the clearly labelled **Demo Role Preview** switcher are demonstrations only, not production security.

## Admin Member Management Demo

`/admin/members` and `/admin/members/:memberId` use one unified 12-record fictional roster (`src/data/adminMembers.js`) shared with the live Administrator Overview statistics and recent registrations. Authorized admins can search, compose status/completion/location/sector filters, use the `?view=incomplete` deep link, inspect section-by-section profile completion, make allowlisted simulated edits with validation, and suspend/reactivate non-protected accounts via confirmation modals. Edits, statuses, and activity entries are temporary React state and reset on reload; future backend endpoints must enforce RBAC, protected accounts, audit trails, and safe field projections.

## Events and Announcements Management Demo

`/admin/events` and `/admin/announcements` replace their placeholders with connected frontend-only management tools backed by shared `MemberProfileContext` state (`src/data/events.js`, `src/data/announcements.js`). Authorized admins can create, edit, validate, publish, unpublish, mark events completed, delete draft events with confirmation, and archive/restore announcements. Member-facing routes (`/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, `/dashboard/announcements/:announcementId`) reflect updates immediately and strictly exclude `DRAFT` and `ARCHIVED` records. Event cover images reuse `CloudinaryImage` with existing verified demo assets or `http(s)` URLs and branded fallbacks. Event booking/registration and real notification delivery are not implemented.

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
│       └── 13-events-and-announcements-management.md
└── src/
    ├── assets/
    │   ├── images/             # Static image assets (.gitkeep)
    │   └── icons/              # Custom SVG/icon assets (.gitkeep)
    ├── components/
    │   ├── admin/              # AdminMemberEditForm, MemberStatusConfirmModal
    │   ├── common/             # Shared UI primitives, page blocks, CloudinaryImage
    │   ├── auth/               # Shared authentication page/form components
    │   ├── layout/             # MainLayout, AuthLayout, Footer
    │   ├── navigation/         # Navbar and BrandLink
    │   └── home/               # Homepage sections
    ├── data/
    │   ├── routes.js           # Route metadata
    │   ├── adminMembers.js     # Unified fictional admin member roster + allowlist
    │   ├── memberDirectory.js  # Fictional member directory data
    │   ├── navigation.js       # Primary and footer navigation data
    │   ├── cloudinary.js       # Cloud name and Cloudinary URL helper
    │   ├── images.js           # Centralized image references
    │   ├── innerPages.js       # Replaceable public-page copy and empty states
    │   └── siteConfig.js       # Neutral site metadata & placeholder copy
    ├── hooks/
    │   └── useDocumentTitle.js # Shared page-title hook
    ├── pages/                  # Public/auth/member pages, including MemberDirectoryPage
    ├── styles/
    │   └── tokens.css          # Tailwind v4 @theme static design tokens
    ├── utils/
    │   ├── adminMemberHelpers.js     # Search, filters, stats, validation helpers
    │   └── memberDirectoryPrivacy.js # Safe directory projection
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
