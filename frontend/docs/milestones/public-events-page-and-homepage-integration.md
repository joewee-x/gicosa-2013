# Pre-Milestone 15 Improvement — Public Events Page and Homepage Integration

- **Improvement Title:** Replace the public News & Articles page with a dedicated public Events experience and add an upcoming-events section to the homepage.
- **Approval Status:** IMPLEMENTED AND VERIFIED — AWAITING USER REVIEW
- **Git Commit:** `c08f3f3` (full: `c08f3f3d6c6594b2cc975299bc38339a7707c897`) plus demo-data linkage amendment `f30ab5c` (full: `f30ab5c793b53c9fafcac3aa92471b02f5f134b5`), recorded via short follow-up documentation commits after each implementation commit was created (never invented beforehand).
- **Position in Plan:** Completed strictly before Milestone 15. Milestone 15 has NOT been started.
- **Recovery Note:** Started by two prior agents (Google Antigravity lineage, then Big Pickle/OpenCode), which stopped mid-implementation. All of their staged work was preserved and completed in place; no `git reset`, `git clean`, `git checkout`/`restore` discard, stash, push, or deploy was performed.

## 1. Recovery Findings (Forensic Audit)

- Branch `main`; HEAD before this improvement: `a65e70f0e54569f8cde342f77ea84047152dcec6` (Milestone 14 hash-record commit; implementation commit `8acdb689c0e4a37abed25d04b5e8fb3370c62106` intact).
- Working tree at takeover: 15 staged paths, zero unstaged changes, zero untracked files, no stashes. Staged set: `App.jsx`, `AdminEventForm.jsx`, `EventCoverImage.jsx`, `PublicEventCard.jsx` (new), `GatheringsSection.jsx`, `events.js`, `home.js`, `innerPages.js`, `navigation.js`, `routes.js`, `NewsPage.jsx` (deleted), `PublicEventDetailPage.jsx` (new), `PublicEventsPage.jsx` (new), `AdminEventsPage.jsx`, `eventHelpers.js`.
- Prior-agent work preserved verbatim where correct: `/events` route registration and metadata, `/news` → `/events` redirect, primary-nav/footer replacement of News & Articles, deletion of `NewsPage.jsx`, the three new public event files, the rebuilt homepage Gatherings section, public helper functions, copy/help-text updates in admin components, and the `EventCoverImage` fallback-label parameter.
- Gap repaired: public surfaces rendered the seven fictional `isDemo` seed events (labelled "Demo Data") from `src/data/events.js`, and `MemberProfileContext.createEvent` stamped admin-authored records `isDemo: true` with `event-demo-` IDs — both contradicted the requirement never to present fictional demonstration records as genuine association activities on public pages.
- No competing event context or duplicate dataset existed; all views already shared `MemberProfileContext.events`.

## 2. Repairs Applied on Top of Recovered Work

1. `src/utils/eventHelpers.js`: added `isEventVisibleToPublic(event)` (member-visible AND not flagged `isDemo`) and wired it into `getPublicUpcomingEvents`, `getPublicPastEvents`, `isVerifiedHangoutEvent`/`selectPublicHangoutEvent`, and public detail eligibility. Public helpers exclude `DRAFT`, `COMPLETED`-status events from upcoming lists, fictional seed records, and events whose end time has passed (past list).
2. `src/pages/PublicEventDetailPage.jsx`: eligibility now uses `isEventVisibleToPublic`, so public deep links to draft or fictional demo records render the safe "Event unavailable" state.
3. `src/components/member/MemberProfileContext.jsx`: `createEvent` now creates admin-authored records with `event-record-` IDs and `isDemo: false`, so a genuinely authored, published event flows to `/events`, the homepage section, and public detail routes. Role guards (`canAccessAdminPortal`), field allowlists, lifecycle rules, and draft-only deletion are untouched; publish/unpublish success copy now mentions the public surfaces.
4. Copy corrections (`src/data/events.js`, `src/data/innerPages.js`, `src/data/home.js`, `AdminEventForm.jsx`): notices now state that fictional demonstration records are never displayed publicly, instead of claiming they are shown with a demo badge.

## 3. Public Events Experience (`/events`, `/events/:eventId`)

- `/events` replaces `/news` in `APP_ROUTES` metadata (`label`/`title` `Events`, document title `Events`), the primary navigation, and the footer community links; `/news` permanently redirects to `/events` (`Navigate replace`) so prior links keep working.
- Page structure: inner-page hero; upcoming-events section (soonest-first published upcoming events, count chip); separate past-events section (completed or end-time-passed, most recent first); featured-event section with GICOSA Hangout spotlight.
- Featured GICOSA Hangout treatment: when an upcoming, `PUBLISHED`, non-demo event whose title matches "Hangout" passes `hasEssentialEventDetails` (valid start/end datetimes, non-TBD venue and location, short and full descriptions), it receives a large spotlight (cover image via `EventCoverImage`, date/time range, venue and location, organizer, category, badges, link to full details). When no such record exists, an explicit "Official Details Pending" panel lists exactly what verified information is still required; nothing is invented.
- Empty states use the shared `EmptyState` component with honest pending copy; no fabricated events fill the lists.
- Detail route shows cover image, badges, full metadata list, paragraph-split full description, a no-booking notice, and a defensive demo notice for any record that is ever flagged demo. Unknown/draft/demo IDs render the unavailable state with a back link.

## 4. GICOSA Hangout Publication Findings

- Searched the entire frontend dataset and context: **no GICOSA Hangout record exists** — not as a draft, not as an admin record. The seven seed events (`event-demo-001` … `007`) are strictly fictional demonstration records.
- Missing verified information (therefore not published, not fabricated): exact title beyond "GICOSA Hangout", confirmed date, start/end times, venue, location, approved description, category, organizer, cover image, and administrator confirmation to publish.
- Safe behavior implemented: the Hangout spotlight remains in its verified "pending" presentation until an authorized administrator authors and publishes a complete Hangout record through Admin Events Management; the spotlight then updates automatically from shared state.

## 5. Homepage Integration

- `GatheringsSection.jsx` (existing homepage section slot, unchanged position/order) now renders: heading block with "View All Events" link to `/events`; verified-Hangout feature card (only when eligible); up to three upcoming published non-demo event cards via the shared `PublicEventCard`; and the shared `EmptyState` when no verified upcoming events exist.
- All data comes from `useMemberProfile().events` through the same public helpers — no duplicate homepage dataset was created, and the rest of the homepage is untouched.

## 6. Shared Data Architecture (Unchanged Single Source of Truth)

- Public Events page, public event detail, homepage section, member events pages, admin events management, and Reports & Insights all read `MemberProfileContext.events` seeded from `src/data/events.js`.
- Visibility ladder: administrators see everything; members see `PUBLISHED`/`COMPLETED` via `isEventVisibleToMembers`; public visitors additionally require `isDemo !== true` via `isEventVisibleToPublic`. Drafts are hidden everywhere outside the admin portal; unpublishing removes an event from public/member surfaces immediately; completed or past-end events move to past-event sections only.
- Admin mutations remain guarded by `canAccessAdminPortal(currentRole)` with the `EDITABLE_EVENT_FIELDS` allowlist, draft-only deletion, and confirm modals; no permissions were weakened.

## 7. Files Created and Modified

Created:
- `src/pages/PublicEventsPage.jsx`
- `src/pages/PublicEventDetailPage.jsx`
- `src/components/common/PublicEventCard.jsx`
- `docs/milestones/public-events-page-and-homepage-integration.md` (this record)

Modified:
- `src/App.jsx`, `src/data/routes.js`, `src/data/navigation.js`, `src/data/innerPages.js`, `src/data/home.js`, `src/data/events.js`, `src/utils/eventHelpers.js`, `src/components/home/GatheringsSection.jsx`, `src/components/common/EventCoverImage.jsx`, `src/components/admin/AdminEventForm.jsx`, `src/pages/admin/AdminEventsPage.jsx`, `src/components/member/MemberProfileContext.jsx`
- Documentation: `AGENTS.md`, `PROJECT_STATUS.md`, `README.md`, `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/DECISIONS.md`, `docs/MILESTONE_LOG.md`

Deleted:
- `src/pages/NewsPage.jsx` (route `/news` redirects to `/events`; `innerPages.js` `news` copy block replaced by the `events` block)

## 8. Testing and Build Results (Actually Executed)

- Pure Node assertions (`node C:\Users\chind\AppData\Local\Temp\kiro\verify-public-events.mjs`, run from outside the repository; no test runner or package added): **exit 0 — `ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`.** Five groups covered: seed-dataset integrity (7 records, all `isDemo`, no Hangout title, member-visibility ladder); public exclusion of drafts/demo records and empty public lists for the seed dataset; admin-authored (non-demo) record flow into upcoming/past lists with correct ordering and Hangout selection; Hangout verification gates failing closed on TBD venue, end-before-start, draft status, demo flag, non-Hangout title, missing description, missing location, and past-dated schedule; and unchanged member/admin helper behavior (stats 7/3/2/2/3/2, member-visible seed count 5, same-day date-range formatting).
- Production build: `npm --prefix frontend run build` — **exit 0, PASSED**. Vite `8.4.6`, `2349 modules transformed`, built in `958 ms`; `dist/index.html` `1.15 kB` (gzip `0.55 kB`), CSS `72.34 kB` (`index-_mtmWBrJ.css`, gzip `11.86 kB`), JS `810.15 kB` (`index-DkUgMTxJ.js`, gzip `190.37 kB`). Only the pre-existing >500 kB single-chunk advisory appeared.
- Built-bundle content checks: the public Events copy strings ("GICOSA Events", "Official Details Pending" Hangout panel, "View All Events", `/events/` detail links) are present in the bundle, and the removed "News & Articles" navigation label is absent.
- Not executed in this session (environment blocked starting servers): live dev-server HTTP route checks, headless-Chrome rendering/console/viewport sweeps at `1440×900`, `768×1024`, and `390×844`. Layout relies on existing verified responsive primitives (`site-container`, section spacing, responsive card grids, shared badges/hero/empty-state components) already exercised in Milestones 04, 05, 13, and 14; this gap is recorded honestly rather than claimed as passed.

## 9. Known Limitations and Missing Information

- No verified GICOSA event content exists yet, so the public upcoming/past lists intentionally render honest empty states and the Hangout spotlight shows its pending panel. Public lists populate only when authorized administrators author and publish real events.
- GICOSA Hangout details (date, times, venue, description, category, organizer, cover image) remain missing from the user; nothing was invented.
- All state is in-memory React state and resets on full reload; client-side visibility and role checks are demonstrations only, not security.
- Milestone 15 has not been started; backend work, real authentication, persistence, and deployment remain out of scope.

## 10. Amendment — Shared Demo Data on Public Surfaces and Featured Reunion Spotlight (ADR-039)

Following user review feedback ("everything is dummy data for now just connect them"; a selected event such as the yearly reunion should feature on the homepage events section), this amendment supersedes the demo-record exclusion described in sections 2, 4, 5, 8, and 9 above:

- `isEventVisibleToPublic` in `src/utils/eventHelpers.js` now equals member visibility (`PUBLISHED`/`COMPLETED`), so `/events`, `/events/:eventId`, and the homepage Upcoming Gatherings section render the same shared dataset as the member and admin portals. Drafts remain strictly hidden, and every fictional record keeps its explicit Demo Data badge, demo cover-fallback label, and detail-page demo notice, so dummy records are never presented as genuine GICOSA activities.
- Added `selectPublicFeaturedEvent(events)` returning `{ event, kind }` with kind `HANGOUT` or `FEATURED`. Selection order: a verified upcoming published GICOSA Hangout (ADR-037 gates retained unchanged) outranks everything; otherwise the earliest upcoming published event flagged `featured` with complete essential details is spotlighted — currently the yearly set reunion demonstration record `event-demo-001`; otherwise the earliest upcoming published event. Returns null only when no publicly visible upcoming event exists.
- `PublicEventsPage.jsx` featured section and `GatheringsSection.jsx` homepage feature card now consume this selection: the spotlight renders the selected event's own title with a Featured Event or GICOSA Hangout badge plus a Demo Data badge for fictional records; the details-pending panel appears only when no public upcoming event exists at all (for example, after an administrator unpublishes every published event).
- Copy updates (`src/data/innerPages.js`, `src/data/home.js`, `src/data/events.js`) describe the demo-labelled shared schedule and generalized featured spotlight instead of demo exclusion.
- Amendment verification (actually executed): pure Node assertions re-ran and passed (`ALL_PUBLIC_EVENTS_ASSERTIONS_PASSED`) — public upcoming list equals `event-demo-001/002/003` soonest-first, public past list equals `event-demo-004/005` most-recent-first, seed spotlight selection returns the featured reunion record as kind `FEATURED`, an authored verified Hangout outranks the reunion record as kind `HANGOUT`, drafts and incomplete/TBD/past-dated Hangouts still fail closed, and member/admin helper statistics are unchanged. Production build re-ran and passed: Vite `8.4.6`, built in `715 ms`, `dist/index.html` `1.15 kB`, CSS `72.34 kB` (`index-_mtmWBrJ.css`), JS `811.07 kB`, with only the pre-existing >500 kB chunk advisory. Live browser/dev-server checks remain unavailable in this environment (server starts blocked) and are still recorded as an honest gap.
- Updated limitation: public lists now show the labelled demo dataset rather than empty states; verified GICOSA Hangout details (date, times, venue, description, category, organizer, cover image) remain pending from the user, and nothing has been invented.

## 11. Follow-up — Reunion-only Homepage Preview

Following the request to leave only the Sample Annual Set Reunion in the homepage Events & Gatherings section:

- `GatheringsSection.jsx` now selects only upcoming, publicly visible `event-demo-001` and renders it once as the featured card. Other event cards and the duplicate reunion card are removed from the homepage.
- If the reunion is not upcoming/published, the homepage shows a reunion-specific empty state. The “View All Events” link remains and `/events` continues to show the full published schedule, including other events.
- Updated homepage copy to explain that the sample is fictional and directs visitors to `/events` for the full schedule.
- Updated homepage, public, member, and mobile admin event cards to use neutral borders, a restrained card shadow, and a stronger hover shadow instead of yellow card outlines. Yellow remains in badges and action accents, not card outlines.
- Browser verification at `1440×900`, `768×1024`, and `390×844` found exactly one homepage event (`event-demo-001` / “Sample Annual Set Reunion (Demo)”), no other event cards, and no horizontal overflow. Computed styles confirmed neutral borders and nonzero shadows on homepage, public, and member event cards. The `/events` page still reports three upcoming events. No browser page errors were captured.
- `npm --prefix frontend run build` passed (Vite `8.4.6`; existing >500 kB chunk advisory only).
