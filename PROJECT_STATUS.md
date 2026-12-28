# Project Status

## Current Milestone

**Milestone 02: Design System and Visual Reconnaissance** — Complete (awaiting approval before proceeding to Milestone 03).

## Completed in Milestone 01

- Initialized React + Vite (JavaScript, ES Modules) frontend project.
- Configured Tailwind CSS v4 using the official `@tailwindcss/vite` plugin.
- Installed core dependencies: `react`, `react-dom`, `react-router-dom`, `lucide-react`.
- Established the full `src/` directory architecture (`assets/images`, `assets/icons`, `components/common`, `components/layout`, `components/navigation`, `pages`, `data`, `hooks`, `utils`, `styles`).
- Centralized route configuration in `src/data/routes.js` and site metadata in `src/data/siteConfig.js`.
- Configured React Router DOM with all 12 required routes plus a `*` fallback route.
- Created a reusable `PlaceholderPage` component, `.gitignore`, `README.md`, and `PROJECT_STATUS.md`.
- Committed as `a6bea31` (`chore: initialize React application and project architecture`).

## Completed in Milestone 02

### Reference Website Reconnaissance (`https://msgoba-2-k13.vercel.app/`)

- Inspected homepage and accessible inner routes at Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`).
- Extracted exact Tailwind v4 `@theme` tokens, color values, fonts, glassmorphism utilities, shadows, radii, and layout dimensions directly from the reference site's compiled CSS bundle and DOM bounding boxes.
- Audited inner routes:
  - Accessible (HTTP 200): `/`, `/about`, `/news`, `/members`, `/executives`, `/gallery`, `/impact`, `/businesses`, `/donate`, `/contact`, `/login`, `/register`, `/join`.
  - Redirect: `/events` resolves to `/gallery`.
  - Broken on reference: `/privacy` (404) and `/MSGOBA-10th-Anniversary-Magazine.pdf?_rsc=...` (404 on Next.js RSC prefetch).

### Extracted Design Tokens (`src/styles/tokens.css`)

Configured using Tailwind CSS v4 `@theme static` so every token is emitted to `:root` immediately:

- **Brand Colors:**
  - `--color-brand-blue`: `#1f1d6b`
  - `--color-brand-red`: `#e31b23`
  - `--color-brand-ivory`: `#f8f7f4`
  - `--color-brand-slate`: `#111827`
  - `--color-brand-silver`: `#d9dce3`
- **Dark Surface Colors (measured from reference sections):**
  - `--color-surface-navy`: `#090d24` (header & footer)
  - `--color-surface-dark`: `#07090e` (dark showcase bands & gallery canvas)
  - `--color-surface-abyss`: `#0a0d14` (about dark wrapper)
  - `--color-surface-night`: `#090d16` (overlay surface)
  - `--color-surface-void`: `#04060a` (deepest dark overlay)
- **Standard Neutrals Used in Reference:** Tailwind v4 gray scale (`#f9fafb`, `#f3f4f6`, `#e5e7eb`, `#d1d5dc`, `#99a1af`, `#6a7282`, `#4a5565`, `#364153`, `#1e2939`, `#101828`), white (`#ffffff`), black (`#000000`).
- **Spacing & Containers:** `4px` base grid (`--spacing: 0.25rem`); header height `96px` (`6rem`); section vertical padding `64px` (compact), `80px` (default), `96px` (spacious); resolved desktop `.container` width `1280px` (`80rem`); form card widths `448px` (`max-w-md`) and `576px` (`max-w-xl`).
- **Border Radii:** `lg` `8px`, `xl` `12px`, `2xl` `16px`, `3xl` `24px`, pills `9999px`.
- **Shadows:** `--shadow-nav-blue`, `--shadow-nav-blue-hover`, `--shadow-nav-red`, `--shadow-nav-red-hover`, `--shadow-glass-nav`, `--shadow-glass-dark`, `--shadow-card`, `--shadow-card-elevated`, and `--text-shadow-sm`.
- **Breakpoints:** Standard Tailwind v4 breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`).

### Typography & Font Choices

- **Primary Sans & Headings:** `Satoshi` (`300, 400, 500, 700, 900`) loaded via Fontshare CDN (`https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap`), matching the reference exactly.
- **Secondary / Fallback Sans:** `Inter` (`300..800`) loaded via Google Fonts (`display=swap`), matching the reference's declared fallback variable.
- **Type Scale:** `--text-xs` (`12px`) through `--text-8xl` (`96px`), display leading `1.05`, section heading leading `1.1–1.25`, body leading `1.625`, eyebrow tracking `0.2em` / `0.3em`.

### Global Styles & Reusable Utilities (`src/index.css`)

- Low-specificity `@layer base`: `box-sizing: border-box`, smooth scrolling, body ivory background & slate text, Satoshi font family, font smoothing, responsive media defaults, button/input font inheritance, and `::selection` (`#e31b23` background, white text).
- Minimal `@layer components` utilities: `.site-container`, `.section-space*`, `.type-display`, `.type-page-title`, `.type-section-title`, `.type-card-title`, `.type-body`, `.type-body-lg`, `.type-caption`, `.eyebrow-label`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline-red`, `.btn-brand-blue`, `.btn-pill`, `.glass-nav`, `.glass-dark`, `.text-shadow-sm`.

### Responsive Observations

- **Desktop (`1440px`):** Fixed `96px` header with logo, 10 inline nav links, `Magazine` & `Login` pills. Hero displays 2-column row (`h1` `72px` / `leading 1.05`, subtitle `24px`, side-by-side CTAs, `4:5` image `512×640px`). Resolved container width `1280px` with `64px` horizontal padding (`md:px-16`). Stats strip 4-col; footer 4-col (`482px` tall).
- **Tablet (`768px`):** Desktop nav switches to `40×40px` hamburger below `1024px`. Hero stacks vertically with `72px` `h1`, `24px` subtitle, side-by-side CTAs, centered `384×480px` hero image. Stats strip stays 4-col; Mission/Vision and Footer switch to 2-col.
- **Mobile (`390px`):** Container horizontal padding drops to `16px` (`px-4`). Hero `h1` scales to `30px`, subtitle and body to `16px`, section headings to `30px`. CTAs stack full-width (`px-6 py-4`). Stats strip collapses to 2-col; cards and footer collapse to 1-col (`1066px` tall).

### Estimated Values & Reference Inspection Limitations

- **Direct `getComputedStyle()` / `document.fonts` JS queries:** Unavailable inside the browser worker sandbox. Instead, exact rules and custom properties were read directly from the reference site's loaded stylesheet (`/_next/static/chunks/16tm3pw5dsxjz.css`), DOM classes, and `boundingBox()` measurements.
- **External font CDN logging:** The local verification browser check confirmed `<link>` tags loaded and Satoshi rendered visually, though its same-origin network logger only recorded requests to `127.0.0.1:4175` (not external Fontshare/Google Fonts CDN calls).
- **No invented values:** All core brand hexes, radii, shadows, glassmorphism rules, and type scales come directly from the reference CSS bundle.

### Files Created / Modified in Milestone 02

- Created: `src/styles/tokens.css`
- Modified: `index.html`, `src/index.css`, `src/pages/PlaceholderPage.jsx`, `src/data/siteConfig.js`, `PROJECT_STATUS.md`

## Outstanding Tasks (Future Milestones)

- **Navigation & Layout Shell:** Shared header, responsive mobile navigation, footer, and page wrappers.
- **Content & Data Modeling:** Replaceable association data files and media assets.
- **Public Pages:** Implement Home (`/`), About (`/about`), Members (`/members`), Executives (`/executives`), Gallery (`/gallery`), News (`/news`), Impact (`/impact`), Businesses (`/businesses`), Donate (`/donate`), and Contact (`/contact`).
- **Authentication Pages:** Implement Login (`/login`) and Register (`/register`) interfaces and flows.
- **QA & Accessibility:** Responsive verification, keyboard/screen-reader accessibility checks, and final polish.
- **Deployment:** Configure production hosting and SPA rewrite rules for client-side routing.

## Notes

- No navbar, footer, homepage, or inner page implementations have been started yet per Milestone 02 scope.
- Git repository remains local (not pushed to GitHub).
