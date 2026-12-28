# Milestone 02 Record: Design System and Visual Reconnaissance

- **Milestone:** 02
- **Title:** Design System and Visual Reconnaissance
- **Final Status:** **COMPLETE AND APPROVED**
- **Commit Hash:** `c669a3d` (full: `c669a3dd8ebd7cec4c1f00e0ead76cf731b0a63f`)
- **Commit Message:** `feat: establish global design system and visual tokens`
- **Commit Date:** `2026-12-28 20:35:37 +0100`
- **Branch:** `master` (local only; not pushed)

## 1. Original Objective

Inspect the reference website (`https://msgoba-2-k13.vercel.app/`) across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) plus accessible inner pages, extract its visual design system with visual fidelity as top priority, and implement centralized design tokens, typography, base global styles, and a minimal set of reusable styling utilities.

## 2. Scope

**In scope:**
- Browser reconnaissance of reference homepage and accessible inner routes.
- Token extraction (colors, fonts, type scale, spacing, containers, radii, shadows, blurs, transitions, breakpoints).
- Implementation in `src/styles/tokens.css`, `src/index.css`, and `index.html`.
- Minimal alignment of `PlaceholderPage.jsx` and `src/data/siteConfig.js` to verify tokens visually.
- Browser verification, build verification, documentation update, and commit.

**Out of scope:**
- Navbar, footer, homepage sections, inner page designs, authentication UI, backend logic.

## 3. Implementation Details

- **Reference reconnaissance findings:**
  - Read exact CSS custom properties, `@font-face` rules, class styles, and utility tokens directly from the reference site's compiled CSS bundle (`/_next/static/chunks/16tm3pw5dsxjz.css`).
  - Documented homepage structure, responsive shifts (`1440px`, `768px`, `390px`), inner routes (`/about`, `/members`, `/gallery`, `/donate`, `/login`, `/join` visually captured; `/news`, `/executives`, `/impact`, `/businesses`, `/contact`, `/register` confirmed HTTP `200`; `/events` redirected to `/gallery`; `/privacy` and magazine PDF RSC prefetch returned HTTP `404`).
- **Design tokens (`src/styles/tokens.css`):**
  - Declared using Tailwind CSS v4 **`@theme static`** (after initial verification caught plain `@theme` omitting unused tokens such as `--color-brand-silver` and `--color-surface-navy` from `:root`).
  - Brand colors: `#1f1d6b` (`brand-blue`), `#e31b23` (`brand-red`), `#f8f7f4` (`brand-ivory`), `#111827` (`brand-slate`), `#d9dce3` (`brand-silver`).
  - Dark surface colors measured from reference: `#090d24`, `#07090e`, `#0a0d14`, `#090d16`, `#04060a`.
  - Complete type scale (`12px`–`96px`), weights (`300`–`900`), leading, tracking, spacing (`4px` base), container widths, border radii (`8px`–`24px`), shadows, blur tokens, transitions, breakpoints, and semantic `:root` vars (`--section-py-*`, `--header-height`, `--text-shadow-sm`, `--transition-ui`).
- **Typography (`index.html`):**
  - Added Fontshare preconnect/stylesheet for **Satoshi** (`300, 400, 500, 700, 900`).
  - Added Google Fonts preconnect/stylesheet for **Inter** (`300..800`) as secondary fallback.
  - Set `class="h-full antialiased"` on `<html>` and flex layout classes on `<body>`/`#root`.
- **Global styles & reusable utilities (`src/index.css`):**
  - `@layer base`: `box-sizing: border-box`, smooth scrolling, body ivory/slate defaults, heading font family, responsive media defaults, button/input font inheritance, `::selection` (`#e31b23` / `#ffffff`).
  - `@layer components`: `.site-container`, `.section-space`, `.section-space-compact`, `.section-space-spacious`, `.type-display`, `.type-page-title`, `.type-section-title`, `.type-card-title`, `.type-body`, `.type-body-lg`, `.type-caption`, `.eyebrow-label`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline-red`, `.btn-brand-blue`, `.btn-pill`, `.glass-nav`, `.glass-dark`, `.text-shadow-sm`.
- **Placeholder alignment:** Updated `src/pages/PlaceholderPage.jsx` to use `bg-brand-ivory`, `text-brand-slate`, `bg-brand-blue`, `text-brand-red`, `.site-container`, `.type-section-title`, `.type-body`, and `.type-caption`. Updated `src/data/siteConfig.js` tagline to `Milestone 02 — Design System & Visual Tokens`.

## 4. Files Involved

- **Created:** `src/styles/tokens.css`
- **Modified:** `index.html`, `src/index.css`, `src/pages/PlaceholderPage.jsx`, `src/data/siteConfig.js`, `PROJECT_STATUS.md`
- **Diff summary:** `6 files changed, 587 insertions(+), 53 deletions(-)`

## 5. Testing & Verification

- **Static token check:** Verified all checked tokens (`--color-brand-*`, `--color-surface-*`, `--font-*`, `--shadow-*`, `--radius-*`, `--container-content`, `--section-py-default`, `Satoshi`, `.bg-brand-*`, `.text-brand-*`, `.site-container`, `.type-section-title`, `.type-body`, `.glass-nav`, `.glass-dark`, `::selection`) emitted in compiled CSS (`True` for every item).
- **Route HTTP check:** All 12 routes returned HTTP `200` with `<div id="root">`.
- **Local browser check (`http://127.0.0.1:4175/`):**
  - Desktop (`1440×900`) and Mobile (`390×844`) visual checks passed with no horizontal overflow.
  - Verified active pill updates and title changes across `/`, `/about`, `/members`, and `/login`.
  - Console errors: `0`. Same-origin network requests: `17/17` returned `200 OK`.
- **Final production build (`npm run build`):**
  - `dist/index.html` — `1.16 kB` (gzip `0.56 kB`)
  - `dist/assets/index-_owP5A6L.css` — `17.50 kB` (gzip `4.40 kB`)
  - `dist/assets/index-Bzm7mF2f.js` — `262.43 kB` (gzip `83.95 kB`)
  - Built in `1.40s`.

## 6. Known Limitations

- Direct JS `getComputedStyle()` / `document.fonts` queries were unavailable in the browser worker sandbox; values were extracted directly from the reference CSS bundle and DOM bounding boxes instead.
- Local browser verification network log only captured same-origin requests to `127.0.0.1:4175` (not external Fontshare/Google Fonts CDN calls), though both `<link>` tags are present and Satoshi renders visually.
- Minor comment mismatch: `src/styles/tokens.css` line 4 comment says `(@theme)` while line 10 uses `@theme static`.
- `"Inter Fallback"` `@font-face` override metrics are not declared in our CSS.
- Reusable classes not yet used in `PlaceholderPage.jsx` (`.section-space*`, `.type-display`, `.type-page-title`, `.type-card-title`, `.type-body-lg`, `.eyebrow-label`, `.btn*`, `.glass-nav`, `.glass-dark`, `.text-shadow-sm`) are implemented but not yet exercised visually on live pages.
- Tailwind CSS v4 scans Markdown files by default, so class names cited inside `.md` docs slightly enlarge the CSS bundle unless excluded via `@source not`.
