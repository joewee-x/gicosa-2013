# Milestone 14 — Communications Centre, Member Notifications, Notification Preferences, Reports & Insights, and Admin Settings

## 1. Milestone Objective

Complete the frontend-only administration and member engagement scope for Milestone 14:

1. **Communications Centre (`/admin/communications`):** overview statistics, message creation, drafts, editing, preview, simulated sending, scheduling, cancellation of scheduled messages, send/delivery history, search and filters, audience preview, and simulated delivery status demonstrations.
2. **Member Notifications (`/dashboard/notifications`):** notification list, derived unread counts, mark one / mark all as read, expandable details view, and category + read-status filters — with strict audience and status privacy.
3. **Notification Preferences (`/dashboard/settings/notifications`):** 4 channels and 5 categories stored in one shared context source.
4. **Reports & Insights (`/admin/reports`):** summaries derived live from existing context datasets (membership status, location, sector/occupation, profile completion, events by status/category, announcements by status/priority, communications by status/channel), per-section filters, and working RFC 4180 CSV export with zero private contact or credential data.
5. **Admin Settings (`/admin/settings`):** general association settings, platform preferences, membership settings, directory privacy defaults, and admin activity history (`adminActivity`) with validated save and confirmed reset-to-defaults.

Everything remains frontend-only in temporary React state. No backend, database, real API integration, real email/SMS/WhatsApp delivery, chart library, test runner, or new npm package was introduced. Public registration still assigns `MEMBER` by default.

## 2. Recovery Findings and Preserved Antigravity Work

### 2.1 State at Recovery

Milestone 14 was started in a prior session by **Google Antigravity**, which stopped mid-milestone. Recovery inspection (before any edits) found:

- **Branch:** `main` at commit `8abfe2d` (`docs: record milestone 13 commit hash`), 6 local commits ahead of `origin/main` (`000cd9f`).
- **Staged files:** `0`. **Git stashes:** `0`.
- **Uncommitted Antigravity changes:**
  - **9 modified tracked source files:** `src/App.jsx`, `src/components/layout/AdminLayout.jsx`, `src/components/layout/DashboardLayout.jsx`, `src/components/member/MemberProfileContext.jsx`, `src/data/adminDashboard.js`, `src/data/routes.js`, `src/pages/AccountSettingsPage.jsx`, `src/pages/DashboardPage.jsx`, and `src/pages/admin/AdminOverviewPage.jsx`.
  - **14 untracked paths** in the working tree; the 13 M14 source modules listed in §6.1 below are Antigravity-created modules and **all 13 were preserved and completed** in the final tree. No Antigravity source module was discarded, and no temporary verification scripts remain inside the repository.
- **Incomplete state at handoff:** Antigravity had scaffolded the datasets, pages, and context actions, but had not finished repairs, integration cleanup, verification, documentation, or commits. Competing legacy notification state (`notifications` / `setNotifications`) and static Account Settings toggles still coexisted with the new `notificationPreferences` state; the M11 placeholder route component (`AdminSectionPlaceholderPage.jsx`) and `ADMIN_PLACEHOLDER_SECTIONS` data were still present; `compactTables` and sector-targeting visibility were not fully wired; and no passing build or browser verification had been recorded for the final state.

### 2.2 Preservation Rules Followed

- No `git reset`, `git checkout --`, `git restore`, `git clean`, `git stash`, rebase, force operation, push, or deploy was performed at any point.
- All Antigravity-created source modules were inspected in place and retained as the foundation of Milestone 14. Legitimate routing, navigation links, seed data structures, and page scaffolding were kept; repairs and hardening were applied on top of them.

## 3. Repairs and Completion Work Performed After Recovery

Building on Antigravity's files, the recovery pass made the following concrete repairs and completions:

1. **Unified notification state (removed competing source):**
   - Removed the legacy M08/M11 static `notifications` / `setNotifications` slice from `MemberProfileContext` and replaced it with `memberNotifications` plus derived, viewer-scoped unread counts.
   - Replaced the static local toggles on `AccountSettingsPage` (`/dashboard/settings`) with a read-only live summary of `notificationPreferences` (`X of 4` channels enabled, `Y of 5` categories enabled) and a direct link to `/dashboard/settings/notifications`. A single source of truth now backs both screens.
2. **Notification privacy and visibility hardening:**
   - Centralized `isNotificationVisibleToMember(notification, currentRole, viewerProfile, viewerSectors)` in `src/utils/communicationHelpers.js`: any record with `status` defined and not `SENT` is hidden; `ADMINISTRATORS` audience is visible only when `canAccessAdminPortal(currentRole)` is true; `BY_SECTOR` requires a non-empty `audienceGroup` contained in the viewer's sectors; `ALL_MEMBERS` and `ACTIVE_MEMBERS` are visible to every role; unknown audiences fail closed (hidden).
   - Wired the same guard into Notification Centre list rendering, category/read filtering (`filterMemberNotifications`), unread counts (`countUnreadNotifications`, `DashboardLayout` badge), and both read-mutation actions (`markNotificationRead`, `markAllNotificationsRead`) so marking all read can never alter notifications invisible to the current role/audience.
3. **Sector schema bridge (`getViewerSectors`):**
   - Found that `profile.employmentSector` stores employment types (e.g. `'Private company'`) while `adminMembers[].employmentSector` stores industry sectors from the 11-sector roster taxonomy (e.g. `'Education'`). A sector broadcast matched against `profile.employmentSector` alone would never match roster industry sectors for the demo viewer.
   - Added `getViewerSectors(viewerProfile, adminMembers)` returning the union of `profile.employmentSector` and the matching roster row's `employmentSector` (matched by `fullName`), and wired it through `MemberNotificationsPage`, `DashboardLayout`, and all context read/filter/unread guards.
4. **Communications context hardening (`MemberProfileContext.jsx`):**
   - Enforced `canAccessAdminPortal(currentRole)` on every admin mutation (`createCommunication`, `updateCommunication`, `sendCommunication`, `scheduleCommunication`, `cancelScheduledCommunication`, `deleteCommunication`, `updateAdminSettings`, `resetAdminSettings`, `logReportExport`).
   - Enforced `EDITABLE_COMMUNICATION_FIELDS` allowlisting via `pickCommunicationFields` (clears `audienceGroup` outside `BY_SECTOR`, protects `id`/`status`/`createdAt`/`sentAt`/`simulatedDelivery`/`isDemo`), lifecycle guards (`canEditCommunication` `DRAFT`-only, `canSendCommunication` `DRAFT`/`SCHEDULED`, `canDeleteCommunication` `DRAFT`-only, `canCancelScheduledCommunication` `SCHEDULED`-only), full enum/sector/future-date validation via `validateCommunicationForm`, `simulatedDelivery` metadata, and `adminActivity` logging under `communication`, `settings`, and `report` categories.
5. **Communications UI completion and repairs:**
   - Completed `AdminCommunicationsPage.jsx` (5 live overview stat cards — Total Messages, Drafts, Sent (Simulated), Scheduled, Failed (Simulated); collapsible composer card opened via `Create Message` or `Edit`; search + status + category filters; desktop table `hidden overflow-x-auto lg:block` and mobile cards `lg:hidden`; inline Details `<section aria-labelledby="comm-detail-heading">` with audience preview and delivery summary, scrolled and focused on open; `Preview` and `Preview & Send (Simulate)` / row `Send (sim)` confirmation via `CommunicationPreviewModal`; scheduling via composer `Schedule (Simulate)` button with future-date validation; cancel-schedule and draft-delete confirmations via `ContentConfirmModal`; feedback banners and empty states).
   - Repaired `AdminCommunicationForm.jsx` and `CommunicationPreviewModal.jsx` with validated enums, conditional required `scheduledFor` (`[name="scheduledFor"]`) and `audienceGroup` (`#comm-sector`), estimated-recipient helper text for `BY_SECTOR` (recipients shown are estimates from the fictional roster, not real deliveries), channel simulation disclaimers, and privacy-safe recipient preview (`fullName`, `accountStatus`, sector/location labels — never email or phone).
   - Added `key={editingId || 'new-communication'}` on `<AdminCommunicationForm>` so switching between create and editing different drafts cleanly remounts local form state.
6. **Reports & Insights (`AdminReportsPage.jsx` and `reportHelpers.js`):**
   - Rewrote `AdminReportsPage.jsx` to render four derived report sections with dependency-free CSS bar charts, global date-range inputs (`#report-from`, `#report-to`) with invalid-range (`from > to`) alert handling, per-section status/category filters, live filtered row counts, and per-section `Export CSV (Filtered)` buttons.
   - Completed `reportHelpers.js` RFC 4180 escaping (`escapeCsvCell`, `buildCsvString` with `\r\n` separators), `downloadCsvFile` (`Blob` MIME `text/csv;charset=utf-8;` + object URL download), and safe column projections (membership CSV exports `completionBreakdown` safe fields, never email/WhatsApp/phone; communications CSV exports metadata/count columns only, never full message bodies).
7. **Admin Settings (`AdminSettingsPage.jsx` and `adminSettingsHelpers.js`):**
   - Repaired `AdminSettingsPage.jsx` tabs (`general`, `platform`, `membership`, `activity`) with ARIA `tablist`/`tab`/`tabpanel` roles, keyboard arrow/Home/End navigation, allowlisted draft state, `validateAdminSettings` checks (email format, `http(s)`-only website URL via `isSafeHttpUrl`, required names/labels, enum checks for `defaultChannel` and `defaultDirectoryVisibility`), first-invalid error focus (delayed `setTimeout(..., 80)` so the target tab renders before focusing), save/reset feedback banners, and confirmed reset via `ContentConfirmModal` (`Confirm Reset`).
   - Added explicit informational-policy labels for `registrationOpen`, default notify flags, `profileCompletionReminders`, and `defaultDirectoryVisibility`.
   - Wired `compactTables` from `adminSettings` to live-drive desktop Communications `<td>` padding (`py-2` compact vs `py-4` comfortable), proving platform settings take visible effect in the admin UI.
8. **Member Notification Centre & Preferences polish:**
   - Completed `MemberNotificationsPage.jsx` (unread count banner, Mark All Read, category filter from `NOTIFICATION_FILTER_CATEGORIES` plus All, read-status filter All/Unread/Read, expandable inline details that auto-mark the item read on open via `markNotificationRead`, explicit per-item `Mark as read` action, empty states).
   - Completed `NotificationPreferencesPage.jsx` with stable input names (`name="channel-*"` and `name="category-*"`), `useEffect` draft sync from `notificationPreferences`, and explicit simulation-only explanations (preferences never trigger real external delivery and never suppress in-app demo notifications from appearing in the Notification Centre).
9. **Navigation, Overview integration, and placeholder cleanup:**
   - Added `Notifications` (with live unread badge `badge: 'unread'`) and `Notification Preferences` to `DASHBOARD_LINKS` in `DashboardLayout` (desktop sidebar + mobile horizontal chip bar), and Notifications / Notification Preferences quick-access cards on `DashboardPage`.
   - Added `Communications`, `Reports & Insights`, and `Settings` to `ADMIN_NAV_ITEMS` and `ROUTE_TITLES` in `AdminLayout`; kept the admin bell popover's static M11 `ADMIN_DEMO_NOTIFICATIONS` sample items explicitly labelled Sample Data while adding footer links to live `/dashboard/notifications` and `/admin/communications`.
   - Added `manage-communications`, `view-reports`, and `admin-settings` quick actions (status `Available`) and `communication`/`settings`/`report` activity-feed icons to `ADMIN_QUICK_ACTIONS` / `AdminOverviewPage`. Kept M11's static `ADMIN_DEMO_STATS` (`148` members, etc.) untouched for M11 regression safety.
   - Updated `src/data/routes.js` with `/dashboard/notifications` and `/dashboard/settings/notifications` and label `Reports & Insights` for `/admin/reports`.
   - Deleted the now-unused M11 `src/pages/admin/AdminSectionPlaceholderPage.jsx` (all six M11 placeholder sections are now implemented across Milestones 12, 13, and 14) and removed `ADMIN_PLACEHOLDER_SECTIONS` from `src/data/adminDashboard.js`.
   - Fixed `AccountSettingsPage` document title from `'Account Settings | GICOSA'` to `'Account Settings'` so `useDocumentTitle` no longer produces `Account Settings | GICOSA | GICOSA`.

## 4. Routes Added or Updated

| Path | Component | Guard / Layout | Role Access | Notes |
| --- | --- | --- | --- | --- |
| `/dashboard/notifications` | `MemberNotificationsPage` | `DashboardLayout` (no extra RoleGuard; open to all 3 roles as members) | `MEMBER`, `ADMIN`, `SUPER_ADMIN` | Visibility filtered by `currentRole`, audience, and `getViewerSectors`. |
| `/dashboard/settings/notifications` | `NotificationPreferencesPage` | `DashboardLayout` (open to all 3 roles) | `MEMBER`, `ADMIN`, `SUPER_ADMIN` | 4 channels × 5 categories, stored in shared `notificationPreferences`. |
| `/admin/communications` | `AdminCommunicationsPage` | `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES`) + `AdminLayout` | `ADMIN`, `SUPER_ADMIN` | Full simulated lifecycle; `MEMBER` sees `AccessDeniedPage`. |
| `/admin/reports` | `AdminReportsPage` | `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES`) + `AdminLayout` | `ADMIN`, `SUPER_ADMIN` | Live derived reports and privacy-safe CSV exports. |
| `/admin/settings` | `AdminSettingsPage` | `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES`) + `AdminLayout` | `ADMIN`, `SUPER_ADMIN` | Both `ADMIN` and `SUPER_ADMIN` may edit and reset settings. |
| `/admin/super-admin` | `SuperAdminManagementPage` | Nested `RoleGuard` (`SUPER_ADMIN_ALLOWED_ROLES`, `embedded`) | `SUPER_ADMIN` only | Unchanged; `ADMIN` receives embedded `AccessDeniedPage`. |
| `/dashboard/settings` | `AccountSettingsPage` | `DashboardLayout` | All 3 roles | Notification section now reads live `notificationPreferences` summary and links to `/dashboard/settings/notifications`; title suffix fixed. |

All previously registered public, auth, member, and admin routes are preserved. `MemberProfileProvider` wraps `<Routes>` in `src/App.jsx`, so member and admin trees share one provider instance during SPA navigation. Full `Page.navigate` / browser reloads reset all context state to seed defaults.

## 5. Data Architecture and State Schema

### 5.1 Single Context Source of Truth

All Milestone 14 state lives inside `MemberProfileProvider` (`src/components/member/MemberProfileContext.jsx`) alongside the existing profile, community module, `adminMembers`, `events`, `announcements`, and `adminActivity` slices. No competing context, Redux store, localStorage, or sessionStorage persistence was added.

#### `communications` (seeded from `INITIAL_DEMO_COMMUNICATIONS` in `src/data/communications.js`)

- 6 seed records: **2 `DRAFT`, 1 `SCHEDULED`, 2 `SENT`, 1 `FAILED`**.
- Record fields: `id`, `title`, `body`, `category` (one of 6 `COMMUNICATION_CATEGORIES`: `General Update`, `Fellowship News`, `Welfare`, `Events`, `Important Notice`, `Emergency Notice`), `priority` (`NORMAL` | `IMPORTANT` | `URGENT`), `audience` (`ALL_MEMBERS` | `ACTIVE_MEMBERS` | `ADMINISTRATORS` | `BY_SECTOR`), `audienceGroup` (sector name only when `BY_SECTOR`, otherwise `''`), `channel` (`IN_APP` | `EMAIL` | `WHATSAPP` | `SMS`), `status` (`DRAFT` | `SCHEDULED` | `SENT` | `FAILED`), `createdAt`, `scheduledFor`, `sentAt`, `simulatedDelivery` (`{ targeted, simulatedDelivered, simulatedFailed, note }` or null), and `isDemo` (`true`).
- `EDITABLE_COMMUNICATION_FIELDS` (8 fields): `title`, `body`, `category`, `priority`, `audience`, `audienceGroup`, `channel`, `scheduledFor`.

#### `memberNotifications` (seeded from `INITIAL_MEMBER_NOTIFICATIONS` in `src/data/notifications.js`)

- 6 seed records: `notif-member-001` (`Important Notice`, `ALL_MEMBERS`, unread), `notif-member-002` (`Events`, `ALL_MEMBERS`, unread), `notif-member-003` (`General Update`, `ALL_MEMBERS`, read), `notif-member-004` (`Welfare`, `ACTIVE_MEMBERS`, unread), `notif-member-005` (`Fellowship News`, `ALL_MEMBERS`, read), and `notif-admin-001` (`Admin Internal: Sample Roster Review Queue`, `Important Notice`, `ADMINISTRATORS`, unread).
- A default `MEMBER` viewer therefore sees **5 visible notifications with 3 initially unread**. `ADMIN` and `SUPER_ADMIN` also see the `ADMINISTRATORS` item.
- Record fields: `id`, `title`, `message`, `category`, `priority`, `audience`, `audienceGroup` (when generated from sector broadcasts), `createdAt` (or `sentAt` timestamp on generated items), `read` (boolean), `sourceLabel`, optional `status` (`SENT` on generated items — any non-`SENT` `status` is hidden by the visibility guard), and `isDemo`.
- `NOTIFICATION_FILTER_CATEGORIES` has 6 filter values matching communication categories (`General Update`, `Events`, `Welfare`, `Fellowship News`, `Important Notice`, `Emergency Notice`).

#### `notificationPreferences` (seeded from `DEFAULT_NOTIFICATION_PREFERENCES`)

- `channels` (4 booleans): `inApp` (`true`), `email` (`true`), `whatsapp` (`false`), `sms` (`false`).
- `categories` (5 booleans): `generalAnnouncements` (`true`), `events` (`true`), `welfare` (`true`), `fellowshipUpdates` (`true`), `importantNotices` (`true`).
- `updateNotificationPreferences(next)` always coerces input to exactly these 4 + 5 boolean keys and returns `{ ok: true, message: 'Notification preferences saved to temporary demo state (no real delivery is controlled).' }`.

#### `adminSettings` (seeded from `DEFAULT_ADMIN_SETTINGS` in `src/data/adminSettings.js`)

- 16 editable fields (`EDITABLE_ADMIN_SETTINGS_FIELDS`):
  - General: `associationName` (`'GICOSA — Set 2013'`), `associationAbbreviation` (`'GICOSA'`), `associationSetLabel` (`'Set 2013'`), `description` (demo placeholder description), `contactEmail` (`'placeholder@example.com'`), `location` (`'Official location pending confirmation'`), `website` (`'https://example.com'`).
  - Platform: `defaultChannel` (`'IN_APP'`), `defaultNotifyInApp` (`true`), `defaultNotifyEmail` (`true`), `defaultNotifyWhatsapp` (`false`), `defaultNotifySms` (`false`), `compactTables` (`false`).
  - Membership & privacy defaults: `defaultDirectoryVisibility` (`'basic'`), `registrationOpen` (`true`), `profileCompletionReminders` (`true`).
- `ADMIN_SETTINGS_BOOLEAN_FIELDS` lists the 7 boolean flags (`defaultNotifyInApp`, `defaultNotifyEmail`, `defaultNotifyWhatsapp`, `defaultNotifySms`, `registrationOpen`, `profileCompletionReminders`, `compactTables`).
- Contact email, website, and location defaults are deliberate non-official placeholders (`example.com` / explicit pending-confirmation text), never invented official GICOSA contact details.

### 5.2 Context Actions Exposed for Milestone 14

| Action | Signature | Guard & Behavior |
| --- | --- | --- |
| `createCommunication` | `(data, action = 'DRAFT')` | `canAccessAdminPortal(currentRole)`; `action` must be in `COMMUNICATION_FORM_ACTIONS` (`DRAFT`, `SCHEDULE`, `SEND`); allowlists fields; validates; sets `status`, `sentAt`/`scheduledFor`, `simulatedDelivery`; creates a `memberNotifications` item **only when `action === 'SEND'` and `channel === 'IN_APP'`**; logs `communication` activity. |
| `updateCommunication` | `(messageId, updates)` | Admin role guard; `DRAFT` status only; partial `pickCommunicationFields` allowlist + validation; preserves protected fields; logs `communication` activity. |
| `sendCommunication` | `(messageId)` | Admin role guard; `DRAFT` or `SCHEDULED` only; re-validates merged record; sets `status: 'SENT'`, `sentAt`, `scheduledFor: ''`, `simulatedDelivery` (`targeted`, `simulatedDelivered: targeted`, `simulatedFailed: 0`); creates notification **only for `IN_APP`**; logs activity. |
| `scheduleCommunication` | `(messageId, scheduledFor)` | Admin role guard; `DRAFT` only; `requireSchedule: true` validation rejects missing, invalid, or non-future date-times (`'Scheduled date and time must be in the future.'`); sets `SCHEDULED`; logs activity. |
| `cancelScheduledCommunication` | `(messageId)` | Admin role guard; `SCHEDULED` only; returns status to `DRAFT` and clears `scheduledFor`; logs activity. |
| `deleteCommunication` | `(messageId)` | Admin role guard; `DRAFT` only; removes record; logs activity. Never deletes `SENT`, `SCHEDULED`, or `FAILED` records. |
| `markNotificationRead` | `(notificationId)` | Marks one notification `read: true` **only if** `isNotificationVisibleToMember(...)` passes for current role/profile/sectors. |
| `markAllNotificationsRead` | `()` | Marks `read: true` **only on notifications visible** to current role/profile/sectors — hidden `ADMINISTRATORS` or other-sector items keep their prior read state. |
| `updateNotificationPreferences` | `(nextPreferences)` | Coerces to exact 4-channel + 5-category boolean shape; stores in `notificationPreferences`. |
| `updateAdminSettings` | `(updates)` | `canAccessAdminPortal(currentRole)` (so **both `ADMIN` and `SUPER_ADMIN`**); `pickAdminSettingsPatch` allowlist; `validateAdminSettings` validation; merges into `adminSettings`; logs `settings` activity. |
| `resetAdminSettings` | `()` | `canAccessAdminPortal(currentRole)` (`ADMIN` and `SUPER_ADMIN`); replaces `adminSettings` with `DEFAULT_ADMIN_SETTINGS`; logs `settings` activity. |
| `logReportExport` | `(reportName, rowCount)` | `canAccessAdminPortal(currentRole)`; appends `adminActivity` entry with `category: 'report'` and fictional row count. |

## 6. Files Created, Modified, and Deleted

### 6.1 Source Files Created (13 — all initiated by Antigravity, preserved and completed in recovery)

1. `frontend/src/data/communications.js` — communication statuses, channels (all marked `simulated: true`), audiences, priorities, categories, `EDITABLE_COMMUNICATION_FIELDS`, and 6 seed records.
2. `frontend/src/data/notifications.js` — 6 seed notifications, default 4×5 notification preferences, preference channel/category metadata, and filter categories.
3. `frontend/src/data/adminSettings.js` — `DEFAULT_ADMIN_SETTINGS` (16 fields, placeholder-safe contact values), `EDITABLE_ADMIN_SETTINGS_FIELDS`, `ADMIN_SETTINGS_BOOLEAN_FIELDS`.
4. `frontend/src/utils/communicationHelpers.js` — allowlist, validation, status transition guards, audience calculation and privacy-safe preview, stats, search/filters, formatting, `getViewerSectors`, `isNotificationVisibleToMember`, `countUnreadNotifications`, `filterMemberNotifications`.
5. `frontend/src/utils/reportHelpers.js` — `buildMembershipReport`, `buildEventsReport`, `buildAnnouncementsReport`, `buildCommunicationsReport`, `filterItemsByDateRange`, `escapeCsvCell`, `buildCsvString`, `downloadCsvFile`.
6. `frontend/src/utils/adminSettingsHelpers.js` — `pickAdminSettingsPatch`, `validateAdminSettings`, `isSafeHttpUrl` (`http:`/`https:` protocols only, rejecting `javascript:`, `data:`, etc.).
7. `frontend/src/components/admin/AdminCommunicationForm.jsx` — controlled message composer with inline errors and action buttons (`Save as Draft` / `Save Draft Changes`, `Schedule (Simulate)`, `Preview`, `Preview & Send (Simulate)`).
8. `frontend/src/components/admin/CommunicationPreviewModal.jsx` — accessible preview modal showing channel/category/priority/audience, estimated recipients, sample target recipients, simulated delivery disclaimer, and optional `Continue to Simulated Send` / `Confirm Simulated Send`.
9. `frontend/src/pages/admin/AdminCommunicationsPage.jsx` — Communications Centre route screen.
10. `frontend/src/pages/admin/AdminReportsPage.jsx` — Reports & Insights route screen.
11. `frontend/src/pages/admin/AdminSettingsPage.jsx` — Admin Settings route screen.
12. `frontend/src/pages/MemberNotificationsPage.jsx` — member/shared Notification Centre route screen.
13. `frontend/src/pages/NotificationPreferencesPage.jsx` — Notification Preferences route screen.

### 6.2 Source Files Modified (9)

1. `frontend/src/App.jsx` — imports and registers `MemberNotificationsPage`, `NotificationPreferencesPage`, `AdminCommunicationsPage`, `AdminReportsPage`, and `AdminSettingsPage` inside their respective layouts/guards (`MemberProfileProvider` wraps `<Routes>`).
2. `frontend/src/components/member/MemberProfileContext.jsx` — adds `communications`, `memberNotifications`, `notificationPreferences`, and `adminSettings` state and the 12 M14 actions above; removes legacy competing `notifications`/`setNotifications`; wires `getViewerSectors` into notification read guards; extends `adminActivity` categories.
3. `frontend/src/components/layout/AdminLayout.jsx` — adds Communications, Reports & Insights, and Settings sidebar/drawer nav items and route titles; keeps sample bell popover labelled as Sample Data with footer links to `/dashboard/notifications` and `/admin/communications`.
4. `frontend/src/components/layout/DashboardLayout.jsx` — adds Notifications (with live unread count badge via `countUnreadNotifications` + `getViewerSectors`) and Notification Preferences to desktop and mobile navigation.
5. `frontend/src/data/adminDashboard.js` — adds three `Available` `ADMIN_QUICK_ACTIONS` entries; removes `ADMIN_PLACEHOLDER_SECTIONS`; leaves M11 `ADMIN_DEMO_STATS` and `ADMIN_DEMO_NOTIFICATIONS` untouched.
6. `frontend/src/data/routes.js` — adds `/dashboard/settings/notifications` and `/dashboard/notifications` metadata; updates `/admin/reports` label to `Reports & Insights`.
7. `frontend/src/pages/AccountSettingsPage.jsx` — replaces static local notification toggles with read-only live `notificationPreferences` summary and link; fixes document title to `'Account Settings'`.
8. `frontend/src/pages/DashboardPage.jsx` — adds Notifications and Notification Preferences quick-access cards.
9. `frontend/src/pages/admin/AdminOverviewPage.jsx` — adds icons for `manage-communications`, `view-reports`, `admin-settings` quick actions and `communication`, `settings`, `report` activity categories; updates quick-actions caption.

### 6.3 Source Files Deleted (1)

- `frontend/src/pages/admin/AdminSectionPlaceholderPage.jsx` — M11 placeholder shell no longer imported by any route (Members in M12, Events & Announcements in M13, Communications/Reports/Settings in M14). Intentional deletion.

### 6.4 Documentation Files Updated or Created (11)

- Updated: root `README.md`, `frontend/AGENTS.md`, `frontend/PROJECT_STATUS.md`, `frontend/README.md`, `frontend/docs/PROJECT_CONTEXT.md`, `frontend/docs/ARCHITECTURE.md`, `frontend/docs/DESIGN_SYSTEM.md`, `frontend/docs/DECISIONS.md`, `frontend/docs/MILESTONE_LOG.md`.
- Created: `frontend/docs/milestones/14-communications-reports-insights-admin-settings.md` (this file).

### 6.5 Files Intentionally Not Changed

- `package.json` and `package-lock.json` — zero dependencies added, removed, or upgraded.
- `frontend/src/utils/roleAccess.js` and `frontend/src/components/auth/RoleGuard.jsx` — untouched and unweakened.
- `src/styles/tokens.css` and `src/index.css` — no new design tokens or global styles added.

## 7. Communications Lifecycle and Delivery Rules

### 7.1 Lifecycle State Machine

| Current Status | Available Row Actions | Transitions Allowed | Notes |
| --- | --- | --- | --- |
| `DRAFT` | Row buttons: `Details`, `Edit`, `Send (sim)`, `Delete` (scheduling is done from the composer `Schedule (Simulate)` button on create or via `Edit` → `Schedule (Simulate)`) | → `SENT` (simulated send, immediately or via `Preview & Send (Simulate)` / row `Send (sim)` confirmation); → `SCHEDULED` (future `scheduledFor` required); → deleted (confirmed modal) | Only `DRAFT` messages can be edited or deleted. Private drafts never create notifications and never appear in member views. |
| `SCHEDULED` | `Details`, `Send (sim)`, `Cancel schedule` | → `SENT` (send now); → `DRAFT` (`Cancel schedule` confirmation) | Scheduled jobs are never automatically executed by a timer; `scheduledFor` is recorded for demonstration. |
| `SENT` | `Details` only | None (terminal in demo UI) | Immutable; `sentAt` and `simulatedDelivery` recorded. Only `IN_APP` sends create member notifications. |
| `FAILED` | `Details` only | None in UI | Seed delivery-failure demonstration (`Failed (sim)` badge, `simulatedDelivery.simulatedFailed` counts); read-only history example. |

### 7.2 Simulated Delivery & Channel Rules

- Every channel (`IN_APP`, `EMAIL`, `WHATSAPP`, `SMS`) is simulated only; labels and banners repeatedly state that no real email, SMS, or WhatsApp message is transmitted.
- **Only `IN_APP` sends create `memberNotifications` records** (`buildNotificationFromCommunication` copies `title`, `body` into `message`, `category`, `priority`, `audience`, `audienceGroup`, `status: 'SENT'`, `read: false`, `sourceLabel` referencing Communications Centre).
- `EMAIL`, `WHATSAPP`, and `SMS` sends compute `targeted` audience counts from `adminMembers` and record `simulatedDelivery` counts only — they never create in-app Notification Centre items.
- Audience targeting (`getAudienceMembers` / `calculateAudienceCount`):
  - `ALL_MEMBERS`: all fictional roster records in `adminMembers` (12 records at seed).
  - `ACTIVE_MEMBERS`: roster records with `accountStatus === 'ACTIVE'`.
  - `ADMINISTRATORS`: roster records with `role` `ADMIN` or `SUPER_ADMIN`.
  - `BY_SECTOR`: roster records with `accountStatus === 'ACTIVE'` **and** `employmentSector === audienceGroup` (empty `audienceGroup` yields 0 recipients).
- `calculateAudienceCount` is `getAudienceMembers(...).length`, so audience estimates and previews always come from the identical filtered list.
- Audience preview (`getAudiencePreview(audience, audienceGroup, adminMembers, limit = 5)`) returns `{ total, remaining, sample }` where each `sample` item contains only safe display fields (`id`, `fullName`, `sector`, `location`, `accountStatus`, `role`) and never emails, phone numbers, or WhatsApp numbers.

## 8. Notification Visibility, Preferences, and Role Restrictions

### 8.1 Visibility Guard (`isNotificationVisibleToMember`)

Applied identically to list rendering, unread badge counts, filters, and mark-read actions:

1. If `notification.status !== undefined` and `notification.status !== 'SENT'`, return `false`.
2. If `audience === 'ADMINISTRATORS'`, return `canAccessAdminPortal(currentRole)` (true for `ADMIN` and `SUPER_ADMIN`, false for `MEMBER` and unknown roles).
3. If `audience === 'BY_SECTOR'`, require non-empty `audienceGroup` and `sectors.includes(audienceGroup)`, where `sectors` is `getViewerSectors(profile, adminMembers)` (union of `profile.employmentSector` and the matching roster member's `employmentSector` by `fullName`).
4. If `audience` is `ALL_MEMBERS` or `ACTIVE_MEMBERS`, return `true` (`ACTIVE_MEMBERS` visibility treats every signed-in demo role as an active member viewer; account-status filtering is applied on `adminMembers` for audience size estimation, not separately re-checked per viewer account at notification read time).
5. All other/unknown audiences return `false` (fail closed).

Because member notifications carry `status: 'SENT'` (or `status` undefined on legacy/announcement seed items), and draft/scheduled messages never generate notification items, private drafts cannot leak into `/dashboard/notifications`.

### 8.2 Notification Preferences Behavior

- `notificationPreferences` stores 4 channel flags and 5 category flags in shared context and is displayed read-only on `AccountSettingsPage` (`/dashboard/settings`).
- Preferences are **simulation flags only**: they do not connect to external delivery services, and they do **not** filter or hide items inside `/dashboard/notifications` (in-app demo broadcasts always appear in the Notification Centre so simulated sends remain demonstrable; the preferences page states this explicitly).
- `adminSettings` default notify flags are likewise informational defaults and never overwrite a member's saved `notificationPreferences`.

### 8.3 Role Restrictions Matrix

| Capability | `MEMBER` | `ADMIN` | `SUPER_ADMIN` |
| --- | --- | --- | --- |
| Access `/dashboard` and member pages | Yes | Yes | Yes |
| Access `/dashboard/notifications` and mark visible items read | Yes (member-visible audiences only) | Yes (also sees `ADMINISTRATORS` audience) | Yes (also sees `ADMINISTRATORS` audience) |
| Edit `/dashboard/settings/notifications` | Yes (own context preferences) | Yes | Yes |
| Access `/admin`, `/admin/members`, `/admin/events`, `/admin/announcements` | No (`AccessDeniedPage`) | Yes | Yes |
| Access `/admin/communications`, create/edit/send/schedule/cancel/delete drafts | No (`AccessDeniedPage`; context returns `{ ok: false }`) | Yes (all simulated lifecycle actions) | Yes (all simulated lifecycle actions) |
| Access `/admin/reports` and export CSVs | No (`AccessDeniedPage`; `logReportExport` no-op) | Yes | Yes |
| Access `/admin/settings` and edit/save/reset settings | No (`AccessDeniedPage`; context returns `{ ok: false }`) | Yes (explicitly permitted by M14 policy decision, see ADR-031) | Yes |
| Access `/admin/super-admin` or promote/revoke `ADMIN` roles | No | No (embedded `AccessDeniedPage`; no promote/revoke buttons on member detail) | Yes |
| Public registration role | Always `MEMBER` | N/A (registration assigns `MEMBER` only) | N/A |

Client-side guards are demonstrations only and are not real security boundaries.

## 9. Reports & Insights Architecture

All four report builders in `src/utils/reportHelpers.js` are pure functions computed with `useMemo` from live context arrays (`adminMembers`, `events`, `announcements`, `communications`). Creating/editing/sending/deleting records updates the reports immediately without page reload.

### 9.1 Global Date-Range Filter and Section Filters

- Global `From date` (`#report-from`) and `To date` (`#report-to`) inputs apply to each section's primary record date (inclusive start-of-day to end-of-day bounds via `filterItemsByDateRange`):
  - Membership: `registeredAt`
  - Events: `startDateTime` (falls back to `createdAt` if empty)
  - Announcements: `publishedAt` (falls back to `createdAt` for drafts/unpublished items)
  - Communications: `createdAt`
- If `fromDate > toDate`, an inline validation alert is displayed and the invalid range is not applied (`effectiveRange` empty until corrected); `Reset dates` clears both inputs.
- Per-section filters (status and category selects are kept separate per dataset so incompatible enum values never mix; each filter select uses the shared native-select styling):
  - Events: `#events-report-status` (`ALL`, `PUBLISHED`, `DRAFT`, `COMPLETED`) and `#events-report-category` (`ALL` + event categories present in `events`).
  - Announcements: `#announcements-report-status` (`ALL`, `PUBLISHED`, `DRAFT`, `ARCHIVED`) and `#announcements-report-category` (`ALL` + announcement categories present in `announcements`).
  - Communications: `#communications-report-status` (`ALL`, `SENT`, `SCHEDULED`, `DRAFT`, `FAILED`) and `#communications-report-category` (`ALL` + 6 `COMMUNICATION_CATEGORIES`).
  - Membership: filtered by the global date range (`registeredAt`) only; section summary cards and distributions reflect that filtered set.
- Each section's `Export CSV (Filtered)` button (`Export CSV (Filtered)` label inside `<section aria-labelledby="*-report-heading">`) exports **exactly the currently filtered rows for that section** (`completionBreakdown` for membership after date filtering, and `.records` for events/announcements/communications after date + status + category filtering).

### 9.2 Derived Report Metrics

1. **Membership Report (`buildMembershipReport`):** total/active/suspended/complete/incomplete stats from `computeAdminMemberStats`, average completion percent (via shared `getMemberCompletionSummary` / `calculateProfileCompletion`), `byStatus` (Active, Suspended), `byCompletion` (Complete, Incomplete), `byLocation` (state before comma or city), `bySector` (`employmentSector` industry sector), `byOccupation`, `registrationsByMonth` (grouped by `YYYY-MM` of `registeredAt` sorted chronologically), and safe `completionBreakdown` rows.
   - `registrationsByMonth` is explicitly labelled as a **demo record registration-date snapshot by month** — it is a distribution of seed `registeredAt` dates, **not** claimed historical growth over time.
2. **Events Report (`buildEventsReport`):** `stats` from `computeEventStats`, `byStatus` (Published, Draft, Completed), and `byCategory` counts. Sums of status buckets equal filtered total.
3. **Announcements Report (`buildAnnouncementsReport`):** `stats` from `computeAnnouncementStats`, `byStatus` (Published, Draft, Archived), and `byPriority` (`URGENT`, `IMPORTANT`, `NORMAL` counts).
4. **Communications Report (`buildCommunicationsReport`):** `stats` from `computeCommunicationStats`, `byStatus` (Sent (sim), Scheduled, Draft, Failed (sim)), `byChannel` (In-app notification, Email (simulation only), WhatsApp (simulation only), SMS (simulation only)), and summed `simulatedDelivered` / `simulatedFailed` counters clearly labelled simulated.

### 9.3 Visualization and CSV Export Privacy

- Visualizations use dependency-free HTML/CSS horizontal bars with percentage widths and numeric counts — no chart library installed.
- CSV encoding (`buildCsvString` + `escapeCsvCell`):
  - Header labels escaped with the same rules; rows joined with `\r\n` (CRLF); null/undefined becomes empty string.
  - Any cell containing `"`, `,`, `\r`, or `\n` is wrapped in double quotes with internal `"` doubled (`""`).
- `downloadCsvFile` creates a `Blob` with MIME `text/csv;charset=utf-8;`, creates an object URL, appends and clicks a temporary `<a download="...">` link, removes the link, and revokes the object URL via `setTimeout(..., 1000)`. Verified in headless Chrome by intercepting `URL.createObjectURL` and anchor clicks without writing files to disk.
- Export filenames and exact header columns (all keys read from `completionBreakdown` or filtered `.records` rows):
  - `gicosa-demo-membership-report.csv` — `Member ID, Full Name, Account Status, Role, Location, Occupation Sector, Registered Date, Profile Status, Completion (%)` (9 columns, from `membershipReport.completionBreakdown`).
  - `gicosa-demo-events-report.csv` — `Event ID, Title, Category, Status, Featured, Start Date/Time, End Date/Time, Venue, Location, Organizer` (10 columns, from `eventsReport.records`).
  - `gicosa-demo-announcements-report.csv` — `Announcement ID, Title, Category, Priority, Status, Publication Date, Summary` (7 columns, from `announcementsReport.records`).
  - `gicosa-demo-communications-report.csv` — `Message ID, Subject, Category, Priority, Audience, Channel, Status, Created Date, Scheduled For, Sent At (Simulated), Simulated Delivered, Simulated Failed` (12 columns, from `communicationsReport.records`; `Subject` is `title`, and message `body` is excluded).
- Every CSV is free of passwords, tokens, member emails, member phone numbers, member WhatsApp numbers, and message bodies. Automated browser assertions parsed all 4 downloaded CSVs with an RFC 4180 parser and verified exact row-count equality with filtered UI counts, uniform column counts per row, `Status` column values matching active status filters, and zero leakage of any roster email or WhatsApp value.
- Each export calls `logReportExport(reportName, rows.length)`, writing a `report`-category entry into `adminActivity` (visible on Admin Overview activity feed and Admin Settings Activity tab) and renders a confirmation banner (`Exported "..." (N fictional demo rows) as ...`).

## 10. Admin Settings Rules and Policy Defaults

- **Tabs:** General (`#settings-tab-general`), Platform (`#settings-tab-platform`), Membership (`#settings-tab-membership`), and Activity (`#settings-tab-activity`). Tabs use `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, and arrow-key/Home/End keyboard switching.
- **General tab:** association name, abbreviation, set label, description, contact email (`#set-email`), location, and website (`#set-website`), plus `#set-set-label` set label input. Required text fields, email regex validation, and `isSafeHttpUrl` (protocol must be `http:` or `https:`) enforced before `updateAdminSettings` is called. On invalid save, error summary/field errors render and focus moves to the first invalid field after the relevant tab activates.
- **Platform tab:** `defaultChannel` select (`IN_APP`, `EMAIL`, `WHATSAPP`, `SMS`), four default-notify checkboxes, and `compactTables` checkbox (`input[name="compactTables"]`). Saving `compactTables: true` immediately reduces desktop Communications table cell vertical padding (`py-2` vs `py-4`).
- **Membership tab:**
  - `registrationOpen` — labelled **informational policy flag only**: toggling it off never closes or blocks `/register` (public registration remains available in demo and always assigns `MEMBER`).
  - `profileCompletionReminders` — informational reminder flag only (no automated messages scheduled).
  - `defaultDirectoryVisibility` — labelled as a default for future records only: **existing member visibility choices are unchanged** and the viewer's directory projection continues to use their own profile setting.
- **Activity tab:** live `adminActivity` feed (seed entries plus new member, event, announcement, communication, settings, and report entries from the current session) with category filter (`#activity-category-filter`) and live count summary (`Showing X of Y entries`).
- **Save & Reset:**
  - `Save Settings (Demo)` validates, calls `updateAdminSettings`, and shows `'Administrative settings saved to temporary demo state (not persisted to a backend).'` on success or field errors on failure.
  - `Reset to Defaults` opens `ContentConfirmModal`; `Confirm Reset` calls `resetAdminSettings` and shows `'Administrative settings were reset to demonstration defaults.'`; `Cancel` or Escape closes without changes.
  - Both actions are permitted for **both `ADMIN` and `SUPER_ADMIN`** — enforced in context by `canAccessAdminPortal(currentRole)`.

## 11. Testing Performed and Actual Results

### 11.1 Environment and Commands Run

- **OS / Runtime:** Windows (PowerShell), Node.js `v26.15.1`, npm `11.21.3`.
- **Browser:** Google Chrome `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) driven headlessly over Chrome DevTools Protocol (CDP) using Node's built-in `WebSocket` and `fetch` — no Playwright/Puppeteer or test runner installed.
- **Dev server:** Existing Vite dev server on `http://localhost:5173/` (PID `12244`, started before this session). A second dev server on port `5179` was not started because Vite refused with `Found another Vite dev process for this project at http://localhost:5173/ (PID 12244)`; HMR on port `5173` served the latest code (HTTP `200`) and was left running afterwards.
- **Test harness location:** All verification scripts and temporary Chrome profiles were written outside the repository under `C:\Users\chind\AppData\Local\Temp\opencode\` and were **not** committed. No test runner or test script was added to `package.json`.

Exact commands executed for final verification (all after final source edits):

```powershell
node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-unit.mjs"
node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-browser-a.mjs"
node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-browser-b.mjs"
node "C:\Users\chind\AppData\Local\Temp\opencode\verify-m14-m13-regression.mjs"
npm --prefix frontend run build
```

### 11.2 Pure Node Assertion Results (`verify-m14-unit.mjs`)

- **Exit code:** `0` — **All 10 pure-module assertion groups passed.**
- Groups verified:
  1. Role guards match `MEMBER` / `ADMIN` / `SUPER_ADMIN` policy and fail closed on unknown/null roles.
  2. `pickCommunicationFields` strips non-editable fields (`status`, `id`, `simulatedDelivery`, etc.) and clears `audienceGroup` when `audience !== 'BY_SECTOR'`.
  3. `validateCommunicationForm` enforces required title/body, category/priority/channel/audience enums, `BY_SECTOR` sector membership against roster sectors, and future `scheduledFor` dates when `requireSchedule` is set.
  4. Audience counts and audience preview lists match in size and never expose `email` or phone/WhatsApp fields.
  5. `isNotificationVisibleToMember` enforces `SENT`-only status when `status` is present, `ADMINISTRATORS` role rules, `BY_SECTOR` sector matching (including bridged viewer sectors), `ALL_MEMBERS`/`ACTIVE_MEMBERS` visibility, and fail-closed unknown audiences.
  6. Notification preferences have exactly 4 channels (`inApp`, `email`, `whatsapp`, `sms`) and 5 categories (`generalAnnouncements`, `events`, `welfare`, `fellowshipUpdates`, `importantNotices`).
  7. `pickAdminSettingsPatch` and `validateAdminSettings` enforce the 16-field allowlist, strict booleans, enum constraints, email validation, and `http(s)`-only URLs (`javascript:`/`data:` rejected).
  8. `escapeCsvCell` / `buildCsvString` handle commas, double quotes, LF, CR, CRLF, and nullish values per RFC 4180.
  9. All four report builders derive from source datasets, bucket counts sum to filtered totals, respect date/status/category filters, and export CSVs containing no PII/contact fields.
  10. Milestone 11–13 visibility helpers remain intact (`isEventVisibleToMembers` allows `PUBLISHED`/`COMPLETED` only; `isAnnouncementVisibleToMembers` allows `PUBLISHED` only).

### 11.3 Functional Browser CDP Results (`verify-m14-browser-a.mjs`)

- **Exit code:** `0` — **ALL 13 browser functional assertion groups PASSED.**
- **State-preserving cross-role method:** SPA navigation inside the page used `history.pushState` plus React Router's history popstate handling (verified in group 1 with a `window.__spaMarker` sentinel and role switching via `#sidebar-demo-role-select` on `/dashboard`), so `MemberProfileContext` state persisted across role switches and admin↔member transitions without full page reload.
- Groups verified:
  1. SPA navigation helper preserves context state without page reload.
  2. `MEMBER` direct URL access to all 8 `/admin/*` routes (`/admin`, `/admin/members`, `/admin/events`, `/admin/announcements`, `/admin/communications`, `/admin/reports`, `/admin/settings`, `/admin/super-admin`) is blocked by `RoleGuard` with `AccessDeniedPage` (`#access-denied-heading`) and no admin sidebar nav.
  3. Member Notification Centre: seed `ADMINISTRATORS` item (`Admin Internal: Sample Roster Review Queue`) hidden from `MEMBER`, initial unread count 3, expandable `View details` auto-marks read, `Mark as read` and `Mark all as read` update counts and badge, category and read-status filters compose correctly.
  4. Notification Preferences: 4 channel + 5 category checkboxes, save writes single `notificationPreferences` source, feedback `'Notification preferences saved...'` shown, and `AccountSettingsPage` displays matching updated live `X of 4` / `Y of 5` summary with no duplicate local toggles.
  5. `ADMIN` sees Communications, Reports & Insights, and Settings in admin nav and can open each; `ADMIN` is blocked from `/admin/super-admin` (embedded Access Denied) and sees no promote/revoke buttons.
  6. `SUPER_ADMIN` can access `/admin/super-admin` (no Access Denied) and sees its nav link.
  7. `ADMINISTRATORS` IN_APP broadcast created and simulated-sent via UI: visible in Notification Centre for `ADMIN` and `SUPER_ADMIN`, and hidden from `MEMBER` after switching back.
  8. Full Communications lifecycle: create draft (`M14 Private Draft Zebra`), draft verified absent from `MEMBER` notifications, edit (`M14 Private Draft Zebra Revised`) loads prior values, preview modal displays privacy-safe sample recipients, schedule rejects past date (`2020-01-01T09:00`, `'Scheduled date and time must be in the future.'`) and accepts future date, `Scheduled For` shown in Details, `Cancel schedule` modal returns to `DRAFT`, `Send (sim)` preview confirmation marks `SENT (sim)`, `EMAIL` channel simulated send creates zero new member notifications (verified unread/total unchanged for `MEMBER`), `IN_APP` send to `MEMBER` audience creates a visible notification, and `BY_SECTOR` targeting matching the demo viewer's roster sector (`Education` via `getViewerSectors`) is visible to the viewer while a non-matching sector is hidden.
  9. Communications Delete confirmation modal: Escape dismisses without deleting; `Confirm Delete` removes draft row (`getRowText` null). `SENT` rows expose no `Edit` or `Delete` action. Search (`#comm-search`) and status filter (`#comm-filter-status`) filter rows correctly.
  10. Reports & Insights: section status filters (`PUBLISHED` events, `PUBLISHED` announcements, `SENT` communications) filter rows, invalid date range (`from > to`) renders alert and does not apply broken range, all 4 `Export CSV (Filtered)` buttons produce 4 `text/csv` Blob downloads (`gicosa-demo-*.csv`) that pass strict RFC 4180 parsing, exact row-count match with filtered UI counts, uniform column counts, `Status` column values matching each active filter, zero email/WhatsApp/PII leakage across all 12 roster members, communications CSV containing metadata rather than bodies, export feedback banner rendered, and `Report exported (CSV demo)` entries recorded in `adminActivity` (activity filter showing ≥4 report entries).
  11. Admin Settings: ARIA tab keyboard navigation works; invalid email (`not-an-email`) and unsafe `javascript:` website URL are rejected with field errors; valid save (`demo-admin@example.org`) succeeds with `'Administrative settings saved...'` feedback and writes `settings` activity entry; `compactTables: true` saves and live-changes Communications desktop `<td>` padding; `Reset to Defaults` modal `Confirm Reset` restores `DEFAULT_ADMIN_SETTINGS` values (verified against imported `DEFAULT_ADMIN_SETTINGS`); Membership tab explicitly shows `Informational policy flag only` and `existing member visibility choices are unchanged`, and toggling `registrationOpen` off does not close `/register`; `ADMIN` is also permitted to edit/save settings.
  12. Milestone 11–13 admin regression: `ADMIN` Overview, Members, Events, Announcements, and shared `/dashboard` render cleanly with expected content and no Access Denied.
  13. Milestone 12–13 member regression: `MEMBER` dashboard, events, announcements, directory, profile, and account settings render cleanly.
- **Browser quality checks (Part A):** zero uncaught page exceptions (`Runtime.exceptionThrown`), zero `console.error` calls, and zero failed network requests / HTTP ≥400 responses other than the pre-existing `/favicon.ico` 404 (which was explicitly filtered together with its matching Chrome `404 (Not Found)` log entry; all other 4xx/5xx responses fail the suite).

### 11.4 Viewport & Mobile Interaction CDP Results (`verify-m14-browser-b.mjs`)

- **Exit code:** `0` — **ALL 17 viewport & mobile interaction assertion groups PASSED.**
- **Unique console/log warnings observed: `0`** across the entire run.
- Coverage:
  - **Real direct full-page URL loads (fresh state each):** `/`, `/about`, `/members`, `/news`, `/login`, `/register`, `/dashboard/notifications`, and `/dashboard/settings/notifications` all load HTTP 200, render `<h1>`, and pass layout/cleanliness checks; direct full-page load of `/admin/communications` as default `MEMBER` renders `AccessDeniedPage` cleanly. All 8 real `<a>` link clicks inside the app remain handled by React Router.
  - **Viewport matrix (9 groups, 111 route × viewport combinations):**
    - `MEMBER` — 7 routes (`/dashboard`, `/dashboard/notifications`, `/dashboard/settings/notifications`, `/dashboard/settings`, `/dashboard/events`, `/dashboard/announcements`, `/dashboard/directory`) × 3 viewports = 21 combinations.
    - `ADMIN` — 15 routes (the 7 member routes plus `/admin`, `/admin/members`, `/admin/events`, `/admin/announcements`, `/admin/communications`, `/admin/reports`, `/admin/settings`, and `/admin/super-admin` verifying embedded Access Denied) × 3 viewports = 45 combinations.
    - `SUPER_ADMIN` — 15 routes (same set, with `/admin/super-admin` rendering Super Admin Management rather than Access Denied) × 3 viewports = 45 combinations.
    - Viewports: `1440×900` (desktop), `768×1024` (tablet portrait), `390×844` (mobile).
    - Assertions per combination: `document.documentElement.scrollWidth <= window.innerWidth + 1` (zero horizontal page overflow), at least one `<h1>`, zero visible broken `<img>` elements (`complete && naturalWidth === 0`), zero visible non-checkbox/radio form controls wider than the viewport, zero `[role="dialog"]` panels outside horizontal viewport bounds, expected access/denial behavior per role, desktop `<table>` present on Communications at `1440px`, and clean error/network audit (`checkClean`).
  - **Mobile (390×844) interactive groups (7 groups):**
    1. `MEMBER` horizontal chip bar (`nav[aria-label="Member dashboard mobile"]`) click navigates via router to `/dashboard/settings/notifications`; toggling `input[name="channel-sms"]` and clicking Save Preferences saves and shows confirmation without overflow.
    2. Notification Centre `View details` expands inline (`aria-expanded="true"`) without overflow.
    3. Admin mobile drawer (`button[aria-label="Open administrator menu"]`) opens, exposes `Communications` link, navigates to `/admin/communications`, and closes the drawer.
    4. Communications mobile card list `Details` works; create form `Preview` opens `CommunicationPreviewModal` at both `390×844` and `768×1024` within horizontal bounds (`left >= -1`, `right <= vw + 1`), shows `Sample target recipients`, and `Close Preview` closes it.
    5. Reports CSS bar charts render with non-zero bar dimensions on mobile and Communications CSV export produces valid CSV starting with `Message ID,` at `390px`.
    6. Admin Settings Membership tab, `Reset to Defaults` confirmation modal (`Cancel` dismisses), and admin header bell popover (`Notifications preview (...)`, containing Sample items and footer links) all fit `390×844` without overflow.
    7. `SUPER_ADMIN` Super Admin Management loads and fits `390×844` with role controls text present.
- **Measured `document.title` values (via `useDocumentTitle` which appends ` | GICOSA`):**
  - New/updated M14 pages — single clean suffix: `Notifications | GICOSA`, `Notification Preferences | GICOSA`, `Account Settings | GICOSA` (fixed from prior duplicate), `Communications Centre | GICOSA`, `Reports & Insights | GICOSA`, `Admin Settings | GICOSA`, `Access Restricted | GICOSA`, `Super Admin Management | GICOSA`, `Admin Dashboard Overview | GICOSA`, `Member Management | GICOSA`, `Events Management | GICOSA`, `Announcements Management | GICOSA`, `Member Dashboard | GICOSA`, `Events | GICOSA`, `Announcements | GICOSA`.
  - Pre-existing pages that still pass `'| GICOSA'` into `useDocumentTitle` and therefore render a double suffix (`| GICOSA | GICOSA`): `/dashboard/directory` (`Member Directory | GICOSA | GICOSA` — observed live), plus source-verified `MemberProfilePage.jsx` (`My Profile | GICOSA`), `ProfessionalModulesPage.jsx` (`${moduleConfig.title} | GICOSA` for My Skills, Services Offered, My Business, and directory module routes using it), and `CommunitySupportPage.jsx` (`Opportunities Needed | GICOSA`, `Mentorship | GICOSA`, `Community Support | GICOSA`). These are pre-existing M08–M10 issues outside M14 scope and were intentionally left untouched.

### 11.5 Additional M11–M13 Regression Script (`verify-m14-m13-regression.mjs`)

- **Exit code:** `0` — 3 additional cross-role regression groups passed:
  1. `MEMBER` `/dashboard/events` and `/dashboard/announcements` lists show seed records strictly according to `status` (`PUBLISHED`/`COMPLETED` events visible, `DRAFT` hidden; only `PUBLISHED` announcements visible, `DRAFT`/`ARCHIVED` hidden).
  2. `MEMBER` direct URL `/admin/members/gicosa-demo-001` shows Access Denied; `ADMIN` member list and member detail page render with a read-only role assignment notice and zero promote/revoke/appoint `<button>` elements.
  3. `SUPER_ADMIN` `/admin/super-admin` loads cleanly.

### 11.6 Production Build Result (`npm --prefix frontend run build`)

Two production builds were run and both exited with **code `0` (PASSED)**:

1. **Build alongside the final test run (after all `src/` edits, before documentation edits):** Vite `8.4.6`, `✓ 2347 modules transformed`, `✓ built in 438ms` — `dist/index.html` `1.15 kB` (gzip `0.55 kB`), CSS `71.56 kB` (`index-DISOuR26.css`, gzip `11.76 kB`), JS `787.35 kB` (`index-Byg3GBg2.js`, gzip `185.05 kB`).
2. **Final build re-runs on the committed tree after all `.md` documentation updates (immediately before `git add`):** `npm --prefix frontend run build` — **exit code `0`** on every run — Vite `8.4.6`, `✓ 2347 modules transformed`, `✓ built in 518ms` (first post-doc run) and `✓ built in 413ms` (latest post-doc run), producing byte-identical assets on both runs:
   - `dist/index.html` — `1.15 kB` (gzip `0.55 kB`)
   - `dist/assets/index-6BGROa1E.css` — `71.65 kB` (gzip `11.77 kB`)
   - `dist/assets/index-CVyZQCSP.js` — `787.35 kB` (gzip `185.05 kB`)

**Why CSS size changed slightly (`71.56` → `71.65 kB`) while JS stayed identical:** no `src/` file was modified after the unit and browser suites ran (last `src/` modification `17:34:48 UTC` / `18:34:48` local; unit log `18:49:45`, browser A `18:50:32`, browser B `18:51:56`, regression `18:52:03` local). Only `.md` files changed afterwards, and Tailwind CSS v4's automatic source detection scans `.md` files as well as `src/` — utility examples inside documentation prose added a few extra utility rules to the generated stylesheet. JavaScript code content size remained `787.35 kB` (JS chunk hash also reflects the referenced CSS filename). This behavior is documented in `AGENTS.md` (avoid Tailwind utility examples in Markdown).

Only the pre-existing Vite chunk-size advisory appeared on both builds (`(!) Some chunks are larger than 500 kB after minification...`). Zero build errors; `dist/` is git-ignored.

## 12. Known Limitations and Pre-existing Issues

### 12.1 Milestone 14 Demo Limitations

- **Temporary in-memory state only:** all communications, notifications, read states, preferences, settings, and activity logs reset to seed data on full page reload (`Page.navigate` or browser refresh). State persists across SPA navigation and role switches within one page session only.
- **Simulated delivery only:** `EMAIL`, `WHATSAPP`, and `SMS` sends never reach external networks and create no in-app notifications; `IN_APP` sends only prepend items to local `memberNotifications` state. Scheduled messages do not auto-send when `scheduledFor` passes — an admin must explicitly click `Send (sim)` or cancel the schedule.
- **Simulated delivery counters are idealized:** non-seed simulated sends set `simulatedDelivered = targeted` and `simulatedFailed = 0`; only the seed `FAILED` record demonstrates non-zero simulated failures.
- **Notification preferences do not suppress in-app items:** preferences are stored demo flags (displayed on Account Settings and editable on the preferences page) and never filter `/dashboard/notifications` items or block simulated sends. `inApp` preference description and preferences banner state this.
- **Sector field dual-schema bridge:** `profile.employmentSector` holds employment types (e.g. `'Private company'`) whereas `adminMembers[].employmentSector` and `BY_SECTOR` `audienceGroup` hold the 11 roster industry sectors (e.g. `'Education'`). `getViewerSectors` bridges both fields by unioning them via a `fullName` roster lookup, which works for the demo identity (`Adaeze Okafor`, roster id `gicosa-demo-001`) but relies on name matching that a backend user-ID foreign key must replace. Also, `BY_SECTOR` audience estimates count `ACTIVE` roster members in that industry sector, whereas viewer notification visibility checks the viewer's sector union without separately re-checking viewer account status.
- **`ACTIVE_MEMBERS` notification read visibility:** notifications with `audience: 'ACTIVE_MEMBERS'` are visible to all three demo roles because demo viewer personas represent active members; suspension gating of notifications for a suspended viewer is not simulated.
- **Client-side RBAC is not security:** all role guards, visibility filters, and field allowlists run in browser JavaScript. A future backend must enforce every rule server-side before transmitting records.
- **Informational settings flags do not enforce policy:** `registrationOpen` does not close `/register`; `defaultDirectoryVisibility`, default notify flags, and `profileCompletionReminders` never modify existing member profiles or preferences. `adminSettings` values (such as association name and contact email) do not overwrite `SITE_CONFIG` or global layout branding.
- **`DemoRoleSwitcher` remains a demo-only control:** it is visible only inside `DashboardLayout` (sidebar on desktop, header compact select on smaller screens) and is deliberately not rendered inside `AdminLayout`. It must be removed before any production release.
- **M11 static stats vs live roster:** per M11 regression preservation, `ADMIN_DEMO_STATS` on Administrator Overview (e.g. `148` total members) and `ADMIN_DEMO_NOTIFICATIONS` sample bell items remain static fictional M11 sample data (labelled Sample Data), whereas Reports & Insights, `/admin/members`, Communications audience counts, and live activity feed derive from the actual 12-record `adminMembers` context dataset and other live context slices.
- **No repo-committed automated test runner:** verification scripts used Node's built-in `node:assert/strict` and CDP over native `WebSocket`, executed from outside the repository. `package.json` still has no `test` script, Vitest, Playwright, ESLint, or Prettier.

### 12.2 Pre-existing Issues (Unchanged by Milestone 14)

- **`/favicon.ico` 404:** requests to `/favicon.ico` still return HTTP 404 on the Vite dev server; no favicon file was added. Tests filtered only this exact 404 and its matching Chrome console 404 message.
- **Vite >500 kB chunk advisory:** the single main JS bundle (`787.35 kB`) exceeds Vite's default 500 kB warning threshold because route-level code splitting is not configured. Build exits `0`.
- **Duplicate `| GICOSA | GICOSA` document titles on older pages:** `/dashboard/directory` (confirmed live), `/dashboard/profile*` (`MemberProfilePage`), `ProfessionalModulesPage` module routes, and `CommunitySupportPage` routes still pass `'| GICOSA'` into `useDocumentTitle` (which appends ` | ${SITE_CONFIG.name}`). `AccountSettingsPage` was fixed in M14; the remaining pre-existing occurrences were left out of scope.
- **Outdated live Vercel deployment and unverified dashboard settings:** live Vercel hosting serves an older build and direct non-root routes returned 404 in the prior deployment audit. `frontend/vercel.json` contains the SPA rewrite, but Vercel Root Directory/dashboard settings are unverified. Nothing was pushed or deployed in M14.
- **Tailwind Markdown scanning:** Tailwind v4 scans `.md` files by default. Milestone 14 docs avoid arbitrary-value class fragments or unclosed bracket utilities so no stray CSS is generated from documentation text.

## 13. Backend Integration Requirements (Future Approved Backend Milestone)

- Persist communications, recipient audience snapshots, scheduling timestamps, delivery attempts per channel, and immutable send history in database tables; only a server worker/queue should transition `SCHEDULED` to `SENT` or `FAILED` and record real per-recipient delivery receipts.
- Integrate real external delivery providers (email service, WhatsApp Business API, SMS gateway) **only** after explicit approval, using server-side environment secrets (never frontend env vars) and consent/unsubscribe enforcement.
- Enforce RBAC server-side on all communication, report, and settings endpoints (`ADMIN`/`SUPER_ADMIN` for portal actions, `SUPER_ADMIN` only for role promotion/revocation, and server-defined policy for settings edits/resets).
- Enforce audience and publication filtering on the server when querying member notifications so `DRAFT`/`SCHEDULED` messages and other roles'/sectors' notifications are never sent to unauthorized clients. Replace `fullName` matching with immutable user IDs and a single normalized sector/employment schema.
- Apply notification delivery preferences on the server (and for in-app channel gating if desired) with clear semantics separating mandatory safety/admin notices from optional categories.
- Enforce report field projections and row-level authorization server-side, apply server-side pagination/limits on CSV exports, sanitize formula-injection prefixes (`=`, `+`, `-`, `@`) if spreadsheet opening is in scope, and write immutable server-side audit logs for exports, sends, and settings changes.
- Seed the initial `SUPER_ADMIN` through an idempotent backend script reading credentials from secure environment variables (ADR-023), never from frontend constants.

## 14. Next Milestone — Milestone 15 Awaiting Review and Approval

- Milestone 14 is **implemented and verified** and is submitted for user review.
- **STOP:** Do **not** begin Milestone 15 (or any backend, real delivery provider, deployment, or push work) until Milestone 14 — and prior unreviewed milestones — are reviewed and the user gives explicit approval for the next scope.
- Any recommended Milestone 15 scope (for example, backend architecture/authentication planning, real persistence, or further refinements) must be explicitly scoped and approved by the user first.

## 15. Git Commit Hashes

- **Branch:** `main` (local commits only — **not pushed** to `origin/main`).
- **Pre-Milestone-14 HEAD:** `8abfe2d` (`docs: record milestone 13 commit hash`).
- **Milestone 14 implementation commit:**
  - Message: `feat(frontend): complete communications reports and admin settings`
  - Commit hash (full): `8acdb689c0e4a37abed25d04b5e8fb3370c62106`
  - Commit hash (short): `8acdb68`
- **Documentation hash-recording follow-up commit:**
  - Message: `docs: record milestone 14 commit hash`
  - Commit hash: recorded in chat report after creation (the follow-up commit contains the implementation hash above in `PROJECT_STATUS.md`, `docs/MILESTONE_LOG.md`, and this file; a commit cannot contain its own hash).
