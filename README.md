# GICOSA2013

Monorepo for the GICOSA Set 2013 association portal. The React frontend is implemented; the backend directory is reserved and contains no backend application yet.

## Repository layout

- [`frontend/`](./frontend/) — React 19, Vite 8, JavaScript, Tailwind CSS v4, and React Router 7 application.
- [`backend/`](./backend/README.md) — reserved for a separately approved backend implementation.
- [`docs/GIT_AUDIT_REPORT.md`](./docs/GIT_AUDIT_REPORT.md) — repository and commit audit.

For frontend setup, route architecture, design system, milestone records, and current status, see the [frontend README](./frontend/README.md) and [frontend project status](./frontend/PROJECT_STATUS.md).

## Frontend commands

Run these from the repository root:

```powershell
npm --prefix frontend install
npm --prefix frontend run dev
npm --prefix frontend run build
```

## Current status

Milestones 01–06 are implemented. Milestone 06 provides validation-only `/login` and `/register` forms; authentication and account creation are inactive. No backend service is implemented. Do not push changes unless explicitly requested.
