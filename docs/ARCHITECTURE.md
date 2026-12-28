# Project Architecture

This document clearly separates what **currently exists** in the repository from what is **planned** for future milestones.

## 1. Current Architecture (Implemented)

The application is a React + Vite SPA with centralized routing, shared public/auth layouts, responsive navigation, a shared footer, a homepage, replaceable configuration placeholders, public Cloudinary image delivery, and a global Tailwind CSS v4 design system.

### Application Flow (Current)

```text
index.html
  └── loads Fontshare Satoshi + Google Fonts Inter
  └── mounts #root and loads /src/main.jsx
        └── StrictMode
              └── BrowserRouter (react-router-dom)
                    └── App (src/App.jsx)
                          └── Routes
                                ├── MainLayout
                                │     ├── Navbar
                                │     ├── `/` → HomePage
                                │     ├── Other public APP_ROUTES → PlaceholderPage
                                │     └── Footer
                                ├── AuthLayout
                                │     └── Login/Register PlaceholderPage
                                └── Fallback "*" route
                                      └── PlaceholderPage (isNotFound=true)
```

Global CSS enters through `src/main.jsx` importing `src/index.css`, which imports `tailwindcss` and `src/styles/tokens.css`.

### Directory Structure (Actual Tracked Files)

```text
.
├── .gitignore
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
    │   ├── common/
    │   │   ├── CloudinaryImage.jsx
    │   │   └── CloudinaryImageTest.jsx
    │   ├── layout/                # MainLayout, AuthLayout, Footer
    │   ├── home/                  # Homepage-only sections
    │   └── navigation/            # Navbar, BrandLink
    ├── data/
    │   ├── routes.js              # Single source of truth for the 12 routes
    │   ├── navigation.js          # Primary and footer navigation data
    │   ├── cloudinary.js          # Cloud name and URL transformation helper
    │   ├── images.js              # Centralized image references
    │   └── siteConfig.js          # Neutral site name, tagline, placeholder copy
    ├── hooks/.gitkeep             # Reserved for custom hooks
    ├── pages/
    │   └── PlaceholderPage.jsx    # Single reusable temporary view for all routes
    ├── styles/
    │   ├── .gitkeep
    │   └── tokens.css             # Tailwind v4 @theme static tokens + :root vars
    ├── utils/.gitkeep             # Reserved for helper functions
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
| `src/App.jsx` | Maps `APP_ROUTES` to `<Route>` elements and defines `*` fallback | Implemented & Verified |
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

- All 12 routes render `PlaceholderPage` with `title` and `path`.
- Any unmatched path (`*`) renders `PlaceholderPage` with `isNotFound={true}`.
- `PlaceholderPage` updates `document.title` via `useEffect` using `SITE_CONFIG.name`.
- Active route state uses React Router `<NavLink>` (`end={route.path === '/'}`).

## 4. Data Organization

- **Current (`src/data/`):**
  - `routes.js` — Route definitions (`path`, `label`, `title`).
  - `navigation.js` — Primary header and footer navigation links.
  - `cloudinary.js` — Cloud name, URL validation, and transformation URL helper.
  - `images.js` — Centralized branding and future page image references, including the verified Cloudinary emblem.
  - `siteConfig.js` — Site-wide name (`GICOSA`), milestone tagline (`Milestone 02 — Design System & Visual Tokens`), and placeholder description.
- **Planned:** Expand `src/data/` with replaceable modules (e.g., `home.js`, `about.js`, `members.js`, `executives.js`, `gallery.js`, `news.js`, `impact.js`, `businesses.js`, `donations.js`, `contact.js`) so no association-specific content is hardcoded in JSX.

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
| `lucide-react` | UI icons (currently only `Route` icon is imported in `PlaceholderPage.jsx`) |
| `vite` | Dev server, HMR, ESM bundling, production build into `dist/` |
| `@vitejs/plugin-react` | React Fast Refresh and JSX transform |
| `tailwindcss` / `@tailwindcss/vite` | Tailwind CSS v4 compilation inside Vite pipeline |

## 7. Planned Architecture (Not Yet Implemented)

### Implemented Layout Shells (`src/components/layout/`)

1. **Public Site Layout (`MainLayout`):** Fixed `96px` `Navbar`, `<Outlet />` content area, and responsive `Footer`. Used by `/`, `/about`, `/members`, `/executives`, `/gallery`, `/news`, `/impact`, `/businesses`, `/donate`, and `/contact`.
2. **Standalone Auth Layout (`AuthLayout`):** Minimal light-gray canvas with floating `Back to Home` pill and ambient blurred glow — no global navbar or footer. Used by `/login` and `/register`.

### Implemented Navigation Components (`src/components/navigation/`)

- `Navbar` — fixed `96px` header, scroll state, desktop navigation, mobile drawer, Escape handling, body scroll lock, and active link state.
- `BrandLink` — replaceable neutral association brand lockup reused by the header and footer.

### Planned Component Organization

- `src/components/common/` — Reusable primitives (buttons, section headers, page banners, cards, badges, search inputs, modal/lightbox).
- `src/components/layout/` — `MainLayout`, `AuthLayout`, `Footer`, page container wrappers.
- `src/components/navigation/` — `Navbar`, desktop nav list, mobile drawer/menu toggle.
- `src/pages/` — Dedicated page component per route replacing `PlaceholderPage.jsx` incrementally.
- `src/hooks/` — Reusable hooks (e.g., scroll state for `.glass-nav`, keyboard Escape handling, client-side filtering).
- `src/utils/` — Pure helpers (e.g., clipboard copy, formatting, class merging if needed).

### How to Introduce New Pages

1. Keep the route definition in `src/data/routes.js` (update metadata if needed).
2. Store replaceable copy/items in a module under `src/data/`.
3. Create the page component in `src/pages/<PageName>Page.jsx` using semantic HTML and existing design tokens/components.
4. Register the component in `src/App.jsx` inside the appropriate layout route (`MainLayout` or `AuthLayout`) instead of `PlaceholderPage`.
5. Keep `PlaceholderPage.jsx` only until all routes have real implementations (or repurpose/replace it with a dedicated `NotFoundPage.jsx` at the end).

### How to Create Reusable Components

1. Verify whether an existing CSS utility (`src/index.css`) or component already covers the need.
2. Create one focused component per file using PascalCase (`SectionHeading.jsx`).
3. Accept content and state via props rather than importing hardcoded association strings inside generic primitives.
4. Keep styling in Tailwind v4 utilities and registered tokens.

### Deployment Note (Planned)

Because `BrowserRouter` uses real URL paths (`/about`, `/members`, etc.), production hosting (e.g., Vercel, Netlify) will eventually require SPA fallback rewrites routing unknown paths to `/index.html`. No hosting configuration file exists yet.
