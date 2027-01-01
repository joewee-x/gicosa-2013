# Project Architecture

This document clearly separates what **currently exists** in the repository from what is **planned** for future milestones.

## 1. Current Architecture (Implemented)

The Git repository is the `Gicosa2013/` monorepo root; this React + Vite frontend application lives in `frontend/`. It has centralized routing, shared public/auth layouts, responsive navigation, a shared footer, a completed homepage, nine public inner pages, replaceable page content, public Cloudinary image delivery, and a global Tailwind CSS v4 design system.

### Application Flow (Current)

```text
index.html
  â””â”€â”€ loads Fontshare Satoshi + Google Fonts Inter
  â””â”€â”€ mounts #root and loads /src/main.jsx
        â””â”€â”€ StrictMode
              â””â”€â”€ BrowserRouter (react-router-dom)
                    â””â”€â”€ App (src/App.jsx)
                          â””â”€â”€ MemberProfileProvider (wraps Routes; shared across member & admin trees)
                                â””â”€â”€ Routes
                                      â”œâ”€â”€ MainLayout
                                      â”‚     â”œâ”€â”€ Navbar
                                      â”‚     â”œâ”€â”€ `/` â†’ HomePage
                                      â”‚     â”œâ”€â”€ `/about` â†’ AboutPage
                                      â”‚     â”œâ”€â”€ `/members` â†’ MembersPage
                                      â”‚     â”œâ”€â”€ `/executives` â†’ ExecutivesPage
                                      â”‚     â”œâ”€â”€ `/gallery` â†’ GalleryPage
|     |-- `/events` -> PublicEventsPage
|     |-- `/events/:eventId` -> PublicEventDetailPage
                                      â”‚     â”œâ”€â”€ `/impact` â†’ ImpactPage
                                      â”‚     â”œâ”€â”€ `/businesses` â†’ BusinessesPage
                                      â”‚     â”œâ”€â”€ `/donate` â†’ DonatePage
                                      â”‚     â”œâ”€â”€ `/contact` â†’ ContactPage
                                      â”‚     â””â”€â”€ Footer
                                      â”œâ”€â”€ AuthLayout
                                      â”‚     â”œâ”€â”€ `/login` â†’ LoginPage
                                      â”‚     â””â”€â”€ `/register` â†’ RegisterPage
                                      â”œâ”€â”€ DashboardLayout
                                      â”‚     â”œâ”€â”€ `/dashboard` â†’ DashboardPage
                                      â”‚     â”œâ”€â”€ `/dashboard/profile` and `/dashboard/profile/:section` â†’ MemberProfilePage
                                      â”‚     â”œâ”€â”€ `/dashboard/settings` â†’ AccountSettingsPage
                                      â”‚     â”œâ”€â”€ `/dashboard/settings/notifications` â†’ NotificationPreferencesPage
                                      â”‚     â”œâ”€â”€ `/dashboard/notifications` â†’ MemberNotificationsPage
                                      â”‚     â”œâ”€â”€ `/dashboard/skills` â†’ ProfessionalModulesPage (`kind="skills"`)
                                      â”‚     â”œâ”€â”€ `/dashboard/services` â†’ ProfessionalModulesPage (`kind="services"`)
                                      â”‚     â”œâ”€â”€ `/dashboard/businesses` â†’ ProfessionalModulesPage (`kind="businesses"`)
                                      â”‚     â”œâ”€â”€ `/dashboard/opportunities` â†’ OpportunitiesPage
                                      â”‚     â”œâ”€â”€ `/dashboard/mentorship` â†’ MentorshipPage
                                      â”‚     â”œâ”€â”€ `/dashboard/community` â†’ CommunitySupportPage
                                      â”‚     â”œâ”€â”€ `/dashboard/directory` â†’ MemberDirectoryPage
                                      â”‚     â”œâ”€â”€ `/dashboard/directory/:memberId` â†’ DirectoryProfileUnavailablePage
                                      â”‚     â”œâ”€â”€ `/dashboard/events` â†’ MemberEventsPage
                                      â”‚     â”œâ”€â”€ `/dashboard/events/:eventId` â†’ MemberEventDetailPage
                                      â”‚     â”œâ”€â”€ `/dashboard/announcements` â†’ MemberAnnouncementsPage
                                      â”‚     â””â”€â”€ `/dashboard/announcements/:announcementId` â†’ MemberAnnouncementDetailPage
                                      â”œâ”€â”€ `/admin` wrapped in RoleGuard (ADMIN_PORTAL_ALLOWED_ROLES) â†’ AdminLayout
                                      â”‚     â”œâ”€â”€ index (`/admin`) â†’ AdminOverviewPage
                                      â”‚     â”œâ”€â”€ `members` â†’ AdminMembersPage
                                      â”‚     â”œâ”€â”€ `members/:memberId` â†’ AdminMemberDetailPage
                                      â”‚     â”œâ”€â”€ `events` â†’ AdminEventsPage
                                      â”‚     â”œâ”€â”€ `announcements` â†’ AdminAnnouncementsPage
                                      â”‚     â”œâ”€â”€ `communications` â†’ AdminCommunicationsPage
                                      â”‚     â”œâ”€â”€ `reports` â†’ AdminReportsPage
                                      â”‚     â”œâ”€â”€ `settings` â†’ AdminSettingsPage
                                      â”‚     â””â”€â”€ RoleGuard (SUPER_ADMIN_ALLOWED_ROLES, embedded)
                                      â”‚           â””â”€â”€ `super-admin` (`/admin/super-admin`) â†’ SuperAdminManagementPage
                                      â””â”€â”€ Fallback "*" route
                                            â””â”€â”€ PlaceholderPage (isNotFound=true)
```

Global CSS enters through `src/main.jsx` importing `src/index.css`, which imports `tailwindcss` and `src/styles/tokens.css`.

### Frontend Directory Structure (Relative to `frontend/`)

```text
.
â”œâ”€â”€ AGENTS.md
â”œâ”€â”€ PROJECT_STATUS.md
â”œâ”€â”€ README.md
â”œâ”€â”€ index.html
â”œâ”€â”€ package.json
â”œâ”€â”€ package-lock.json
â”œâ”€â”€ vite.config.js
â”œâ”€â”€ docs/                          # Project knowledge base (this directory)
â””â”€â”€ src/
    â”œâ”€â”€ assets/
    â”‚   â”œâ”€â”€ icons/.gitkeep         # Reserved for custom SVGs/icons
    â”‚   â””â”€â”€ images/.gitkeep        # Reserved for local images
    â”œâ”€â”€ components/
    â”‚   â”œâ”€â”€ common/                # Cloudinary image and reusable inner-page blocks
    â”‚   â”œâ”€â”€ admin/                 # AdminMemberEditForm, MemberStatusConfirmModal, AdminEventForm, AdminAnnouncementForm, AdminCommunicationForm, CommunicationPreviewModal (+ content badges/modals)
    â”‚   â”œâ”€â”€ auth/                  # AuthPageCard, AuthField, RoleGuard, DemoRoleSwitcher
    â”‚   â”œâ”€â”€ layout/                # MainLayout, AuthLayout, DashboardLayout, AdminLayout, Footer
    â”‚   â”œâ”€â”€ member/                # MemberProfileContext (single shared store: profile, modules, role/admin roster, events, announcements, communications, notifications, preferences, settings, activity)
    â”‚   â”œâ”€â”€ home/                  # Homepage-only sections
    â”‚   â””â”€â”€ navigation/            # Navbar, BrandLink
    â”œâ”€â”€ data/
    â”‚   â”œâ”€â”€ routes.js              # Route metadata (public, auth, dashboard, admin)
    â”‚   â”œâ”€â”€ roles.js               # Role constants, metadata, demo switcher flag
    â”‚   â”œâ”€â”€ adminDashboard.js      # Fictional admin notifications, quick actions, activity, demo users
    â”‚   â”œâ”€â”€ adminMembers.js        # Unified 12-record fictional admin member dataset + allowlist
    â”‚   â”œâ”€â”€ events.js              # Fictional events dataset (7 records), statuses, categories, presets, allowlist, public-surface labels
    â”‚   â”œâ”€â”€ announcements.js       # Fictional announcements dataset (6 records), statuses, priorities, categories, allowlist
    â”‚   â”œâ”€â”€ communications.js      # M14 simulated communications dataset (6 seeds), statuses, channels, audiences, priorities, categories, allowlist
    â”‚   â”œâ”€â”€ notifications.js       # M14 member notification seeds, default 4Ã—5 preferences, preference channel/category metadata
    â”‚   â”œâ”€â”€ adminSettings.js       # M14 DEFAULT_ADMIN_SETTINGS (16 fields), editable allowlist, boolean fields
    â”‚   â”œâ”€â”€ navigation.js          # Primary and footer navigation data
    â”‚   â”œâ”€â”€ memberDirectory.js     # Fictional member directory dataset
    â”‚   â”œâ”€â”€ innerPages.js          # Replaceable copy and pending states for inner pages
    â”‚   â”œâ”€â”€ cloudinary.js          # Cloud name and URL transformation helper
    â”‚   â”œâ”€â”€ images.js              # Centralized image references
    â”‚   â””â”€â”€ siteConfig.js          # Site identity, footer copy, fallback copy
    â”œâ”€â”€ hooks/
    â”‚   â””â”€â”€ useDocumentTitle.js    # Shared page-title hook (appends ` | GICOSA`)
    â”œâ”€â”€ pages/                     # Public/auth/member screens (incl. MemberNotificationsPage, NotificationPreferencesPage) + AccessDeniedPage + pages/admin/
    â”œâ”€â”€ styles/
    â”‚   â”œâ”€â”€ .gitkeep
    â”‚   â””â”€â”€ tokens.css             # Tailwind v4 @theme static tokens + :root vars
    â”œâ”€â”€ utils/
    â”‚   â”œâ”€â”€ adminMemberHelpers.js     # Search, filters, stats, validation, completion labels
    â”‚   â”œâ”€â”€ memberDirectoryPrivacy.js # Safe allowlisted directory projection
    â”‚   â”œâ”€â”€ roleAccess.js             # Fail-closed RBAC & mutation policy helpers
    â”‚   â”œâ”€â”€ communicationHelpers.js   # M14 comm allowlist/validation/lifecycle/stats/audience + notification visibility & sector bridge
    â”‚   â”œâ”€â”€ reportHelpers.js          # M14 pure report builders, date-range filter, RFC 4180 CSV builder & Blob download
    â”‚   â””â”€â”€ adminSettingsHelpers.js   # M14 settings patch allowlist, validation & http(s) URL guard
    â”œâ”€â”€ App.jsx                    # Route table
    â”œâ”€â”€ main.jsx                   # React root + BrowserRouter + global CSS import
    â””â”€â”€ index.css                  # Tailwind import, @layer base, @layer components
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
  { path: '/events', label: 'Events', title: 'Events' },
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
- Member profile images use `profile.profileImage` as shared metadata (`url`, `publicId`, `updatedAt`), with `photoPreview` retained only for compatibility. `MemberProfileContext.updateProfileImage` updates matching fictional admin-member records, while `ProfileAvatar` renders dashboard, directory, admin and executive appearances consistently.
- `/members` and `/dashboard/directory` share `MemberDirectoryPage` and one privacy-projected fictional member dataset. Both display the same persisted daily Featured Profiles selection. Previews resolve only against currently visible projected members. `/dashboard/directory/:memberId` renders `DirectoryProfileUnavailablePage` (a generic private/unavailable state) without looking up or revealing any record.
- Authentication forms validate in the browser only. They do not send requests, create real accounts, persist values, or authenticate users. Successful demo registration updates `MemberProfileContext`, assigns `MEMBER` in demo state and redirects directly to `/dashboard/profile`; it does not show a welcome or onboarding intermediate. Education/support/privacy remain profile-edit sections.
- Successful demo login redirects immediately to `/dashboard`. The dashboard layout uses a fixed desktop sidebar and sticky header/mobile navigation. Primary mobile/desktop navigation order is Overview, Member Directory, My Skills, My Business, Services Offered, Events; remaining member tools stay in the secondary desktop section and dashboard quick access.
- `/admin` is guarded by `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES` = `ADMIN`, `SUPER_ADMIN`) and rendered inside `AdminLayout`. It displays M11 sample summary cards (`ADMIN_DEMO_STATS`) plus live statistics/sections derived from `adminMembers` and live quick-action counts/activity; `/admin/super-admin` adds an embedded `RoleGuard` (`SUPER_ADMIN_ALLOWED_ROLES`) around `SuperAdminManagementPage`.
- `/admin/members` and `/admin/members/:memberId` render `AdminMembersPage` and `AdminMemberDetailPage` inside the admin guard/layout. `/admin/members?view=incomplete` initializes the incomplete-profile filter.
- `/admin/events` and `/admin/announcements` render `AdminEventsPage` and `AdminAnnouncementsPage` inside the admin guard/layout.
- `/admin/executives` renders `AdminExecutivesPage` inside an additional SUPER_ADMIN `RoleGuard`. `/executives` reads the same `executiveAppointments` context state and renders only published active appointments.
- Milestone 14 replaces the final three M11 placeholders: `/admin/communications` renders `AdminCommunicationsPage`, `/admin/reports` renders `AdminReportsPage` (metadata label `Reports & Insights` in `src/data/routes.js`), and `/admin/settings` renders `AdminSettingsPage` â€” all inside the `ADMIN`/`SUPER_ADMIN` `RoleGuard` + `AdminLayout` branch. `AdminSectionPlaceholderPage.jsx` was deleted after M14 because no route imports it.
- `/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, and `/dashboard/announcements/:announcementId` render member-facing views inside `DashboardLayout` backed by shared `MemberProfileContext` state.
- /events renders PublicEventsPage and /events/:eventId renders PublicEventDetailPage inside MainLayout; the former /news route client-redirects to /events.
- `/dashboard/notifications` renders `MemberNotificationsPage` and `/dashboard/settings/notifications` renders `NotificationPreferencesPage` inside `DashboardLayout` for all three demo roles (`MEMBER`, `ADMIN`, `SUPER_ADMIN`); notification item visibility inside the Notification Centre is further scoped per viewer role/audience/sectors via `isNotificationVisibleToMember`.
- Any unmatched path (`*`) renders `PlaceholderPage` with `isNotFound={true}`.
- Inner pages use `useDocumentTitle`, which appends the configured site name. Callers pass the page title without a brand suffix so the rendered document title contains exactly one `| GICOSA`.
- Active route state uses React Router `<NavLink>` (`end={route.path === '/'}`).

## 4. Data Organization

- **Current (`src/data/`):**
  - `routes.js` â€” Route definitions (`path`, `label`, `title`).
  - `navigation.js` â€” Primary header and footer navigation links.
  - `memberDirectory.js` â€” Fictional directory records and safe-field current-demo-profile input.
  - `innerPages.js` â€” Replaceable inner-page copy and explicit empty-state text; no member or association-specific sample records.
  - Authentication field values exist only in component state while the page is mounted; there is no auth storage module or API.
  - `cloudinary.js` â€” Cloud name, URL validation, and transformation URL helper.
  - `images.js` â€” Centralized branding and future page image references, including the verified Cloudinary emblem.
  - `siteConfig.js` â€” Site-wide identity (`GICOSA`) and neutral footer/fallback copy.
- `home.js` â€” Homepage copy and replaceable content.
- `roles.js` â€” Role constants, metadata, and demo switcher flag.
- `adminMembers.js` â€” Single unified fictional admin roster (12 records), `ACCOUNT_STATUSES`, and `EDITABLE_ADMIN_MEMBER_FIELDS` allowlist.
- `events.js` â€” Fictional events dataset (7 records), `EVENT_STATUSES`, `EVENT_CATEGORIES`, `EVENT_DEMO_IMAGE_PRESETS`, and `EDITABLE_EVENT_FIELDS`.
- `announcements.js` â€” Fictional announcements dataset (6 records), `ANNOUNCEMENT_STATUSES`, `ANNOUNCEMENT_PRIORITIES`, `ANNOUNCEMENT_CATEGORIES`, and `EDITABLE_ANNOUNCEMENT_FIELDS`.
- `communications.js` â€” Milestone 14 fictional communications dataset (6 seeds: 2 `DRAFT`, 1 `SCHEDULED`, 2 `SENT`, 1 `FAILED`), `COMMUNICATION_STATUSES`, `COMMUNICATION_CHANNELS` (all `simulated: true`), `COMMUNICATION_AUDIENCES` (`ALL_MEMBERS`, `ACTIVE_MEMBERS`, `ADMINISTRATORS`, `BY_SECTOR`), `COMMUNICATION_PRIORITIES`, `COMMUNICATION_CATEGORIES`, and `EDITABLE_COMMUNICATION_FIELDS` (8 fields).
- `notifications.js` â€” Milestone 14 member notification seeds (`INITIAL_MEMBER_NOTIFICATIONS`, 6 records), `DEFAULT_NOTIFICATION_PREFERENCES` (4 channels + 5 categories), `NOTIFICATION_PREFERENCE_CHANNELS`, `NOTIFICATION_PREFERENCE_CATEGORIES`, and `NOTIFICATION_FILTER_CATEGORIES`.
- `adminSettings.js` â€” Milestone 14 `DEFAULT_ADMIN_SETTINGS` (16 fields, placeholder-only contact values), `EDITABLE_ADMIN_SETTINGS_FIELDS`, and `ADMIN_SETTINGS_BOOLEAN_FIELDS`.
- `src/utils/roleAccess.js` â€” Fail-closed RBAC and promotion/revocation policy helpers (`canAccessAdminPortal` unchanged).
- `src/utils/adminMemberHelpers.js` â€” Pure search, compose filters, stats, field labels, and validation helpers built on the shared `calculateProfileCompletion` utility.
- `src/utils/eventHelpers.js` â€” Pure visibility, timing classification, URL check, stats, filtering, formatting, and validation helpers for events.
- Public event surfaces (/events, /events/:eventId, and the homepage Upcoming Gatherings section) consume the same shared events state as the member/admin portals through isEventVisibleToPublic, getPublicUpcomingEvents, and getPublicPastEvents: drafts never render publicly, and demo records render with explicit Demo Data labelling. The public spotlight uses selectPublicFeaturedEvent (verified upcoming published Hangout first; otherwise the featured-flagged upcoming record such as the yearly reunion; otherwise the earliest upcoming event).
- Public event UI lives in src/pages/PublicEventsPage.jsx, src/pages/PublicEventDetailPage.jsx, and src/components/common/PublicEventCard.jsx, reusing EventCoverImage plus the shared badge, hero, heading, and empty-state primitives.
- `src/utils/announcementHelpers.js` â€” Pure visibility, priority sorting, stats, filtering, formatting, and validation helpers for announcements.
- `src/utils/memberDirectoryPrivacy.js` â€” Reusable visibility guard and allowlisted directory projection.
- `src/utils/communicationHelpers.js` â€” Milestone 14 communication allowlisting (`pickCommunicationFields`), validation (`validateCommunicationForm` with future `scheduledFor` check and sector membership), status transition guards, audience filtering/preview/counts (`getAudienceMembers`, `getAudiencePreview`, `calculateAudienceCount`, `getAudienceSectors`), stats/search filters, `getViewerSectors` sector-schema bridge, and `isNotificationVisibleToMember` / `countUnreadNotifications` / `filterMemberNotifications`.
- `src/utils/reportHelpers.js` â€” Pure report builders (`buildMembershipReport`, `buildEventsReport`, `buildAnnouncementsReport`, `buildCommunicationsReport`), inclusive `filterItemsByDateRange`, RFC 4180 `escapeCsvCell` / `buildCsvString`, and Blob-based `downloadCsvFile`.
- `src/utils/adminSettingsHelpers.js` â€” `pickAdminSettingsPatch` allowlist, `validateAdminSettings`, and `isSafeHttpUrl` (`http:`/`https:` protocol check).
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

1. **Public Site Layout (`MainLayout`):** Fixed `96px` `Navbar`, `<Outlet />` content area, and responsive `Footer`. Used by `/`, `/about`, `/members`, `/executives`, `/gallery`, `/events`, `/impact`, `/businesses`, `/donate`, and `/contact`.
2. **Standalone Auth Layout (`AuthLayout`):** Minimal light-gray canvas with floating `Back to Home` pill and ambient blurred glow â€” no global navbar or footer. Used by `/login` and `/register`.

### Implemented Navigation Components (`src/components/navigation/`)

- `Navbar` â€” fixed `96px` header, scroll state, desktop navigation, mobile drawer, Escape handling, body scroll lock, and active link state.
- Public `Navbar` primary links place Members immediately after Home. Desktop and mobile action areas use Registration (`/register`) instead of the former Magazine action.
- `BrandLink` â€” replaceable neutral association brand lockup reused by the header and footer.

### Implemented Page Components

- `src/pages/` contains dedicated components for all nine public inner routes.
- `MemberDirectoryPage.jsx` implements the dashboard directory, search, combined filters, responsive layouts, load-more and profile preview.
- `LoginPage.jsx` and `RegisterPage.jsx` are the two auth screens registered under `AuthLayout`.
- `src/components/auth/AuthPageCard.jsx` shares the auth card shell; `AuthField.jsx` supplies labeled inputs, associated hints/errors, and the password visibility toggle.
- `src/components/common/` contains `InnerPageHero`, `SectionHeading`, `InfoCard`, `EmptyState`, `PendingSearch`, and `CloudinaryImage`.
- `src/components/admin/AdminMemberEditForm.jsx` provides allowlisted admin profile editing with inline validation; `src/components/admin/MemberStatusConfirmModal.jsx` handles suspend/reactivate confirmation from both roster and detail pages.
- `src/pages/admin/AdminMembersPage.jsx`, `AdminMemberDetailPage.jsx`, and `AdminOverviewPage.jsx` consume `adminMembers` and `adminActivity` from `MemberProfileContext` so statistics, recent registrations, and activity stay synchronized with simulated admin edits and status changes.
- Milestone 14 admin pages/components: `src/pages/admin/AdminCommunicationsPage.jsx` (summary cards, search/filters, responsive table/cards, inline details, confirmation flows) uses `src/components/admin/AdminCommunicationForm.jsx` and `CommunicationPreviewModal.jsx`; `src/pages/admin/AdminReportsPage.jsx` renders four derived report sections with CSS bars and filtered CSV exports; `src/pages/admin/AdminSettingsPage.jsx` renders ARIA tabs, validated settings forms, and filterable `adminActivity` history. All consume `MemberProfileContext`.
- Milestone 14 member pages: `src/pages/MemberNotificationsPage.jsx` (viewer-scoped notification list, unread counts, mark one/all read, expandable details, category/read filters) and `src/pages/NotificationPreferencesPage.jsx` (4-channel Ã— 5-category preferences form). `AccountSettingsPage.jsx` displays a read-only live summary of `notificationPreferences` and links to `/dashboard/settings/notifications`; `DashboardLayout.jsx` renders Notifications (with live unread badge) and Notification Preferences links; `DashboardPage.jsx` and `AdminOverviewPage.jsx` link into the new routes; `AdminLayout.jsx` adds Communications, Reports & Insights, and Settings nav items plus bell-popover footer links.
- `AdminSectionPlaceholderPage.jsx` no longer exists (deleted in Milestone 14). `PlaceholderPage.jsx` remains only for unmatched `*` routes (and unimplemented route fallbacks).
- `src/data/innerPages.js` holds public-page copy; public `/members` remains a placeholder until verified membership content is supplied. The separate member-platform directory uses clearly labelled fictional data.
- The About page uses the already verified emblem from `IMAGES.branding.emblem`; other missing inner-page media is represented by an empty state. The shared header and footer also use this centralized emblem.
- Auth pages reuse `BrandLink`'s inverse color variant and `IMAGES.branding.emblem`; they do not add image or design-token configuration.

### Remaining Architecture Work

- `src/components/common/` â€” Add new reusable primitives only when required by an approved feature; avoid duplicating the existing inner-page building blocks.
- `src/components/layout/` â€” `MainLayout`, `AuthLayout`, `Footer`, page container wrappers.
- `src/components/navigation/` â€” `Navbar`, desktop nav list, mobile drawer/menu toggle.
- Authentication backend, account lifecycle, password recovery, email verification, and any session management are not implemented.
- Directory filtering is frontend-only demonstration behavior, not an access-control boundary. Private data must be filtered and authorized by a future backend before transmission.
- `src/hooks/` â€” Add reusable hooks only when required; `useDocumentTitle.js` already serves public pages.
- `src/utils/` â€” Pure helpers (e.g., clipboard copy, formatting, class merging if needed).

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
