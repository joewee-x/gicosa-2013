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

### ADR-026: Simulated-Only Multi-Channel Delivery and IN_APP-Only Notification Creation *(Milestone 14)*
- **Decision:** Support four communication channels (`IN_APP`, `EMAIL`, `WHATSAPP`, `SMS`), all labelled and implemented as simulation only. Only simulated `IN_APP` sends create items in `memberNotifications` (the Notification Centre); `EMAIL`, `WHATSAPP`, and `SMS` sends only compute audience counts and store `simulatedDelivery` metadata without creating in-app notifications or calling any external network.
- **Reason:** Milestone 14 is strictly frontend-only and must never imply real email, SMS, or WhatsApp delivery. If non-`IN_APP` broadcasts also created in-app alerts, admins testing an email-only or SMS-only demo would see fake in-app messages appear and confuse channel behavior.
- **Alternatives Considered:** Creating Notification Centre entries for every channel regardless of `channel` (rejected because it misrepresents channel semantics); simulating `fetch` calls to external gateways (rejected — out of scope, network side effects, and misleading); connecting real providers or backend endpoints (rejected — not approved).
- **Consequences:** Every send records `status: 'SENT'`, `sentAt`, and `simulatedDelivery` (`targeted`, `simulatedDelivered`, `simulatedFailed`, `note`) for reporting/history, while `IN_APP` sends additionally prepend a `SENT` notification for authorized audiences. All delivery labels explicitly state simulation only.

### ADR-027: Single Notification Visibility Guard and Sector Schema Bridging *(Milestone 14)*
- **Decision:** Centralize member notification visibility in `isNotificationVisibleToMember(notification, currentRole, viewerProfile, viewerSectors)` inside `src/utils/communicationHelpers.js` and apply it uniformly to list rendering, filters, unread counts, `markNotificationRead`, and `markAllNotificationsRead`. Bridge the two sector/employment fields via `getViewerSectors(viewerProfile, adminMembers)`, returning the union of `profile.employmentSector` and the matching `adminMembers` row's `employmentSector` (matched by `fullName`).
- **Reason:** Audience privacy must hold consistently (an item hidden from lists must not inflate unread badges or be marked read in bulk). Additionally, `profile.employmentSector` stores employment types (such as `'Private company'`) while `adminMembers[].employmentSector` and `BY_SECTOR` `audienceGroup` store industry sectors from the 11-sector roster taxonomy (such as `'Education'`); checking `profile.employmentSector` alone caused roster-industry `BY_SECTOR` messages to miss the demo viewer.
- **Alternatives Considered:** Filtering only at render time while unread counts/mark-all read used raw state (rejected — leaks existence via badge counts and alters invisible notifications); rewriting `profile.employmentSector` semantics globally (rejected — would break M08 profile form options and M12 field expectations); matching `BY_SECTOR` against `ALL_MEMBERS` fallback (rejected — leaks sector-targeted messages).
- **Consequences:** Non-`SENT` items (when `status` is defined) and unknown audiences fail closed; `ADMINISTRATORS` items require `canAccessAdminPortal(currentRole)`; `BY_SECTOR` items match the viewer's sector union; `markAllNotificationsRead` never alters notifications invisible to the viewer. `getViewerSectors` relies on `fullName` matching for demo bridging and must be replaced by immutable user IDs and a normalized schema on a backend. Visibility checks for `ALL_MEMBERS` and `ACTIVE_MEMBERS` both return true for demo roles (suspended-viewer notification gating is not simulated).

### ADR-028: Context-Level Field Allowlists, Lifecycle Guards, and Input Validation *(Milestone 14)*
- **Decision:** Enforce `canAccessAdminPortal(currentRole)` and field allowlists (`EDITABLE_COMMUNICATION_FIELDS` via `pickCommunicationFields`, `EDITABLE_ADMIN_SETTINGS_FIELDS` via `pickAdminSettingsPatch`) inside `MemberProfileContext` mutations rather than trusting form components. Enforce strict communication status rules (`DRAFT`-only edit/delete, `DRAFT`/`SCHEDULED` send, `SCHEDULED`-only cancel back to `DRAFT`) and validation (`validateCommunicationForm` with enum checks, `BY_SECTOR` sector membership against `getAudienceSectors(adminMembers)`, future schedule dates; `validateAdminSettings` with email format and `isSafeHttpUrl` `http:`/`https:` protocol checks).
- **Reason:** UI button visibility alone can be bypassed through direct context calls or stale component state; validation and immutability of protected fields (`id`, `status`, `createdAt`, `sentAt`, `simulatedDelivery`, `isDemo`) must live at the state-mutation boundary.
- **Alternatives Considered:** Passing whole form objects straight into state setters (rejected — enables privilege/status spoofing and `javascript:` URLs); relying only on HTML5 `required`/`type="url"` attributes (rejected — insufficient for custom error focus and context-level guard coverage).
- **Consequences:** All context mutations return `{ ok, message, errors? }` objects for explicit UI feedback; protected fields never change through edits; all admin mutations and report exports append live `adminActivity` entries (`communication`, `settings`, `report`). `SENT` and `FAILED` communications are immutable in the UI and context.

### ADR-029: Live Derived Reports and Privacy-Safe RFC 4180 CSV Exports *(Milestone 14)*
- **Decision:** Derive all `/admin/reports` metrics synchronously from live context arrays (`adminMembers`, `events`, `announcements`, `communications`) using pure builders in `src/utils/reportHelpers.js` and render dependency-free CSS bar charts. Export per-section **currently filtered** rows to CSV via `escapeCsvCell` and `buildCsvString` (CRLF separators, RFC 4180 quoting/escaping) using `Blob` downloads (`text/csv;charset=utf-8;`), restricted to safe projections.
- **Reason:** Reports must reflect real current demo data (including changes made during the session) rather than fabricated numbers, work without a chart library dependency, and never leak private contact details or credentials in downloadable files.
- **Alternatives Considered:** Adding a chart package (rejected — violates no-new-packages constraint); exporting full raw `adminMembers` or `communications` objects (rejected — would leak email/WhatsApp/phone fields or message bodies); exporting unfiltered datasets when section filters are active (rejected — contradicts user expectations and UI counts).
- **Consequences:** Membership CSV exports `completionBreakdown` safe fields only (no email, phone, or WhatsApp); communications CSV exports metadata and delivery counts only (no message bodies). All four CSVs exclude passwords, tokens, and private contact fields. Row counts match the filtered UI rows, and exports log `report` activity entries (`logReportExport`).

### ADR-030: Registration-Date Month Snapshot Labelled as Non-Growth Data *(Milestone 14)*
- **Decision:** Render `registrationsByMonth` in the Membership Report as a distribution of demo `registeredAt` dates grouped by `YYYY-MM` and explicitly label it as a demo record registration-date snapshot by month, never as historical membership growth over time.
- **Reason:** The 12 fictional `adminMembers` records are a static seed snapshot, not a longitudinal time series of real join events. Presenting the monthly counts as growth would fabricate association history (violating the project core rule).
- **Alternatives Considered:** Omitting monthly grouping entirely (rejected — date distribution is useful demo information when honestly labelled); generating synthetic growth curves (rejected — invents historical facts).
- **Consequences:** Labels and captions state that counts summarize seed/demo record registration dates in the current dataset. No trend claims or fabricated historical baselines appear in the UI or docs.

### ADR-031: Admin Settings Editable and Resettable by Both ADMIN and SUPER_ADMIN *(Milestone 14)*
- **Decision:** Permit both `ADMIN` and `SUPER_ADMIN` roles to save (`updateAdminSettings`) and reset (`resetAdminSettings`) Admin Settings in `/admin/settings`, guarded by `canAccessAdminPortal(currentRole)` in `MemberProfileContext`. Restrict role appointment/revocation (`/admin/super-admin`) strictly to `SUPER_ADMIN` as before.
- **Reason:** Platform communication, report, and general portal settings management belongs to the administrator portal scope (`ADMIN` and `SUPER_ADMIN`), whereas role governance (`appoint`/`revoke ADMIN`) is deliberately reserved to `SUPER_ADMIN` by ADR-022/ADR-023. Separating settings permissions from role-governance permissions keeps governance strict without blocking ordinary admins from managing demo portal preferences.
- **Alternatives Considered:** Restricting settings edits/resets to `SUPER_ADMIN` only (rejected because Milestone 14 scope grants permitted settings edits/resets to `ADMIN` and keeps role management as the `SUPER_ADMIN`-exclusive boundary).
- **Consequences:** `ADMIN` can edit and reset settings and receives confirmation feedback and activity log entries, while `ADMIN` still receives Access Denied on `/admin/super-admin` and has no role promote/revoke controls. Both roles' settings changes are temporary demo state.

### ADR-032: Informational Policy Flags Never Override Public or Member State *(Milestone 14)*
- **Decision:** Treat `registrationOpen`, `defaultNotifyInApp`/`Email`/`Whatsapp`/`Sms`, `profileCompletionReminders`, and `defaultDirectoryVisibility` in `adminSettings` as explicitly labelled informational policy/default flags. They must never close or gate `/register`, overwrite a member's `notificationPreferences` or profile, or modify existing members' directory visibility. Default contact email, website, and location use obvious placeholders (`placeholder@example.com`, `https://example.com`, `Official location pending confirmation`).
- **Reason:** In a frontend-only demo without a backend or multi-user store, silently mutating member preferences or pretending registration is closed would create inconsistent cross-page behavior and deceptive policy claims. Inventing official GICOSA contact channels is also prohibited by the project core rule.
- **Alternatives Considered:** Wiring `registrationOpen: false` to block `/register` (rejected — would break public registration route regression and imply server-enforced policy); applying `defaultDirectoryVisibility` over members' saved `profile.visibility` (rejected — violates ADR-021 privacy projection semantics).
- **Consequences:** UI labels on Membership and Platform tabs explicitly describe flags as informational defaults and state that existing member choices are unchanged and public registration still assigns `MEMBER`. Only `compactTables` directly drives a live UI layout effect (Communications desktop table cell padding).

### ADR-033: Single Notification Preferences Source and M11 Placeholder Cleanup *(Milestone 14)*
- **Decision:** Maintain notification preferences exclusively in `notificationPreferences` (4 channels × 5 categories) inside `MemberProfileContext`. Remove the legacy competing `notifications` / `setNotifications` context slice and the local static toggles in `AccountSettingsPage` (which now renders a read-only live summary of `notificationPreferences` plus a link to `/dashboard/settings/notifications`). Delete `src/pages/admin/AdminSectionPlaceholderPage.jsx` and remove `ADMIN_PLACEHOLDER_SECTIONS` once all six M11 placeholder sections have dedicated implementations.
- **Reason:** Keeping two separate notification-preference stores caused edits on one screen not to appear on another, and leaving `AdminSectionPlaceholderPage` / `ADMIN_PLACEHOLDER_SECTIONS` after `/admin/communications`, `/admin/reports`, and `/admin/settings` are implemented leaves dead placeholder code.
- **Alternatives Considered:** Keeping legacy `notifications` as a separate quick-settings store (rejected — competing sources of truth drift apart); keeping the placeholder page file for potential future modules (rejected — unused code contradicts AGENTS.md rule against unneeded placeholder files).
- **Consequences:** Notification Preferences page and Account Settings summary always agree (verified in browser tests). `AdminSectionPlaceholderPage.jsx` is an intentional Git deletion, and no route imports it. `AccountSettingsPage` document title was normalized to `'Account Settings'` (rendered as `Account Settings | GICOSA`).

### ADR-034: Notification Preferences Are Non-Suppressing Simulation Flags *(Milestone 14)*
- **Decision:** Persist `notificationPreferences` edits into shared context and reflect them on Account Settings, but do **not** filter or suppress items displayed in `/dashboard/notifications` or block simulated `IN_APP` sends based on those flags.
- **Reason:** The Notification Centre is the in-portal simulation inbox where admins and members verify that simulated `IN_APP` broadcasts arrived. Hiding in-app items based on unchecked preference flags (or pretending email/WhatsApp/SMS preferences control a non-existent delivery engine) would make simulated send results confusing or invisible. The preference channel descriptions and page banner explicitly document that `inApp` sent messages always appear in the Notification Centre and other channels control no real delivery.
- **Alternatives Considered:** Filtering Notification Centre items by category and channel flags (rejected for demo clarity — users testing an `IN_APP` send could think delivery failed if they had toggled a category flag); labelling preferences as fully functional delivery rules (rejected — deceptive without a delivery backend).
- **Consequences:** `isNotificationVisibleToMember` governs Notification Centre visibility (status, audience, sector, role), not preference flags. Backend delivery enforcement of opt-outs is deferred to a real backend milestone.

### ADR-035: Preservation of Milestone 11 Static Sample Overview Stats and Bell Items *(Milestone 14)*
- **Decision:** Keep M11 `ADMIN_DEMO_STATS` (e.g., `148` members) and the `AdminLayout` header bell popover's `ADMIN_DEMO_NOTIFICATIONS` items (explicitly labelled Sample Data) intact, while adding footer links in the popover to live `/dashboard/notifications` and `/admin/communications` and keeping Overview quick actions/activity feed live.
- **Reason:** Milestone 11 regression expectations were built around its documented static sample overview metrics and bell preview items, and M11 records that Overview carries sample metrics alongside live `adminMembers` sections. Altering them risked breaking M11 regression checks and obscuring which figures come from which dataset.
- **Alternatives Considered:** Replacing `ADMIN_DEMO_STATS` and bell items with live counts (rejected to avoid unrequested M11 behavior changes); silently mixing live and static items in the bell popover (rejected — popover items remain labelled Sample Data and link out to live centres).
- **Consequences:** Reports & Insights, `/admin/members`, Communications audience estimates, and the live `adminActivity` feed reflect the real 12-record roster and current session activity, whereas the M11 Overview top stat cards and static bell sample list remain clearly labelled demo samples.

### ADR-036: Recovery of Interrupted Agent Work by In-Place Preservation *(Milestone 14)*
- **Decision:** Recover Milestone 14 after Google Antigravity stopped mid-milestone by inspecting the working tree first, presenting a Recovery Report, retaining all 13 Antigravity-created M14 source modules and its 9 modified tracked files, and applying targeted repairs and hardening on top — never running `git reset`, `git clean`, `git checkout`/`restore` discards, `git stash`, push, or deploy.
- **Reason:** Antigravity's uncommitted work represented legitimate partial progress on the correct milestone scope and architecture. Discarding it would destroy valid work and violate user instructions; committing it unverified would ship broken/untested behavior.
- **Alternatives Considered:** Resetting to `8abfe2d` and rebuilding from scratch (rejected — destroys legitimate recovered work and wastes prior effort); committing immediately without testing (rejected — build and cross-role behavior were unverified).
- **Consequences:** All 13 Antigravity M14 source modules were preserved and completed, legacy competing notification state and dead placeholder files were cleaned up during repair, full Node and Chrome CDP verification passed before committing, and commit hashes were recorded truthfully via a short follow-up docs commit (never invented before commit).

### ADR-037: Public Event Surfaces Exclude Fictional Demonstration Records *(Pre-Milestone 15 Improvement)*
- **Decision:** Introduce `isEventVisibleToPublic(event)` in `src/utils/eventHelpers.js` (member-visible AND `isDemo !== true`) and require it for every public event surface: `/events` upcoming/past lists, the homepage Upcoming Gatherings section, the Hangout spotlight selection (`selectPublicHangoutEvent`/`isVerifiedHangoutEvent`), and `/events/:eventId` detail eligibility. Change `MemberProfileContext.createEvent` so administrator-authored records use `event-record-` IDs and `isDemo: false`, while the seven fictional seed records keep `isDemo: true` for admin/member workflow testing.
- **Reason:** The recovered prior-agent implementation rendered the fictional Milestone 13 seed events on public pages with a "Demo Data" badge. Publishing fictional reunions, meetings, and venues as if they were real GICOSA activities violates the project core rule against inventing association facts, and the user instruction explicitly required excluding fictional demonstration records from public surfaces while keeping member/admin demonstrations working.
- **Alternatives Considered:** Keeping demo records visible with clear Demo Data labels (rejected — labelling does not satisfy the explicit exclusion requirement and still exposes fabricated events publicly); changing seed event statuses to drafts (rejected — would break documented Milestone 13 member/admin demo workflows and regression expectations); deleting the seed dataset (rejected — destroys legitimate testing data).
- **Consequences:** Public lists and the homepage section show honest empty states until authorized administrators author and publish genuine events, which then flow publicly end-to-end. A defensive demo badge/notice remains in public components for any record ever flagged demo. Deep links to demo or draft event IDs render the safe unavailable state.

### ADR-038: News & Articles Route Replaced by Events with Permanent Redirect *(Pre-Milestone 15 Improvement)*
- **Decision:** Replace the `/news` route with `/events` across `src/data/routes.js`, primary/footer navigation (`src/data/navigation.js`), and `src/App.jsx` component mapping; delete `src/pages/NewsPage.jsx` and the `news` copy block in `src/data/innerPages.js` (replaced by an `events` block); register `/events/:eventId` as a public detail route inside `MainLayout`; keep `/news` as a client-side `Navigate replace` redirect to `/events`.
- **Reason:** The user requested a dedicated public Events experience instead of News & Articles, published before Milestone 15, while existing inbound references to `/news` (documentation, bookmarks, deployment audit notes) must not dead-end.
- **Alternatives Considered:** Keeping `/news` as a hidden placeholder route (rejected — leaves dead copy and an unused page module); redirecting `/news` to the homepage (rejected — Events is the semantic successor surface).
- **Consequences:** Document titles and route metadata now read `Events`; the redirect preserves old links client-side only (no server rewrite is involved). Reference-site analysis notes describing `/news` remain as historical reconnaissance records.

### ADR-039: Public Event Surfaces Share the Labelled Demo Dataset with a Selected Featured Spotlight *(Pre-Milestone 15 Amendment)*
- **Decision:** Supersede ADR-037's demo-record exclusion for public surfaces. `isEventVisibleToPublic` now equals member visibility (`PUBLISHED`/`COMPLETED`, drafts never public), so `/events`, `/events/:eventId`, and the homepage Upcoming Gatherings section render the shared demo dataset with every record visibly labelled Demo Data (badges, cover fallback labels, and detail-page notice). Add `selectPublicFeaturedEvent(events)` returning `{ event, kind }` with kind `HANGOUT` or `FEATURED`: a verified upcoming published GICOSA Hangout (ADR-037 gates retained) always outranks everything; otherwise the earliest upcoming published event flagged `featured` with complete essential details is spotlighted (the yearly set reunion demonstration record today); otherwise the earliest upcoming published event; null only when no publicly visible upcoming event exists. The `/events` featured section and the homepage feature card both consume this selection.
- **Reason:** The user confirmed everything is intentionally dummy data for now and asked that the events shown on the member/admin side also reflect on the public Events page and homepage, with a selected event such as the yearly reunion featured on the homepage events section. Keeping the Demo Data labelling preserves the never-present-fictional-records-as-real guarantee while satisfying the connection request.
- **Alternatives Considered:** Keeping demo records hidden behind honest empty states (rejected — contradicts the user's explicit connection request); featuring the reunion by hardcoding its ID in the homepage component (rejected — bypasses the shared dataset and breaks when records change); dropping demo labelling entirely (rejected — would present fictional records as genuine activities).
- **Consequences:** Admin publish/unpublish/complete changes propagate to public lists, spotlight, and detail routes immediately; the spotlight title now renders the selected event's own title with a Featured Event or GICOSA Hangout badge plus a Demo Data badge for fictional records; the details-pending panel appears only when no publicly visible upcoming event exists at all; ADR-037's Hangout verification gates remain enforced, so no Hangout information is ever fabricated.

### ADR-040: Registration Writes the Shared Member Profile and Redirects Directly to Profile *(Pre-Milestone 15 Registration Improvement)*
- **Decision:** Keep `/register` frontend-only and update the existing `MemberProfileContext.profile` object directly on successful validation, force the demo role to `MEMBER`, and navigate to `/dashboard/profile` with replacement navigation. Do not create separate registration/account/profile datasets or intermediate welcome/onboarding screens.
- **Reason:** Registration data and profile data describe the same member identity and must remain synchronized without conflicting duplicates. The user's requested flow explicitly requires direct profile access after registration.
- **Alternatives Considered:** Separate registration state plus profile copy (rejected — creates divergence and duplicate fields); welcome/onboarding intermediate route (rejected by scope); real authentication/account persistence (rejected — frontend-only and backend out of scope).
- **Consequences:** Submitted Sections A-C appear immediately in profile editing. Optional education/support/privacy fields remain editable later. Password values are never written to context or browser storage.

### ADR-041: Directory Preference Is Independent and Fail-Closed *(Pre-Milestone 15 Registration Improvement)*
- **Decision:** Add `directoryPreference` to the shared profile as a distinct choice from terms/privacy consent. `directory` projects only the allowlisted name/location/occupation basic directory shape; `private` removes the current demo profile before directory search/filter rendering. `visibility` remains synchronized for existing profile/directory compatibility but is not treated as consent.
- **Reason:** A member must control directory disclosure independently and be able to change it later. Private phone, email, birth and account fields must never enter public directory projections.
- **Alternatives Considered:** Reusing terms consent as directory consent (rejected — mixes separate legal/privacy choices); exposing the profile in basic mode unless explicitly private (rejected — the private option must fail closed).
- **Consequences:** Registration defaults to a directory preference that can be changed in profile privacy settings. Client-side filtering remains a demonstration and server-side authorization remains required in a backend phase.

### ADR-042: Direct Demo Login and Primary Dashboard Navigation *(Dashboard Navigation Improvement)*
- **Decision:** Keep login frontend-only but navigate immediately to `/dashboard` after valid demo form submission. Use one `DashboardLayout` navigation system with a fixed desktop sidebar and sticky mobile/tablet header navigation. Define primary links in the exact order Overview, Member Directory, My Skills, My Business, Services Offered, Events; retain other routes as secondary member tools and dashboard quick access.
- **Reason:** The dashboard should be the direct login destination, and the most-used member navigation should remain consistent and visible without duplicating route implementations.
- **Alternatives Considered:** Retaining all dashboard routes in the primary mobile strip (rejected — loses the requested concise order and creates a crowded horizontal menu); adding duplicate links for every route (rejected).
- **Consequences:** Existing role guards and `/admin` access remain unchanged. ADMIN and SUPER_ADMIN users retain the Admin Dashboard entry. Secondary routes remain directly available in the desktop member-tools section and existing dashboard quick-access cards.

### ADR-043: Daily Shuffled-Cycle Member Directory Features *(Member Directory Improvement)*
- **Decision:** Use `src/utils/memberDirectoryFeatured.js` to select up to three daily featured profiles from privacy-projected eligible members. Persist a deterministic shuffled cycle, cursor and current local-date IDs in `localStorage`. Consume profiles sequentially within a cycle, begin a newly shuffled cycle after every eligible profile has been featured once, and append new eligible profiles safely.
- **Reason:** Independent daily randomness can repeatedly favor the same profiles. A shuffled-cycle state guarantees fairness across a complete cycle and gives public/dashboard pages the same selection for the same browser date.
- **Alternatives Considered:** Independent `Math.random()` each day (rejected — unfair and unstable); pure date-seeded shuffle with no cycle state (rejected — does not explicitly guarantee no repeat before every profile is featured); backend scheduling (out of scope).
- **Consequences:** Refreshing and SPA navigation remain stable for the local calendar day. Private, suspended, inactive or removed profiles are removed before selection. Browser storage is per-origin/per-device and can diverge across devices; backend directory persistence should own the authoritative eligibility and shared daily rotation when real member data is introduced.

### ADR-044: Executive Appointments Separate from Account Roles *(Executive Management Improvement)*
- **Decision:** Store executive appointments in shared `MemberProfileContext` and link each appointment to existing `adminMembers`/`adminUsers` identities. Keep account roles separate from executive positions. Only SUPER_ADMIN may manage `/admin/executives`; public `/executives` displays only published active appointments.
- **Reason:** Executives are members with leadership positions rather than a fourth account role. Sharing member identity prevents duplicate profile records while executive-specific position and publication metadata remain separate.
- **Alternatives Considered:** A fourth EXECUTIVE account role (rejected — splits role architecture); independent executive identities (rejected — duplicates member data); public access to unpublished appointments (rejected).
- **Consequences:** Removing or changing an appointment does not change account role or member profile. Seed appointments are clearly fictional and frontend state resets on reload. Backend implementation requires server-enforced appointment mutations, persistent archives and role governance.

### ADR-045: Shared Profile Images With Local Preview and Demo Save *(Member Profile Image Management)*
- **Decision:** Store `profileImage` metadata in the existing member profile, keep `photoPreview` only for compatibility, and render all avatars through reusable `ProfileAvatar`. Local file selection validates type, size and readability, uses object URLs only for preview, and stores a data URL through a clearly labelled frontend demo save. Never expose Cloudinary secrets, unsigned uploads or browser-side asset deletion.
- **Reason:** Image management requires a shared source across dashboard, directory, admin and executive surfaces, but actual upload/delete infrastructure does not exist.
- **Alternatives Considered:** Unsigned Cloudinary upload (rejected — no approved preset); browser Blob URL as permanent URL (rejected — it is not persistent and would be recreated as though uploaded); separate member-image datasets (rejected — duplicates identity data).
- **Consequences:** Demo image changes persist only for the current SPA session and reset on reload. Backend integration must issue signed upload authorization, verify resulting URL/public ID, persist PostgreSQL metadata and authorize replacement/deletion server-side.
