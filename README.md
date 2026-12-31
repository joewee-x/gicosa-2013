# GICOSA2013

Monorepo for the GICOSA Set 2013 association portal. The React frontend is implemented; the backend directory is reserved and contains no backend application yet.

## Repository layout

- [`frontend/`](./frontend/) — React 19, Vite 8, JavaScript, Tailwind CSS v4, and React Router 7 application.
- [`backend/`](./backend/README.md) — reserved for a separately approved backend implementation.
- [`docs/GIT_AUDIT_REPORT.md`](./docs/GIT_AUDIT_REPORT.md) — repository and commit audit.
- [`docs/deployment/live-vs-local-homepage-audit.md`](./docs/deployment/live-vs-local-homepage-audit.md) — production comparison, Vercel findings, and release steps.

For frontend setup, route architecture, design system, milestone records, and current status, see the [frontend README](./frontend/README.md) and [frontend project status](./frontend/PROJECT_STATUS.md).

## Frontend commands

Run these from the repository root:

```powershell
npm --prefix frontend install
npm --prefix frontend run dev
npm --prefix frontend run build
```

## Current status

Milestones 01–14 are implemented in `frontend/` (all awaiting user review from Milestone 11 onward as applicable). Milestones 11–14 provide the frontend-only admin portal, three-role architecture (`MEMBER`, `ADMIN`, `SUPER_ADMIN`), Admin Members Management & Profile Review, connected Events & Announcements Management, the Communications Centre (`/admin/communications`), Member Notification Centre (`/dashboard/notifications`) and Notification Preferences (`/dashboard/settings/notifications`), Reports & Insights with RFC 4180 CSV export (`/admin/reports`), and Admin Settings (`/admin/settings`) backed by shared fictional datasets and simulated-only delivery. Milestone 14 was recovered and completed from interrupted prior agent work. A pre-Milestone 15 improvement replaced the public News & Articles page with a dedicated public Events experience (`/events`, `/events/:eventId`) and added a homepage upcoming-events section sharing the same events state; public surfaces share the same labelled demo dataset (drafts excluded) and spotlight the selected featured event such as the yearly reunion demonstration record, with no GICOSA Hangout details invented. Authentication, real persistence, real email/SMS/WhatsApp delivery, and backend services are not implemented; client-side role checks are demonstrations only. Do not begin Milestone 15 until Milestone 14 and the public Events improvement are reviewed and explicitly approved. Do not push changes unless explicitly requested.

## Vercel deployment

The Vite SPA lives in `frontend/`. Configure the Vercel project's Root Directory as `frontend`, with `npm install`, `npm run build`, and `dist` as the install command, build command, and output directory. [`frontend/vercel.json`](./frontend/vercel.json) provides the SPA route fallback. The live homepage and deployment status have not yet been brought in sync; review the [deployment audit](./docs/deployment/live-vs-local-homepage-audit.md). No production deployment or push was performed for that audit.
