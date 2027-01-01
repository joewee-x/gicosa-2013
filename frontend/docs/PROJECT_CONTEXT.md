# Project Context

## 1. Project Identity

- **Package Name:** `gicosa2013-frontend` (set in `package.json`, derived from workspace folder `Gicosa2013/frontend`)
- **Current Display Title:** `GICOSA` (`Set 2013` in the header and footer brand subtitle)
- **Official Emblem:** Cloudinary asset `gicosa-logo` (`https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`); the former local image is removed.
- **Verified Cloudinary Emblem:** Public ID `gicosa-logo`; Secure URL `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`
- **Brand Identity:** Forest green `#036632` as dominant; golden yellow `#FBE230` as secondary; dark green, neutral, and text tokens support the interface.
- **Target Association Name & Details:** **Not yet provided.** The original reference association's branding, copy, people, projects, banking details, and media will eventually be replaced with the user's own association information. Do not invent or assume target association details.

## 2. Project Purpose & Objective

This project is a frontend web application recreation of an alumni/class association portal, built in discrete milestones to achieve high visual fidelity to the reference website while keeping all domain content cleanly decoupled and replaceable.

**Reference Website:** https://msgoba-2-k13.vercel.app/

The reference site represents a graduating class old-boys/alumni association portal featuring institutional history, member and business directories, executive leadership profiles, photo/video archives, news articles, community impact projects, donation details, contact channels, and member authentication entry points.

## 3. Expected Website Pages

### Currently Registered Routes (`src/data/routes.js`)

| Path | Label | Purpose | Current State |
| --- | --- | --- | --- |
| `/` | Home | Association landing showcase | Implemented in Milestone 04 |
| `/about` | About | Verified association background, mission, and vision | Dedicated page; content placeholders pending approval |
| `/members` | Members | Alumni/member directory | Directory shell; no member records or backend |
| `/executives` | Executives | Executive committee profiles | Fictional shared executive appointments; only published profiles render |
| `/gallery` | Gallery | Photo and video archive | Gallery shell; no GICOSA media currently available |
| `/events` | Events | Public upcoming/past events listing with featured GICOSA Hangout spotlight | Implemented pre-Milestone 15; excludes drafts and fictional demo records |
| `/events/:eventId` | Event Details | Public full event details (no booking) | Implemented pre-Milestone 15; hides drafts, demo records, unknown IDs |
| `/impact` | Impact | Community impact and projects | Project shell; no statistics or project claims displayed |
| `/businesses` | Businesses | Member-owned business directory | Directory shell; listings pending approved information |
| `/donate` | Donate | Official contribution instructions | Information page; no payment flow or bank details |
| `/contact` | Contact | Association contact channels | Contact shell; official channels not yet supplied |
| `/login` | Login | Member portal sign-in UI | Dedicated responsive form; frontend validation only, authentication inactive |
| `/register` | Register | Member registration UI | Dedicated responsive form; frontend validation only, account creation inactive |
| `/dashboard` | Dashboard | Simulated member dashboard | Implemented in Milestone 08; React state only |
| `/dashboard/profile` | My Profile | Member profile editing | Personal, location, career, education, support and directory/privacy sections |
| `/dashboard/profile/:section` | Profile Section | Direct profile-section route | Personal, location, career, education, support and privacy; personal section includes shared profile image management |
| `/dashboard/settings` | Account Settings | Profile/privacy demo settings and live read-only notification preference summary | No credential changes or persistence; links to Notification Preferences (summary updated in Milestone 14) |
| `/dashboard/settings/notifications` | Notification Preferences | 4-channel Ã— 5-category notification preference toggles | Implemented in Milestone 14; shared React state (`notificationPreferences`), simulation only |
| `/dashboard/notifications` | Notifications | Member Notification Centre with unread badge, filters, details, mark one/all read | Implemented in Milestone 14; audience/role/status filtered React state |
| `/dashboard/skills` | My Skills | Professional skill CRUD demo | React state only |
| `/dashboard/services` | Services Offered | Professional service CRUD demo | React state only |
| `/dashboard/businesses` | My Business | Multiple dummy business profiles | React state only |
| `/dashboard/opportunities` | Opportunities Needed | Support request CRUD demo | React state only |
| `/dashboard/mentorship` | Mentorship | Offered/needed preferences | React state only |
| `/dashboard/community` | Community Support | Community contribution CRUD demo | React state only |
| `/dashboard/directory` | Member Directory | Fictional member search, filters, privacy-aware previews | React state and static demo data only |
| `/dashboard/events` | Events | Browse published upcoming and past demo events | Implemented in Milestone 13; shared React state |
| `/dashboard/events/:eventId` | Event Details | View published/completed event details (no booking) | Implemented in Milestone 13; hides drafts |
| `/dashboard/announcements` | Announcements | Browse published priority-sorted demo notices | Implemented in Milestone 13; hides drafts/archived |
| `/dashboard/announcements/:announcementId` | Announcement Details | Read full published notice content | Implemented in Milestone 13; hides drafts/archived |
| `/admin` | Admin Dashboard | Role-aware administrator portal overview | Implemented in Milestone 11; live demo metrics (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/members` | Members | Member roster administration & profile review | Implemented in Milestone 12 (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/events` | Events | Event creation, editing, publishing, completion, draft delete | Implemented in Milestone 13 (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/announcements` | Announcements | Announcement creation, editing, publish, archive, restore | Implemented in Milestone 13 (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/communications` | Communications | Simulated broadcast composer, drafts, schedule, history, audience preview | Implemented in Milestone 14 (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/reports` | Reports & Insights | Live derived reports & RFC 4180 CSV export | Implemented in Milestone 14 (`ADMIN`/`SUPER_ADMIN`) |
| `/admin/settings` | Settings | General, platform, membership/privacy defaults & admin activity | Implemented in Milestone 14 (`ADMIN`/`SUPER_ADMIN` save/reset) |
| `/admin/super-admin` | Super Admin Management | Temporary demo `ADMIN` promotion/revocation | Implemented in Milestone 11 (`SUPER_ADMIN` only) |
| `*` | Fallback | Unmatched route handler (`Page Not Found`) | Temporary `PlaceholderPage` |

### Additional Routes Observed on Reference (Not Yet Registered)

- `/join` â€” Request Access form linked from the reference footer (distinct from `/register`).
- `/events` â€” Linked from reference homepage/footer; resolves/redirects to `/gallery` on the reference site. In this project it is now registered as the public Events page implemented in the pre-Milestone 15 improvement (no reference event content is copied and no association event data is invented).
- `/privacy` â€” Linked from reference footer, but returned HTTP `404` on the reference site.
- `/MSGOBA-10th-Anniversary-Magazine.pdf` â€” Reference header `Magazine` button target (external/static PDF asset; RSC prefetch returned HTTP `404`).

Whether `/join`, `/privacy`, or a magazine PDF link should be added to this project must be confirmed with the user during the relevant milestone.

## 4. Intended Frontend Functionality

- Responsive public navigation bar (fixed desktop header with scrolled glassmorphism state, mobile drawer/menu below `1024px`) and multi-column footer.
- Home showcase sections (hero, stats strip, foundation overview, featured tribute/leadership desk, testimonials/mission & vision, archives teaser, upcoming events).
- Public inner-page shells for directories, events listing and details, archives, projects, donation instructions, and contact details. Search and gallery controls remain disabled until verified records or media are supplied; public event lists render honest empty states until verified events are published.
- Member portal directory at `/dashboard/directory`: fictional profiles, case-insensitive search, combined filters, grid/list views, pagination, and profile previews through a reusable privacy projection.
- Interactive UI controls such as copy-to-clipboard donation details, mobile menu toggles, modal/lightbox previews where needed, and client-side form interfaces (contact, login, register). Login and registration currently validate only; they do not send or persist data.
- Standalone authentication card layouts matching the reference (`/login`, `/register`, and potentially `/join`).

## 5. Technology Stack

- **React** (`^19.3.1`) + **React DOM** (`^19.3.1`)
- **Vite** (`^8.4.6`) + `@vitejs/plugin-react` (`^6.4.0`)
- **JavaScript** (ES Modules, no TypeScript)
- **Tailwind CSS v4** (`^4.3.5`) via `@tailwindcss/vite` (`^4.3.5`)
- **React Router DOM** (`^7.18.8`)
- **Lucide React** (`^1.96.0`)
- **Fonts:** Satoshi (Fontshare CDN) and Inter (Google Fonts CDN)

## 6. Development Approach

- **Milestone-driven:** Work proceeds one approved milestone at a time. Agents must stop and request approval before starting the next milestone.
- **Visual fidelity first:** Match the reference website's layout, typography, colors, spacing, radii, shadows, and responsive breakpoints accurately.
- **Replaceable data:** Keep text, routes, links, and structured records in `src/data/` so original association details can be swapped out without refactoring components.
- **Documentation-as-truth:** Persistent markdown documentation (`AGENTS.md`, `PROJECT_STATUS.md`, `docs/`) replaces chat history.
- **Local Git checkpoints:** Every verified milestone ends with a single clean commit (no GitHub push unless requested).

## 7. Scope Limitations

- **Frontend-only:** No backend server, database, REST API, real payment processing, or real authentication service is implemented or scheduled yet.
- **Authentication forms:** `/login` and `/register` provide local validation and password visibility controls only. No account is created, credentials are not sent or stored, and password recovery is unavailable until a backend and security design are approved.
- **No copied private media:** Real association photography, logos, PDFs, and personal member details must be supplied by the user or replaced with neutral placeholders.
- **No automated test suite yet:** No Jest, Vitest, Playwright, or ESLint configuration exists in the repository at present.
- **Git repository:** The repository root is `Gicosa2013/`; the current `main` branch tracks `origin/main`. Do not push unless explicitly requested.

## 8. Current Project Stage

- **Completed & Approved:** Milestones 01 (Project Foundation & Architecture) and 02 (Design System & Visual Reconnaissance).
- **Documentation & AI Knowledge Transfer:** Complete (`85e52b8`).
- **Milestones 03â€“05:** Navigation/shared layout, homepage, and nine public inner pages are complete.
- **Milestone 06:** Login and registration pages are implemented with frontend-only validation.
- **Milestone 07:** Registration enhancement and onboarding preview are implemented.
- **Milestone 08:** Member dashboard, profile editing, photo preview, privacy preferences and account settings are implemented with React state only.
- **Milestone 09:** Skills, services, businesses, support requests, mentorship and community contributions are implemented with React state only.
- **Milestone 10:** Member directory and discovery is implemented with static fictional records and client-side privacy filtering; awaiting user review, with real access control deferred.
- **Milestone 11:** Admin dashboard, three-role architecture (`MEMBER`, `ADMIN`, `SUPER_ADMIN`), reusable `RoleGuard`, shared member-dashboard integration, and `SUPER_ADMIN`-only Super Admin Management are implemented with mock data and React state; awaiting user review.
- **Milestone 12:** Admin Members Management & Profile Review is implemented with the unified 12-record fictional roster, search/combined filters, profile completion review, allowlisted temporary edits with validation, suspend/reactivate confirmation modals, and live Administrator Overview synchronization; awaiting user review (`400d45b`).
- **Milestone 13:** Connected Events and Announcements Management is implemented across `/admin/events`, `/admin/announcements`, `/dashboard/events*`, and `/dashboard/announcements*` using shared `MemberProfileContext` state with fictional demo data; awaiting user review.
- **Milestone 14:** Communications Centre (`/admin/communications`), Reports & Insights (`/admin/reports`), Admin Settings (`/admin/settings`), Member Notification Centre (`/dashboard/notifications`), and Notification Preferences (`/dashboard/settings/notifications`) are implemented on shared `MemberProfileContext` state with simulated-only delivery, RFC 4180 CSV export of PII-free filtered rows, and strict notification audience/status visibility. Milestone 14 was recovered in place after Google Antigravity stopped mid-milestone (all 13 Antigravity source modules preserved and completed). All six former M11 admin placeholders are now real pages and `AdminSectionPlaceholderPage.jsx` is deleted. Awaiting user review.
- **Milestone 15:** Frontend Integration & Final QA is implemented and verified, awaiting user review. See [the M15 report](./milestones/15-frontend-integration-final-qa.md). Backend authentication, initial `SUPER_ADMIN` backend seeding, account creation, real profile/content/communication persistence, real email/SMS/WhatsApp delivery, server-side scheduling, and password recovery remain outside the frontend milestone scope.

## 9. Member Directory Knowledge Transfer

- Dashboard route: `/dashboard/directory`; it is nested inside `DashboardLayout` and shares `MemberProfileProvider`.
- `src/data/memberDirectory.js` contains fictional records with profile visibility, explicit per-field directory choices, occupation/location, skill/service/business, optional education and demo discovery flags.
- `src/utils/memberDirectoryPrivacy.js` drops private or invalid-visibility records, then creates a new allowlisted object. Contact fields, birth data, hometown and account settings are not in the projected shape.
- `src/pages/MemberDirectoryPage.jsx` searches only projected data; city, state, occupation, sector, skill-category and business-category filters are composed together. Results support grid/list view, six-at-a-time load more, featured/recent demo panels and an accessible in-page preview. `/dashboard/directory/:memberId` shows a generic unavailable/private state and never resolves raw member data.
- The signed-in demo profile is composed from shared profile/skills/services/business React state. Its existing Private/Basic/Extended selection immediately controls directory inclusion and professional-field projection.
- All names, businesses and statistics are fictional. Client-side filtering is not security; a future backend must enforce visibility and safe fields before returning data.

## 10. Admin Member Management Knowledge Transfer

- Admin routes: `/admin/members` (roster, search, composable filters, live stats, suspend/reactivate) and `/admin/members/:memberId` (profile review, completion breakdown, allowlisted editing, status controls), guarded by `RoleGuard` (`ADMIN`, `SUPER_ADMIN`) inside `AdminLayout`.
- `src/data/adminMembers.js` is the single unified fictional 12-record admin roster and defines `ACCOUNT_STATUSES` and `EDITABLE_ADMIN_MEMBER_FIELDS`. It powers the roster, detail review, and the live Administrator Overview statistics/recent registrations in `src/pages/admin/AdminOverviewPage.jsx`.
- `src/utils/adminMemberHelpers.js` provides pure search, combined filters, stats, field labels, location/sector options, and form validation; completion percentages come from the shared `calculateProfileCompletion` utility in `src/utils/profileCompletion.js`.
- `MemberProfileContext` holds `adminMembers` and exposes role-guarded `updateAdminMember` (allowlisted fields only; cannot change `role` or `accountStatus`) and `setAdminMemberStatus` (cannot suspend the primary `SUPER_ADMIN`). Both write live `adminActivity` entries; all state resets on full reload.
- `/admin/members?view=incomplete` is the quick-action deep link from the Overview; `AdminMembersPage.jsx` applies it on entry and resets the completion filter to `ALL` when the query parameter is removed.
- Client-side role and field checks are demonstrations only; future backend APIs must enforce authorization, protected accounts, immutable audit trails, and authorized field projections.

## 11. Events and Announcements Knowledge Transfer

- Shared state lives inside `MemberProfileContext` (`events`, `announcements`) seeded from `src/data/events.js` (7 fictional records) and `src/data/announcements.js` (6 fictional records).
- Public event surfaces (`/events`, `/events/:eventId`, homepage Upcoming Gatherings section) read the same `events` state through `isEventVisibleToPublic` public helpers: drafts never render publicly; demo records render with explicit Demo Data labelling; admin-authored records render without it; and the public spotlight uses `selectPublicFeaturedEvent` (verified upcoming published Hangout first, otherwise the featured-flagged upcoming record such as the yearly reunion, otherwise the earliest upcoming event) with the GICOSA Hangout gates requiring complete non-TBD details (`selectPublicHangoutEvent`).
- Pure visibility/filter/validation helpers live in `src/utils/eventHelpers.js` and `src/utils/announcementHelpers.js`.
- Member views strictly filter through `isEventVisibleToMembers` (`PUBLISHED`/`COMPLETED` only) and `isAnnouncementVisibleToMembers` (`PUBLISHED` only). Draft/archived direct detail URLs render generic unavailable states.
- Admin mutations are role-guarded with `canAccessAdminPortal(currentRole)`, allowlisted (`EDITABLE_EVENT_FIELDS`, `EDITABLE_ANNOUNCEMENT_FIELDS`), restricted to draft-only event deletion, and logged live to `adminActivity`.
- Event cover images reuse `CloudinaryImage` via `EventCoverImage` with existing verified demo assets or `http(s)` URLs and branded fallbacks. Event booking/registration and real notification delivery are out of scope.

## 12. Communications, Notifications, Reports & Admin Settings Knowledge Transfer

- **Single store:** all M14 data lives in `MemberProfileContext` (`src/components/member/MemberProfileContext.jsx`), which wraps `<Routes>` in `src/App.jsx` (so member and admin trees share state across SPA navigations, resetting on full reload). State slices: `communications`, `memberNotifications`, `notificationPreferences`, `adminSettings`, plus shared `adminMembers`, `events`, `announcements`, and `adminActivity`. Never reintroduce legacy `notifications`/`setNotifications` or competing preference state.
- **Routes & guards:**
  - `AdminCommunicationsPage` (`/admin/communications`), `AdminReportsPage` (`/admin/reports`), `AdminSettingsPage` (`/admin/settings`) live inside the `RoleGuard` (`ADMIN_PORTAL_ALLOWED_ROLES`) + `AdminLayout` branch in `src/App.jsx`. Both `ADMIN` and `SUPER_ADMIN` can access all three and save/reset Admin Settings (ADR-031); `MEMBER` gets `AccessDeniedPage` and context mutations return `{ ok: false }`.
  - `MemberNotificationsPage` (`/dashboard/notifications`) and `NotificationPreferencesPage` (`/dashboard/settings/notifications`) live inside `DashboardLayout` and are reachable by all three roles; item visibility is scoped per viewer.
  - Member and admin nav links live in `DashboardLayout` (`DASHBOARD_LINKS`) and `AdminLayout` (`ADMIN_NAV_ITEMS` + `ROUTE_TITLES`); route metadata is in `src/data/routes.js`. `AdminSectionPlaceholderPage.jsx` and `ADMIN_PLACEHOLDER_SECTIONS` were removed after all six M11 admin sections were implemented.
- **Simulated delivery:** channels `IN_APP`, `EMAIL`, `WHATSAPP`, `SMS` never make external requests. Only `IN_APP` simulated sends (`createCommunication(data, 'SEND')` or `sendCommunication(id)` on `IN_APP`) prepend a `SENT` record into `memberNotifications`; other channels store `simulatedDelivery` (`targeted`, `simulatedDelivered`, `simulatedFailed`, `note`) only. Scheduled records never auto-send by timer.
- **Lifecycle guards:** `canEditCommunication` and `canDeleteCommunication` allow `DRAFT` only; `canSendCommunication` allows `DRAFT`/`SCHEDULED`; `canCancelScheduledCommunication` allows `SCHEDULED` only (returns to `DRAFT`); `scheduleCommunication` allows `DRAFT` only and requires a future `scheduledFor`. `EDITABLE_COMMUNICATION_FIELDS` excludes `id`, `status`, `createdAt`, `sentAt`, `simulatedDelivery`, `isDemo`.
- **Notification visibility:** `isNotificationVisibleToMember` hides non-`SENT` items (when `status` is defined) and unknown audiences, restricts `ADMINISTRATORS` via `canAccessAdminPortal(currentRole)`, and matches `BY_SECTOR` against `getViewerSectors(profile, adminMembers)`. Because `profile.employmentSector` holds employment types (e.g. `'Private company'`) while `adminMembers[].employmentSector` holds industry sectors (e.g. `'Education'`), `getViewerSectors` unions both (matching roster row by `fullName`). The same guard must be used for lists, filters, unread badges (`countUnreadNotifications`), and `markNotificationRead`/`markAllNotificationsRead`.
- **Preferences semantics:** `updateNotificationPreferences` coerces to exact 4 channel booleans (`inApp`, `email`, `whatsapp`, `sms`) and 5 category booleans (`generalAnnouncements`, `events`, `welfare`, `fellowshipUpdates`, `importantNotices`). Preferences are simulation flags â€” they do not trigger external delivery and do not filter/suppress items in the Notification Centre (ADR-034).
- **Reports & CSV:** `src/utils/reportHelpers.js` builds reports purely from passed arrays and exports via `escapeCsvCell`/`buildCsvString` (CRLF) and `downloadCsvFile` (`text/csv;charset=utf-8;` Blob). Column projections exclude passwords, tokens, emails, phones, WhatsApp numbers, and communication message bodies. `registrationsByMonth` is a seed registration-date distribution, not historical growth (ADR-030). Each export calls `logReportExport` to append a `report` item to `adminActivity`.
- **Admin Settings:** `src/utils/adminSettingsHelpers.js` (`pickAdminSettingsPatch`, `validateAdminSettings`, `isSafeHttpUrl`) enforces the 16-field `EDITABLE_ADMIN_SETTINGS_FIELDS` allowlist, email format, and `http:`/`https:` URLs only. Default contact values (`placeholder@example.com`, `https://example.com`, `'Official location pending confirmation'`) are placeholders, not official details. `registrationOpen`, default notify flags, `profileCompletionReminders`, and `defaultDirectoryVisibility` are informational only and must not alter `/register` or member state (ADR-032). `compactTables` live-controls Communications desktop `<td>` padding.
- **Preserved M11 samples & pre-existing issues:** `ADMIN_DEMO_STATS` and `ADMIN_DEMO_NOTIFICATIONS` static sample bell items remain intentionally (labelled Sample Data, ADR-035). Pre-existing issues left untouched include `/favicon.ico` 404, Vite >500 kB chunk advisory, duplicate `| GICOSA | GICOSA` document titles on several M08â€“M10 pages (`MemberDirectoryPage`, `MemberProfilePage`, `ProfessionalModulesPage`, `CommunitySupportPage`), in-memory-only state, and the outdated Vercel deployment. `AccountSettingsPage` title was fixed to `'Account Settings'`.
