# Milestone 13 — Events and Announcements Management

## 1. Milestone Objective

Implement a connected, frontend-only Events and Announcements management system spanning both the Administrator Portal (`/admin/events`, `/admin/announcements`) and the Member Portal (`/dashboard/events`, `/dashboard/events/:eventId`, `/dashboard/announcements`, `/dashboard/announcements/:announcementId`). All administrative changes must reflect immediately in member-facing views through shared React state inside `MemberProfileContext` with zero duplicate datasets.

No backend, database, API integration, real authentication, email delivery, or notification delivery was introduced. Milestones 01–12 remain preserved.

## 2. Features Implemented

- **Admin Events Management (`/admin/events`):**
  - Replaced `AdminSectionPlaceholderPage` with full CRUD workflow.
  - 4 live stat cards (Total Events, Published Events with upcoming detail, Draft Events, Completed Events).
  - Case-insensitive search across title, descriptions, category, venue, location, and organizer, plus composable Category and Status filters and `Reset filters`.
  - Create and Edit event card form (`AdminEventForm`) covering Title, Short description, Full description, Category, Start/End date & time, Venue, Location, Organizer, Cover image (existing Cloudinary demo presets or custom `http(s)` URL with live preview), and Featured checkbox.
  - Validation of required fields, date/time consistency (`endDateTime > startDateTime`), and image URL scheme safety (`http://`/`https://` only), with error summary, inline `aria-invalid`/`aria-describedby` messages, and first-invalid focus.
  - Save as Draft vs Publish Immediately on creation; Save Changes when editing.
  - Publish, Unpublish, Mark Completed, Re-publish, and **Draft-only Delete** actions guarded by reusable accessible confirmation modal (`ContentConfirmModal`).
- **Event Image Management:**
  - Reuses the existing `CloudinaryImage` component via `EventCoverImage` (keyed by resolved URL so changing preview URLs resets load-error state cleanly).
  - Presets reference **only** existing verified Cloudinary assets from `src/data/images.js` (`IMAGES.home.hero.secureUrl` and `IMAGES.branding.emblem.secureUrl`) plus a branded green/yellow fallback card when empty or failed. No official GICOSA event photos were invented, no upload endpoint was added, and no Cloudinary secrets are exposed.
- **Member-Facing Events (`/dashboard/events`, `/dashboard/events/:eventId`):**
  - Featured Events section highlighting published/member-visible featured items.
  - Search, Category filter, and Schedule timing filter (`All published`, `Upcoming`, `Past / Completed`).
  - Clear visual distinction between Upcoming and Past/Completed event cards.
  - Event detail page with full description (paragraph-preserved), date/time range, venue, location, organizer, and explicit notice that event booking/registration is inactive.
  - Draft events are strictly excluded from lists and direct detail routes (rendering generic `Event unavailable`).
- **Admin Announcements Management (`/admin/announcements`):**
  - Replaced `AdminSectionPlaceholderPage` with full management workflow.
  - 4 live stat cards (Total, Published with urgent/important live counts, Drafts, Archived).
  - Search plus Category, Priority (`NORMAL`, `IMPORTANT`, `URGENT`), and Status (`DRAFT`, `PUBLISHED`, `ARCHIVED`) filters.
  - Create and Edit announcement form (`AdminAnnouncementForm`) covering Title, Summary, Full Content, Category, Priority, and Publication Date.
  - Validation of required fields, valid priority, and required publication date when publishing.
  - Publish, Unpublish, Archive, Restore Draft, and Restore & Publish actions guarded by `ContentConfirmModal`.
- **Member-Facing Announcements (`/dashboard/announcements`, `/dashboard/announcements/:announcementId`):**
  - Lists **only** `PUBLISHED` announcements sorted by priority (`URGENT` → `IMPORTANT` → `NORMAL`), then newest publication date.
  - Search, Category, and Priority filters.
  - Clear visual distinction for `URGENT` (red left border, subtle red tint, red badge & detail banner) and `IMPORTANT` (yellow left border, pale-yellow tint, pale-yellow badge & detail banner).
  - Draft and Archived notices are strictly excluded from lists and direct detail routes (rendering generic `Announcement unavailable`).
- **Navigation & Overview Integration:**
  - Removed `future: true` from `Events` and `Announcements` in `AdminLayout.jsx`.
  - Added `Events` and `Announcements` links to `DashboardLayout.jsx` (`end: false` so detail routes keep active styling) and quick-access cards in `DashboardPage.jsx`.
  - Updated `ADMIN_QUICK_ACTIONS` (`Manage Events`, `Manage Announcements`) to `Available` and synchronized live published/draft/completed/archived counts directly in `AdminOverviewPage.jsx`, adding `'event': CalendarDays` to `ACTIVITY_ICONS`.

## 3. Components Created or Modified

### Created
- `src/data/events.js`
- `src/data/announcements.js`
- `src/utils/eventHelpers.js`
- `src/utils/announcementHelpers.js`
- `src/components/common/EventCoverImage.jsx`
- `src/components/common/ContentBadges.jsx`
- `src/components/admin/ContentConfirmModal.jsx`
- `src/components/admin/AdminEventForm.jsx`
- `src/components/admin/AdminAnnouncementForm.jsx`
- `src/pages/admin/AdminEventsPage.jsx`
- `src/pages/admin/AdminAnnouncementsPage.jsx`
- `src/pages/MemberEventsPage.jsx`
- `src/pages/MemberEventDetailPage.jsx`
- `src/pages/MemberAnnouncementsPage.jsx`
- `src/pages/MemberAnnouncementDetailPage.jsx`
- `docs/milestones/13-events-and-announcements-management.md`

### Modified
- `src/App.jsx`
- `src/data/routes.js`
- `src/data/adminDashboard.js`
- `src/components/member/MemberProfileContext.jsx`
- `src/components/layout/AdminLayout.jsx`
- `src/components/layout/DashboardLayout.jsx`
- `src/pages/DashboardPage.jsx`
- `src/pages/admin/AdminOverviewPage.jsx`
- `AGENTS.md`
- `PROJECT_STATUS.md`
- `README.md`
- `docs/PROJECT_CONTEXT.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/DECISIONS.md`
- `docs/MILESTONE_LOG.md`

## 4. Routes Created or Modified

| Path | Layout / Guard | Component | Status |
| --- | --- | --- | --- |
| `/admin/events` | `RoleGuard` (`ADMIN`, `SUPER_ADMIN`) + `AdminLayout` | `AdminEventsPage` | Implemented (replaced placeholder) |
| `/admin/announcements` | `RoleGuard` (`ADMIN`, `SUPER_ADMIN`) + `AdminLayout` | `AdminAnnouncementsPage` | Implemented (replaced placeholder) |
| `/dashboard/events` | `DashboardLayout` | `MemberEventsPage` | Implemented (new) |
| `/dashboard/events/:eventId` | `DashboardLayout` | `MemberEventDetailPage` | Implemented (new) |
| `/dashboard/announcements` | `DashboardLayout` | `MemberAnnouncementsPage` | Implemented (new) |
| `/dashboard/announcements/:announcementId` | `DashboardLayout` | `MemberAnnouncementDetailPage` | Implemented (new) |

## 5. Event Data Structure

Defined in `src/data/events.js` (`INITIAL_DEMO_EVENTS`, 7 strictly fictional records `event-demo-001` … `event-demo-007`):

- `id` (string, stable ID)
- `title` (string)
- `shortDescription` (string)
- `fullDescription` (string, blank lines delimit paragraphs)
- `category` (one of `EVENT_CATEGORIES`: `Reunion`, `Meeting`, `Welfare`, `Networking`, `Career & Mentorship`, `Community Service`, `General`)
- `startDateTime` (`YYYY-MM-DDTHH:mm`)
- `endDateTime` (`YYYY-MM-DDTHH:mm`)
- `venue` (string)
- `location` (string)
- `organizer` (string)
- `coverImage` (string; empty or valid `http(s)` URL)
- `featured` (boolean)
- `status` (`EVENT_STATUSES`: `DRAFT`, `PUBLISHED`, `COMPLETED`)
- `createdAt` / `updatedAt` (`YYYY-MM-DD`)
- `isDemo` (boolean)

`EDITABLE_EVENT_FIELDS` excludes `id`, `status`, `createdAt`, `updatedAt`, and `isDemo`.

Baseline counts: 7 total, 3 published (all upcoming relative to `2026-12-31`), 2 draft, 2 completed, 2 featured.

## 6. Announcement Data Structure

Defined in `src/data/announcements.js` (`INITIAL_DEMO_ANNOUNCEMENTS`, 6 strictly fictional records `announcement-demo-001` … `announcement-demo-006`):

- `id` (string, stable ID)
- `title` (string)
- `summary` (string)
- `content` (string, blank lines delimit paragraphs)
- `category` (one of `ANNOUNCEMENT_CATEGORIES`: `General`, `Events`, `Welfare`, `Membership`, `Opportunities`, `Administration`)
- `priority` (`ANNOUNCEMENT_PRIORITIES`: `NORMAL`, `IMPORTANT`, `URGENT`)
- `status` (`ANNOUNCEMENT_STATUSES`: `DRAFT`, `PUBLISHED`, `ARCHIVED`)
- `publishedAt` (`YYYY-MM-DD` or empty for draft)
- `createdAt` / `updatedAt` (`YYYY-MM-DD`)
- `isDemo` (boolean)

`EDITABLE_ANNOUNCEMENT_FIELDS` excludes `id`, `status`, `createdAt`, `updatedAt`, and `isDemo`.

Baseline counts: 6 total, 4 published (1 urgent, 1 important, 2 normal), 1 draft, 1 archived.

## 7. State-Management Architecture

Single source of truth inside the existing `MemberProfileContext` (`src/components/member/MemberProfileContext.jsx`) — no competing context or external store was created.

- State: `events` (seeded from `INITIAL_DEMO_EVENTS`) and `announcements` (seeded from `INITIAL_DEMO_ANNOUNCEMENTS`).
- Event mutations (all guarded by `canAccessAdminPortal(currentRole)` and logged to `adminActivity` with `category: 'event'`):
  - `createEvent(eventData, initialStatus)`
  - `updateEvent(eventId, updates)` (allowlisted via `EDITABLE_EVENT_FIELDS`)
  - `setEventStatus(eventId, nextStatus)`
  - `deleteEvent(eventId)` (strictly allows deleting `DRAFT` events only)
- Announcement mutations (all guarded by `canAccessAdminPortal(currentRole)` and logged to `adminActivity` with `category: 'announcement'`):
  - `createAnnouncement(data, initialStatus)`
  - `updateAnnouncement(announcementId, updates)` (allowlisted via `EDITABLE_ANNOUNCEMENT_FIELDS`)
  - `setAnnouncementStatus(announcementId, nextStatus)`

All state changes update admin tables, stats, Overview quick-action summaries, activity feed, and member-facing views simultaneously. State resets on full page reload.

## 8. Administrative Workflows

1. **Events:** Create event (save draft or publish immediately) → Search/filter by category or status → Edit any event → Publish draft / Unpublish published / Mark published event completed / Re-publish completed → Delete draft with confirmation modal.
2. **Announcements:** Create notice (save draft or publish immediately) → Search/filter by category, priority, or status → Edit any announcement → Publish draft / Unpublish published / Archive draft or published / Restore archived to draft or republish — each status change requires confirmation.

## 9. Member-Facing Workflows

1. **Events:** Open `/dashboard/events` → View Featured Events → Filter by search, category, or schedule (`Upcoming` vs `Past / Completed`) → Open `/dashboard/events/:eventId` to read full details (no booking/registration UI).
2. **Announcements:** Open `/dashboard/announcements` → View priority-sorted notices with visual distinction for `URGENT` and `IMPORTANT` → Filter by search, category, or priority → Open `/dashboard/announcements/:announcementId` to read full content.

## 10. Publication and Visibility Rules

- **Events:**
  - `isEventVisibleToMembers(event)` permits **only** `PUBLISHED` and `COMPLETED`.
  - `DRAFT` and unrecognized statuses never appear in member lists or detail routes.
  - `classifyMemberEventTiming(event, referenceTime)` maps `COMPLETED` (or `PUBLISHED` whose `endDateTime` is before `referenceTime`) to `PAST`, future `PUBLISHED` events to `UPCOMING`, and non-visible events to `null`.
- **Announcements:**
  - `isAnnouncementVisibleToMembers(announcement)` permits **only** `PUBLISHED`.
  - `DRAFT` and `ARCHIVED` notices never appear in member lists or detail routes.

## 11. Role Restrictions

- `MEMBER`: Can browse published events and announcements under `/dashboard/*`. Cannot access `/admin/events` or `/admin/announcements` (receives `AccessDeniedPage`), and context mutations fail closed.
- `ADMIN`: Can manage events and announcements and retain full access to `/dashboard/*`. Cannot access `/admin/super-admin` or appoint/revoke `ADMIN` roles.
- `SUPER_ADMIN`: Has all `ADMIN` content-management capabilities plus existing Super Admin Management powers.
- Client-side role checks remain demonstrations only, not production security.

## 12. Testing Performed and Actual Results

### Standalone Node Assertions (`node --input-type=module` using `node:assert/strict`)
- Result: **PASSED (`ALL_MILESTONE_13_NODE_ASSERTIONS_PASSED`)**
- Verified:
  - 7 unique demo events; baseline stats (`7 total / 3 published / 2 draft / 2 completed / 3 upcoming / 2 featured`).
  - Event visibility (`DRAFT` and unknown statuses excluded) and timing classification (`UPCOMING` vs `PAST`).
  - Event search, timing, status, and member-only filters.
  - Event form validation (required fields, `endDateTime > startDateTime`, `http(s)` image URL scheme) and `EDITABLE_EVENT_FIELDS` allowlist excluding `status`/`id`.
  - 6 unique demo announcements; baseline stats (`6 total / 4 published / 1 draft / 1 archived / 1 urgent / 1 important`).
  - Announcement visibility (`DRAFT`/`ARCHIVED` excluded), priority sorting (`URGENT` → `IMPORTANT` → `NORMAL`), validation, and allowlist.
  - Milestone 11 role-access regressions (`MEMBER`, `ADMIN`, `SUPER_ADMIN`, protected `SUPER_ADMIN`).

### Production Build
- Command: `npm --prefix frontend run build`
- Result: **PASSED** — Vite `8.4.6`, 2335 modules transformed, `dist/index.html 1.15 kB` (gzip `0.55 kB`), CSS `70.46 kB` (gzip `11.61 kB`), JS `674.69 kB` (gzip `164.34 kB`), built in `3.04s`.
- Expected Vite chunk-size advisory (>500 kB JS) only; zero build errors.

## 13. Browser Verification Results

Executed via headless Chrome CDP (`verify_m13.mjs`) against `http://127.0.0.1:5179`:
- Result: **PASSED (`ALL_BROWSER_VERIFICATION_CHECKS_PASSED`)**
- Viewports verified: Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`).
- Workflows verified:
  - `MEMBER` visibility: published & completed events visible, drafts hidden; draft event direct URL `/dashboard/events/event-demo-006` renders `Event unavailable`; published event detail shows no-booking notice.
  - `MEMBER` announcements: published visible, draft/archived hidden; draft/archived direct URLs render `Announcement unavailable`; urgent detail banner verified.
  - `MEMBER` denied on `/admin/events` and `/admin/announcements` (`Administrator Portal Restricted`).
  - `ADMIN` role switch: Overview displays live counts (`3 published, 2 draft, 2 completed` and `4 published, 1 draft, 1 archived`); `/admin/super-admin` remains restricted.
  - Full event lifecycle: validation (required fields + end before start) → create draft → verify hidden from members → publish with modal → verify visible to members → unpublish with modal → delete draft with modal → mark published event completed.
  - Full announcement lifecycle: create urgent & publish immediately → verify visible to members → archive with modal → verify hidden from members → restore to draft with modal.
  - Regression: `/admin/members`, `SUPER_ADMIN` access to `/admin/super-admin`, plus direct-load checks on `/`, `/about`, `/members`, `/login`, `/register`, `/dashboard/directory`.
- Quality checks:
  - Horizontal overflow: **0** across all tested routes and viewports.
  - Broken images: **0** (verified Cloudinary URLs `gicosa-logo.jpg` and `hero.jpg` loaded with `naturalWidth > 0`).
  - Console errors: **0**.
  - Page errors: **0**.
  - Failed requests (`>= 400`, excluding pre-existing `/favicon.ico` 404): **0**.

## 14. Known Limitations

- All events, announcements, activity logs, and role states are fictional demonstration data stored in React memory and reset on full page reload.
- Event booking/registration/RSVP is intentionally excluded.
- Image uploads are not implemented; cover images reuse existing verified Cloudinary demo assets or external `http(s)` URLs.
- No automated unit/E2E test runner, ESLint, or Prettier is configured in `frontend/package.json`.
- Client-side role checks and visibility filtering are demonstrations only, not security boundaries.

## 15. Outstanding Issues

- Pre-existing `/favicon.ico` 404 remains untouched as outside milestone scope.
- Pre-existing minor duplicate `| GICOSA | GICOSA` title suffix on `/dashboard/directory` and `/dashboard/settings` remains untouched.
- Pre-existing Vite >500 kB JS bundle warning (code-splitting not yet configured).
- Vercel project Root Directory/dashboard settings remain unverified outside the repo.

## 16. Backend Integration Requirements

- Persist events, announcements, cover-image references, and immutable editorial audit trails in a database.
- Enforce `ADMIN`/`SUPER_ADMIN` RBAC on all create/edit/publish/unpublish/complete/delete/archive/restore API endpoints.
- Enforce visibility filtering (`DRAFT`/`ARCHIVED` exclusion) server-side before sending responses to `MEMBER` clients.
- Enforce draft-only deletion rules and safe URL/content sanitization server-side.
- If event image uploads are later approved, implement authenticated server-signed Cloudinary upload endpoints (never expose API secrets in frontend code).
- Optionally integrate email/push notifications for urgent/important announcements only when explicitly approved.

## 17. Recommended Next Milestone

After user review and explicit approval of Milestone 13, recommended next options are:
- **Milestone 14 — Communications / Reports & Insights / Admin Settings (Frontend Demo)**, or
- **Backend Architecture & Auth Planning** (API design, database schema, RBAC middleware, initial `SUPER_ADMIN` seed script, and persistent storage for members/events/announcements).

Do not begin Milestone 14 without explicit user approval.

## 18. Actual Git Commit Hash

- **Milestone 13 commit:** `feat(frontend): implement events and announcements management` — `8efd4a5` (full: `8efd4a516368797ce1db2991ee3973f4837c375a`).
