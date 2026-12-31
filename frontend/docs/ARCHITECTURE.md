# Project Architecture

This document clearly separates what **currently exists** in the repository from what is **planned** for future milestones.

## 1. Current Architecture (Implemented)

The Git repository is the `Gicosa2013/` monorepo root; this React + Vite frontend application lives in `frontend/`. It has centralized routing, shared public/auth layouts, responsive navigation, a shared footer, a completed homepage, nine public inner pages, replaceable page content, public Cloudinary image delivery, and a global Tailwind CSS v4 design system.

### Application Flow (Current)

```text
index.html
  └── loads Fontshare Satoshi + Google Fonts Inter
  └── mounts #root and loads /src/main.jsx
        └── StrictMode
              └── BrowserRouter (react-router-dom)
                    └── App (src/App.jsx)
                          └── MemberProfileProvider (wraps Routes; shared across member & admin trees)
                                └── Routes
                                      ├── MainLayout
                                      │     ├── Navbar
                                      │     ├── `/` → HomePage
                                      │     ├── `/about` → AboutPage
                                      │     ├── `/members` → MembersPage
                                      │     ├── `/executives` → ExecutivesPage
                                      │     ├── `/gallery` → GalleryPage
                                      │     ├── `/news` → NewsPage
                                      │     ├── `/impact` → ImpactPage
                                      │     ├── `/businesses` → BusinessesPage
                                      │     ├── `/donate` → DonatePage
                                      │     ├── `/contact` → ContactPage
                                      │     └── Footer
                                      ├── AuthLayout
                                      │     ├── `/login` → LoginPage
                                      │     └── `/register` → RegisterPage
                                      ├── DashboardLayout
                                      │     ├── `/dashboard` → DashboardPage
                                      │     ├── `/dashboard/profile` and `/dashboard/profile/:section` → MemberProfilePage
                                      │     ├── `/dashboard/settings` → AccountSettingsPage
                                      │     ├── `/dashboard/settings/notifications` → NotificationPreferencesPage
                                      │     ├── `/dashboard/notifications` → MemberNotificationsPage
                                      │     ├── `/dashboard/skills` → ProfessionalModulesPage (`kind="skills"`)
                                      │     ├── `/dashboard/services` → ProfessionalModulesPage (`kind="services"`)
                                      │     ├── `/dashboard/businesses` → ProfessionalModulesPage (`kind="businesses"`)
                                      │     ├── `/dashboard/opportunities` → OpportunitiesPage
                                      │     ├── `/dashboard/mentorship` → MentorshipPage
                                      │     ├── `/dashboard/community` → CommunitySupportPage
                                      │     ├── `/dashboard/directory` → MemberDirectoryPage
                                      │     ├── `/dashboard/directory/:memberId` → DirectoryProfileUnavailablePage
                                      │     ├── `/dashboard/events` → MemberEventsPage
                                      │     ├── `/dashboard/events/:eventId` → MemberEventDetailPage
                                      │     ├── `/dashboard/announcements` → MemberAnnouncementsPage
                                      │     └── `/dashboard/announcements/:announcementId` → MemberAnnouncementDetailPage
                                      ├── `/admin` wrapped in RoleGuard (ADMIN_PORTAL_ALLOWED_ROLES) → AdminLayout
                                      │     ├── index (`/admin`) → AdminOverviewPage
                                      │     ├── `members` → AdminMembersPage
                                      │     ├── `members/:memberId` → AdminMemberDetailPage
                                      │     ├── `events` → AdminEventsPage
                                      │     ├── `announcements` → AdminAnnouncementsPage
                                      │     ├── `communications` → AdminCommunicationsPage
                                      │     ├── `reports` → AdminReportsPage
                                      │     ├── `settings` → AdminSettingsPage
                                      │     └── RoleGuard (SUPER_ADMIN_ALLOWED_ROLES, embedded)
                                      │           └── `super-admin` (`/admin/super-admin`) → SuperAdminManagementPage
                                      └── Fallback "*" route
                                            └── PlaceholderPage (isNotFound=true)
```

Global CSS enters through `src/main.jsx` importing `src/index.css`, which imports `tailwindcss` and `src/styles/tokens.css`.

### Frontend Directory Structure (Relative to `frontend/`)

```text
.
├── AGENTS.md
├── PROJECT_STATUS.md
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── docs/                          # Project knowledge base (this directory)
└── src/
    ├── assets/
    │   ├── icons/.gitkeep         # Reserved for custom SVGs/icons
    │   └── images/.gitkeep        # Reserved for local images
    ├── components/
    │   ├── common/                # Cloudinary image and reusable inner-page blocks
    │   ├── admin/                 # AdminMemberEditForm, MemberStatusConfirmModal, AdminEventForm, AdminAnnouncementForm, AdminCommunicationForm, CommunicationPreviewModal (+ content badges/modals)
    │   ├── auth/                  # AuthPageCard, AuthField, RoleGuard, DemoRoleSwitcher
    │   ├── layout/                # MainLayout, AuthLayout, DashboardLayout, AdminLayout, Footer
    │   ├── member/                # MemberProfileContext (single shared store: profile, modules, role/admin roster, events, announcements, communications, notifications, preferences, settings, activity)
    │   ├── home/                  # Homepage-only sections
    │   └── navigation/            # Navbar, BrandLink
    ├── data/
    │   ├── routes.js              # Route metadata (public, auth, dashboard, admin)
    │   ├── roles.js               # Role constants, metadata, demo switcher flag
    │   ├── adminDashboard.js      # Fictional admin notifications, quick actions, activity, demo users
    │   ├── adminMembers.js        # Unified 12-record fictional admin member dataset + allowlist
    │   ├── events.js              # Fictional events dataset (7 records), statuses, categories, presets, allowlist
    │   ├── announcements.js       # Fictional announcements dataset (6 records), statuses, priorities, categories, allowlist
    │   ├── communications.js      # M14 simulated communications dataset (6 seeds), statuses, channels, audiences, priorities, categories, allowlist
    │   ├── notifications.js       # M14 member notification seeds, default 4×5 preferences, preference channel/category metadata
    │   ├── adminSettings.js       # M14 DEFAULT_ADMIN_SETTINGS (16 fields), editable allowlist, boolean fields
    │   ├── navigation.js          # Primary and footer navigation data
    │   ├── memberDirectory.js     # Fictional member directory dataset
    │   ├── innerPages.js          # Replaceable copy and pending states for inner pages
    │   ├── cloudinary.js          # Cloud name and URL transformation helper
    │   ├── images.js              # Centralized image references
    │   └── siteConfig.js          # Site identity, footer copy, fallback copy
    ├── hooks/
    │   └── useDocumentTitle.js    # Shared page-title hook (appends ` | GICOSA`)
    ├── pages/                     # Public/auth/member screens (incl. MemberNotificationsPage, NotificationPreferencesPage) + AccessDeniedPage + pages/admin/
    ├── styles/
    │   ├── .gitkeep
    │   └── tokens.css             # Tailwind v4 @theme static tokens + :root vars
    ├── utils/
    │   ├── adminMemberHelpers.js     # Search, filters, stats, validation, completion labels
    │   ├── memberDirectoryPrivacy.js # Safe allowlisted directory projection
    │   ├── roleAccess.js             # Fail-closed RBAC & mutation policy helpers
    │   ├── communicationHelpers.js   # M14 comm allowlist/validation/lifecycle/stats/audience + notification visibility & sector bridge
    │   ├── reportHelpers.js          # M14 pure report builders, date-range filter, RFC 4180 CSV builder & Blob download
    │   └── adminSettingsHelpers.js   # M14 settings patch allowlist, validation & http(s) URL guard
    ├── App.jsx                    # Route table
    ├── main.jsx                   # React root + BrowserRouter + global CSS import
    └── index.css                  # Tailwind import, @layer base, @layer components
```

## 2. Entry Points & Configuration Files

| File | Responsibility | Status |
| --- | --- | --- |
| `index.html` | HTML5 shell, page `<title>`, Fontshare Satoshi & Google Fonts Inter `<link>` tags, `#root` container | Implemented & Verified |
| `vite.config.js` | Registers `@vitejs/plugin-react` and `@tailwindcss/vite` | Implemented & Verified |
| `package.json` | Defines package name (`gicosa2013-frontend`), `"type": "module"`, scripts (`dev`, `build`, `preview`), dependencies | Implemented & Verified |
| `src/main.jsx` | Renders `<App />` inside `<StrictMode>` and `<BrowserRouter>`, imports `src/index.css` | Implemented & Verified |
| `src/App.jsx` | Wraps `<Routes>` in `MemberProfileProvider`; maps public/auth/dashboard/admin routes (with `RoleGuard` on `/admin` and nested `/admin/super-admin`) and defines `*` fallback | Implemented & Verified |
| `.gitignore` | Excludes `node_modules/`, `dist/`, `dist-ssr/`, `.env*`, keys, logs, editor/OS artifacts | Implemented & Verified |

## 3. Routing Configuration (Current)

Defined in `src/data/routes.js`:

```js
export const APP_ROUTES = [
  { path: '/', label: 'Home', title: 'Home' },
  { path: '/about', label: 'About', title: 'About' },
  { path: '/members', label: 'Members', title: 'Members' },
  { path: '/executives', label: 'Executives', title: 'Executives' },
  { path: '/gallery', label: 'Gallery', title: 'Gallery' },
  { path: '/news', label: 'News', title: 'News' },
  { path: '/impact', label: 'Impact', title: 'Impact' },
  { path: '/businesses', label: 'Businesses', title: 'Businesses' },
  { path: '/donate', label: 'Donate', title: 'Donate' },
  { path: '/contact', label: 'Contact', title: 'Contact' },
  { path: '/login', label: 'Login', title: 'Login' },
  { path: '/register', label: 'Register', title: 'Register' },
];
```

- `/` renders `HomePage`; the nine public inner routes map to their dedicated page components through `PUBLIC_PAGE_COMPONENTS` in `src/App.jsx`.
- `/login` and `/register` render dedicated `LoginPage` and `RegisterPage` components inside `AuthLayout`.
- `MemberProfileProvider` wraps `<Routes>` in `src/App.jsx`, so `DashboardLayout` routes and `AdminLayout` routes share the **same** context instance during SPA navigation (full page reloads reinitialize state). `/dashboard`, `/dashboard/profile`, `/dashboard/profile/:section`, and `/dashboard/settings` render dedicated member-dashboard components inside `DashboardLayout`.
- `/dashboard/directory` renders a privacy-projected fictional member directory inside the same dashboard layout/provider. Previews resolve only against currently visible projected members. `/dashboard/directory/:memberId` renders `DirectoryProfileUnavailablePage` (a generic “unavailable or private” state) without looking up or revealing any record.
- Authentication forms validate in the browser only. They do not send requests, create accounts, persist values, or authenticate users. Registration has a frontend-only welcome and onboarding-preview state; successful validation clears password fields and explicitly reports that no account was created. Public registration always assigns `MEMBER` regardless of admin settings.
- `/admin` is guarded by `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES` = `ADMIN`, `SUPER_ADMIN`) and rendered inside `AdminLayout`. It displays M11 sample summary cards (`ADMIN_DEMO_STATS`) plus live statistics/sections derived from `adminMembers` and live quick-action counts/activity; `/admin/super-admin` adds an embedded `RoleGuard` (`SUPER_ADMIN_ALLOWED_ROLES`) around `SuperAdminManagementPage`.
- `/admin/members` and `/admin/members/:memberId` render `AdminMembersPage` and `AdminMemberDetailPage` inside the admin guard/layout. `/admin/members?view=incomplete` initializes the incomplete-profile filter.
- `/admin/events` and `/admin/announcements` render `AdminEventsPage` and `AdminAnnouncementsPage` inside the admin guard/layout.
- Milestone 14 replaces the final three M11 placeholders: `/admin/communications` renders `AdminCommunicationsPage`, `/admin/reports` renders `AdminReportsPage` (metadata label `Reports & Insights` in `src/data/routes.js`), and `/admin/settings` renders `AdminSettingsPage` — all inside the `ADMIN`/`SUPER_ADMIN` `RoleGuard` + `AdminLayout` branch. `AdminSectionPlaceholderPage.jsx` was deleted after M14 because no route imports it.
- `/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, and `/dashboard/announcements/:announcementId` render member-facing views inside `DashboardLayout` backed by shared `MemberProfileContext` state.
- `/dashboard/notifications` renders `MemberNotificationsPage` and `/dashboard/settings/notifications` renders `NotificationPreferencesPage` inside `DashboardLayout` for all three demo roles (`MEMBER`, `ADMIN`, `SUPER_ADMIN`); notification item visibility inside the Notification Centre is further scoped per viewer role/audience/sectors via `isNotificationVisibleToMember`.
- Any unmatched path (`*`) renders `PlaceholderPage` with `isNotFound={true}`.
- Inner pages use `useDocumentTitle`; the placeholder also updates `document.title`.
- Active route state uses React Router `<NavLink>` (`end={route.path === '/'}`).

## 4. Data Organization

- **Current (`src/data/`):**
  - `routes.js` — Route definitions (`path`, `label`, `title`).
  - `navigation.js` — Primary header and footer navigation links.
  - `memberDirectory.js` — Fictional directory records and safe-field current-demo-profile input.
  - `innerPages.js` — Replaceable inner-page copy and explicit empty-state text; no member or association-specific sample records.
  - Authentication field values exist only in component state while the page is mounted; there is no auth storage module or API.
  - `cloudinary.js` — Cloud name, URL validation, and transformation URL helper.
  - `images.js` — Centralized branding and future page image references, including the verified Cloudinary emblem.
  - `siteConfig.js` — Site-wide identity (`GICOSA`) and neutral footer/fallback copy.
- `home.js` — Homepage copy and replaceable content.
- `roles.js` — Role constants, metadata, and demo switcher flag.
- `adminMembers.js` — Single unified fictional admin roster (12 records), `ACCOUNT_STATUSES`, and `EDITABLE_ADMIN_MEMBER_FIELDS` allowlist.
- `events.js` — Fictional events dataset (7 records), `EVENT_STATUSES`, `EVENT_CATEGORIES`, `EVENT_DEMO_IMAGE_PRESETS`, and `EDITABLE_EVENT_FIELDS`.
- `announcements.js` — Fictional announcements dataset (6 records), `ANNOUNCEMENT_STATUSES`, `ANNOUNCEMENT_PRIORITIES`, `ANNOUNCEMENT_CATEGORIES`, and `EDITABLE_ANNOUNCEMENT_FIELDS`.
- `communications.js` — Milestone 14 fictional communications dataset (6 seeds: 2 `DRAFT`, 1 `SCHEDULED`, 2 `SENT`, 1 `FAILED`), `COMMUNICATION_STATUSES`, `COMMUNICATION_CHANNELS` (all `simulated: true`), `COMMUNICATION_AUDIENCES` (`ALL_MEMBERS`, `ACTIVE_MEMBERS`, `ADMINISTRATORS`, `BY_SECTOR`), `COMMUNICATION_PRIORITIES`, `COMMUNICATION_CATEGORIES`, and `EDITABLE_COMMUNICATION_FIELDS` (8 fields).
- `notifications.js` — Milestone 14 member notification seeds (`INITIAL_MEMBER_NOTIFICATIONS`, 6 records), `DEFAULT_NOTIFICATION_PREFERENCES` (4 channels + 5 categories), `NOTIFICATION_PREFERENCE_CHANNELS`, `NOTIFICATION_PREFERENCE_CATEGORIES`, and `NOTIFICATION_FILTER_CATEGORIES`.
- `adminSettings.js` — Milestone 14 `DEFAULT_ADMIN_SETTINGS` (16 fields, placeholder-only contact values), `EDITABLE_ADMIN_SETTINGS_FIELDS`, and `ADMIN_SETTINGS_BOOLEAN_FIELDS`.
- `src/utils/roleAccess.js` — Fail-closed RBAC and promotion/revocation policy helpers (`canAccessAdminPortal` unchanged).
- `src/utils/adminMemberHelpers.js` — Pure search, compose filters, stats, field labels, and validation helpers built on the shared `calculateProfileCompletion` utility.
- `src/utils/eventHelpers.js` — Pure visibility, timing classification, URL check, stats, filtering, formatting, and validation helpers for events.
- `src/utils/announcementHelpers.js` — Pure visibility, priority sorting, stats, filtering, formatting, and validation helpers for announcements.
- `src/utils/memberDirectoryPrivacy.js` — Reusable visibility guard and allowlisted directory projection.
- `src/utils/communicationHelpers.js` — Milestone 14 communication allowlisting (`pickCommunicationFields`), validation (`validateCommunicationForm` with future `scheduledFor` check and sector membership), status transition guards, audience filtering/preview/counts (`getAudienceMembers`, `getAudiencePreview`, `calculateAudienceCount`, `getAudienceSectors`), stats/search filters, `getViewerSectors` sector-schema bridge, and `isNotificationVisibleToMember` / `countUnreadNotifications` / `filterMemberNotifications`.
- `src/utils/reportHelpers.js` — Pure report builders (`buildMembershipReport`, `buildEventsReport`, `buildAnnouncementsReport`, `buildCommunicationsReport`), inclusive `filterItemsByDateRange`, RFC 4180 `escapeCsvCell` / `buildCsvString`, and Blob-based `downloadCsvFile`.
- `src/utils/adminSettingsHelpers.js` — `pickAdminSettingsPatch` allowlist, `validateAdminSettings`, and `isSafeHttpUrl` (`http:`/`https:` protocol check).
- **Shared state (`src/components/member/MemberProfileContext.jsx`):** single React context for profile, community modules, demo `currentRole`, `adminUsers`, `adminMembers`, `events`, `announcements`, `communications`, `memberNotifications`, `notificationPreferences`, `adminSettings`, and `adminActivity`. All M14 admin mutations and `logReportExport` require `canAccessAdminPortal(currentRole)`, apply allowlists/validation/lifecycle guards inside context, and prepend entries to `adminActivity`. Legacy `notifications`/`setNotifications` state was removed in M14.

### Image Delivery

- Render the official emblem via `IMAGES.branding.emblem` from `src/data/images.js` and `CloudinaryImage` from `src/components/common/CloudinaryImage.jsx`.
- The verified asset is the Cloudinary Secure URL `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`; the helper and image library are the only configuration source.
- The former local file `src/assets/images/gicosa.jpg` has been removed. Components must not import it; the Cloudinary component supports a visible fallback when image delivery fails.

## 5. Styling Architecture

- **CSS-first Tailwind CSS v4** integrated via `@tailwindcss/vite` (no `tailwind.config.js`).
- `src/index.css` imports:
  1. `@import "tailwindcss";`
  2. `@import "./styles/tokens.css";` (uses `@theme static` so tokens always emit to `:root` plus utility classes)
  3. `@layer base` (box sizing, smooth scroll, body defaults, headings, media, links, buttons/inputs, `::selection`)
  4. `@layer components` (minimal reusable layout, typography, button, and glass utilities)
- See [docs/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for the full token inventory and verification status.

## 6. Dependency Responsibilities

| Dependency | Purpose |
| --- | --- |
| `react` / `react-dom` | UI rendering and component lifecycle |
| `react-router-dom` | Client-side SPA routing (`BrowserRouter`, `Routes`, `Route`, `NavLink`) |
| `lucide-react` | Accessible decorative and interface icons across shared and page-specific components |
| `vite` | Dev server, HMR, ESM bundling, production build into `dist/` |
| `@vitejs/plugin-react` | React Fast Refresh and JSX transform |
| `tailwindcss` / `@tailwindcss/vite` | Tailwind CSS v4 compilation inside Vite pipeline |

## 7. Current Shared Components and Future Work

### Implemented Layout Shells (`src/components/layout/`)

1. **Public Site Layout (`MainLayout`):** Fixed `96px` `Navbar`, `<Outlet />` content area, and responsive `Footer`. Used by `/`, `/about`, `/members`, `/executives`, `/gallery`, `/news`, `/impact`, `/businesses`, `/donate`, and `/contact`.
2. **Standalone Auth Layout (`AuthLayout`):** Minimal light-gray canvas with floating `Back to Home` pill and ambient blurred glow — no global navbar or footer. Used by `/login` and `/register`.

### Implemented Navigation Components (`src/components/navigation/`)

- `Navbar` — fixed `96px` header, scroll state, desktop navigation, mobile drawer, Escape handling, body scroll lock, and active link state.
- `BrandLink` — replaceable neutral association brand lockup reused by the header and footer.

### Implemented Page Components

- `src/pages/` contains dedicated components for all nine public inner routes.
- `MemberDirectoryPage.jsx` implements the dashboard directory, search, combined filters, responsive layouts, load-more and profile preview.
- `LoginPage.jsx` and `RegisterPage.jsx` are the two auth screens registered under `AuthLayout`.
- `src/components/auth/AuthPageCard.jsx` shares the auth card shell; `AuthField.jsx` supplies labeled inputs, associated hints/errors, and the password visibility toggle.
- `src/components/common/` contains `InnerPageHero`, `SectionHeading`, `InfoCard`, `EmptyState`, `PendingSearch`, and `CloudinaryImage`.
- `src/components/admin/AdminMemberEditForm.jsx` provides allowlisted admin profile editing with inline validation; `src/components/admin/MemberStatusConfirmModal.jsx` handles suspend/reactivate confirmation from both roster and detail pages.
- `src/pages/admin/AdminMembersPage.jsx`, `AdminMemberDetailPage.jsx`, and `AdminOverviewPage.jsx` consume `adminMembers` and `adminActivity` from `MemberProfileContext` so statistics, recent registrations, and activity stay synchronized with simulated admin edits and status changes.
- Milestone 14 admin pages/components: `src/pages/admin/AdminCommunicationsPage.jsx` (summary cards, search/filters, responsive table/cards, inline details, confirmation flows) uses `src/components/admin/AdminCommunicationForm.jsx` and `CommunicationPreviewModal.jsx`; `src/pages/admin/AdminReportsPage.jsx` renders four derived report sections with CSS bars and filtered CSV exports; `src/pages/admin/AdminSettingsPage.jsx` renders ARIA tabs, validated settings forms, and filterable `adminActivity` history. All consume `MemberProfileContext`.
- Milestone 14 member pages: `src/pages/MemberNotificationsPage.jsx` (viewer-scoped notification list, unread counts, mark one/all read, expandable details, category/read filters) and `src/pages/NotificationPreferencesPage.jsx` (4-channel × 5-category preferences form). `AccountSettingsPage.jsx` displays a read-only live summary of `notificationPreferences` and links to `/dashboard/settings/notifications`; `DashboardLayout.jsx` renders Notifications (with live unread badge) and Notification Preferences links; `DashboardPage.jsx` and `AdminOverviewPage.jsx` link into the new routes; `AdminLayout.jsx` adds Communications, Reports & Insights, and Settings nav items plus bell-popover footer links.
- `AdminSectionPlaceholderPage.jsx` no longer exists (deleted in Milestone 14). `PlaceholderPage.jsx` remains only for unmatched `*` routes (and unimplemented route fallbacks).
- `src/data/innerPages.js` holds public-page copy; public `/members` remains a placeholder until verified membership content is supplied. The separate member-platform directory uses clearly labelled fictional data.
- The About page uses the already verified emblem from `IMAGES.branding.emblem`; other missing inner-page media is represented by an empty state. The shared header and footer also use this centralized emblem.
- Auth pages reuse `BrandLink`'s inverse color variant and `IMAGES.branding.emblem`; they do not add image or design-token configuration.

### Remaining Architecture Work

- `src/components/common/` — Add new reusable primitives only when required by an approved feature; avoid duplicating the existing inner-page building blocks.
- `src/components/layout/` — `MainLayout`, `AuthLayout`, `Footer`, page container wrappers.
- `src/components/navigation/` — `Navbar`, desktop nav list, mobile drawer/menu toggle.
- Authentication backend, account lifecycle, password recovery, email verification, and any session management are not implemented.
- Directory filtering is frontend-only demonstration behavior, not an access-control boundary. Private data must be filtered and authorized by a future backend before transmission.
- `src/hooks/` — Add reusable hooks only when required; `useDocumentTitle.js` already serves public pages.
- `src/utils/` — Pure helpers (e.g., clipboard copy, formatting, class merging if needed).

### How to Introduce New Pages

1. Keep the route definition in `src/data/routes.js` (update metadata if needed).
2. Store replaceable copy/items in a module under `src/data/`.
3. Create the page component in `src/pages/<PageName>Page.jsx` using semantic HTML and existing design tokens/components.
4. Register the component in `src/App.jsx` inside the appropriate layout route (`MainLayout`, `AuthLayout`, `DashboardLayout` inside `MemberProfileProvider`, or `/admin` `RoleGuard` + `AdminLayout`) instead of `PlaceholderPage`.
5. Keep `PlaceholderPage.jsx` for the unknown-route fallback; all other current routes have dedicated page components (or `DirectoryProfileUnavailablePage` for `/dashboard/directory/:memberId`).

### How to Create Reusable Components

1. Verify whether an existing CSS utility (`src/index.css`) or component already covers the need.
2. Create one focused component per file using PascalCase (`SectionHeading.jsx`).
3. Accept content and state via props rather than importing hardcoded association strings inside generic primitives.
4. Keep styling in Tailwind v4 utilities and registered tokens.

### Vercel Deployment

`frontend/vercel.json` rewrites requests to `/index.html` so React Router routes can load directly. This config is picked up only when the Vercel project's Root Directory is set to `frontend/`. The expected Vite settings are install `npm install`, build `npm run build`, output `dist`. The project dashboard settings have not been verified; the live audit found direct-route 404s and an unsuccessful latest Vercel check. See [the live-vs-local deployment audit](../../docs/deployment/live-vs-local-homepage-audit.md) before publishing.
