# Design System Documentation

Source of truth for the global visual system. The layout basis was extracted during **Milestone 02** from `https://msgoba-2-k13.vercel.app/`; the official GICOSA institutional brand palette was updated from `src/assets/images/gicosa.jpg` and is implemented in `src/styles/tokens.css`, `src/index.css`, and `index.html`.

## Registration and Profile Form Patterns

- Authentication cards use the existing green/yellow institutional palette, border, neutral surface, rounded card and shadow tokens.
- Registration uses grouped section headings, restrained pale-yellow membership notice, accessible labels, inline red validation states and green primary actions.
- Optional fields are visually labelled `(optional)` and remain outside required-field submission validation.
- Password fields reuse `AuthField` password visibility controls with a keyboard-visible icon action.
- Profile editing continues to use the shared two-column desktop and stacked mobile form pattern; section navigation contains all personal, location, career, education, support and directory/privacy routes.
- Below the `lg` breakpoint, profile section navigation uses a collapsed accessible toggle with the active section label and a dropdown menu; desktop uses the persistent left sidebar.
- Dashboard primary navigation uses sticky positioning below the header on mobile/tablet and a fixed sidebar on desktop. Keep horizontal overflow inside the mobile navigation strip rather than on the page.
- Member Directory uses a compact Featured Profiles panel with one card per daily selection, existing initials, green neutral hover states and the pale-yellow daily label. It does not use directory statistics cards or Recently Added Profiles.
- Executive profiles use existing white cards, green headings, pale neutral surfaces and consistent portrait aspect ratios. The public President message may use a prominent featured layout; empty messages are omitted.

## 1. Provenance & Accuracy Legend

- **Exact (CSS bundle):** Read directly from the reference site's compiled stylesheet (`/_next/static/chunks/16tm3pw5dsxjz.css`) and HTML `<head>`.
- **Measured (DOM / classes):** Observed directly in reference Tailwind class names, section styles, and `boundingBox()` dimensions.
- **Standard Tailwind v4:** Inherited default palette/scale matching what the reference CSS emits.
- **Not verified via JS `getComputedStyle()`:** Browser sandbox did not permit `page.evaluate()`, so live computed style inspection and `document.fonts` status queries were unavailable.

## 2. Color Palette

### Official GICOSA Brand Colors

| CSS Variable | HEX | Reference Role | Implementation |
| --- | --- | --- | --- |
| `--color-brand-green` | `#036632` | Primary navigation, buttons, active states, headings and important links |
| `--color-brand-yellow` | `#FBE230` | Secondary buttons, badges, accents and highlighted states |
| `--color-brand-dark-green` | `#024B25` | Header/footer, hover surfaces and deep green emphasis |
| `--color-brand-light-green` | `#EAF4ED` | Light selected states and soft green backgrounds |
| `--color-brand-pale-yellow` | `#FFF9D9` | Pale yellow accents and secondary-button hover |
| `--color-brand-neutral` | `#F8F9F6` | Neutral page background |
| `--color-brand-text` | `#202820` | Primary text |
| `--color-brand-muted` | `#68736B` | Muted text |
| `--color-brand-border` | `#E1E8E1` | Borders and dividers |
| `--color-brand-black` | `#030303` | High-contrast text and emblem-derived black |
| `--color-brand-white` | `#FFFFFF` | Text and surfaces on dark green |

### Dark Surface Colors — Measured (Named Semantically in Repo)

The reference uses these as arbitrary Tailwind hex classes (e.g., `bg-[#090D24]`, `bg-[#07090E]`). They were promoted to named tokens in `src/styles/tokens.css`:

| CSS Variable | HEX | Reference Usage | Implementation |
| --- | --- | --- | --- |
| `--color-surface-header` | `#024B25` | Fixed header (unscrolled) & footer background |
| `--color-surface-dark` | `#07090e` | Dark showcase bands & `/gallery` canvas | `src/styles/tokens.css` line 24 |
| `--color-surface-abyss` | `#0a0d14` | `/about` outer dark wrapper | `src/styles/tokens.css` line 25 |
| `--color-surface-night` | `#090d16` | Subtle dark overlay surface | `src/styles/tokens.css` line 26 |
| `--color-surface-void` | `#04060a` | Deepest dark overlay | `src/styles/tokens.css` line 27 |

### Neutral & Accent Colors — Exact Reference Tailwind v4 Palette

Not duplicated as custom tokens in `tokens.css` (available natively via Tailwind CSS v4 utilities):

- **Core:** White `#ffffff`, Black `#000000`
- **Grays:** `50` `#f9fafb`, `100` `#f3f4f6`, `200` `#e5e7eb`, `300` `#d1d5dc`, `400` `#99a1af`, `500` `#6a7282`, `600` `#4a5565`, `700` `#364153`, `800` `#1e2939`, `900` `#101828`
- **Slates observed in reference CSS:** `50` `#f8fafc`, `200` `#e2e8f0`, `600` `#45556c`
- **Semantic/status hues present in reference CSS bundle (not yet assigned custom tokens):** Reds (`#fef2f2`, `#ffcaca`, `#ff6568`, `#fb2c36`, `#e40014`, `#bf000f`), Ambers (`#fffbeb`, `#dd7400`, `#b75000`), Greens/Emeralds (`#dcfce7`, `#016630`, `#ecfdf5`, `#00d294`, `#00bb7f`, `#009767`, `#007956`), Blue-50 (`#eff6ff`), Purple-500 (`#ac4bff`).

## 3. Typography

### Font Families

| CSS Variable | Stack | Source / Status |
| --- | --- | --- |
| `--font-sans` | `"Satoshi", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif` | Exact primary family (`Satoshi`) + fallback stack. Loaded via Fontshare CDN in `index.html`. |
| `--font-heading` | `"Satoshi", "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif` | Matches reference (`--font-heading: "Satoshi", sans-serif`). |
| `--font-inter` | `"Inter", "Inter Fallback", Arial, sans-serif` | Loaded via Google Fonts CDN (`300;400;500;600;700;800`) in `index.html`. **Audit note:** `"Inter Fallback"` `@font-face` override metrics present on the reference are not defined in our CSS. |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | Exact match to reference CSS. |

**External Font Links (`index.html`):**
- Satoshi: `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap`
- Inter: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap`

### Type Scale — Exact (Reference `@theme`)

| Variable | Size | Line Height | Usage Observed on Reference |
| --- | --- | --- | --- |
| `--text-xs` | `0.75rem` (`12px`) | `1rem` (`16px`) | Eyebrows, stat labels, form labels, footer column headings |
| `--text-sm` | `0.875rem` (`14px`) | `1.25rem` (`20px`) | Footer links, search inputs, secondary CTAs (`13px` used in nav links/pills) |
| `--text-base` | `1rem` (`16px`) | `1.5rem` (`24px`) | Default body, mobile hero subtitle & buttons |
| `--text-lg` | `1.125rem` (`18px`) | `1.75rem` (`28px`) | Desktop hero CTAs, dark section body paragraphs |
| `--text-xl` | `1.25rem` (`20px`) | `1.75rem` (`28px`) | Tablet/small-screen hero subtitle |
| `--text-2xl` | `1.5rem` (`24px`) | `2rem` (`32px`) | Desktop hero subtitle, card headings (`h4`), footer tagline |
| `--text-3xl` | `1.875rem` (`30px`) | `2.25rem` (`36px`) | Mobile `h1`/`h2`/`h3`, desktop event/quote headings |
| `--text-4xl` | `2.25rem` (`36px`) | `2.5rem` (`40px`) | Desktop bio/event/president quote headings |
| `--text-5xl` | `3rem` (`48px`) | `1` | Stat figures on desktop, `sm:` section titles |
| `--text-6xl` | `3.75rem` (`60px`) | `1` | Desktop feature section `h2` |
| `--text-7xl` | `4.5rem` (`72px`) | `1` | Desktop hero `h1`, inner page banner `h1`, archives/events `h2` |
| `--text-8xl` | `6rem` (`96px`) | `1` | Declared in reference `@theme` |

### Weights, Line Heights & Letter Spacing

- **Font Weights:** `light` `300`, `normal` `400`, `medium` `500`, `semibold` `600`, `bold` `700`, `black` `900`.
- **Line Heights:** `--leading-display: 1.05`, `--leading-heading: 1.1`, `--leading-subheading: 1.2`, `--leading-tight: 1.25`, `--leading-snug: 1.375`, `--leading-relaxed: 1.625`.
- **Letter Spacing:** `--tracking-tighter: -0.05em`, `--tracking-tight: -0.025em`, `--tracking-wide: 0.025em`, `--tracking-wider: 0.05em`, `--tracking-widest: 0.1em`, `--tracking-eyebrow: 0.2em`, `--tracking-eyebrow-wide: 0.3em`.

## 4. Spacing, Containers, Radii, Shadows & Blur

### Spacing & Containers (`src/styles/tokens.css`)

| Variable | Value | Role |
| --- | --- | --- |
| `--spacing` | `0.25rem` (`4px`) | Base Tailwind spacing unit |
| `--header-height` | `6rem` (`96px`) | Measured fixed header height on desktop/tablet/mobile |
| `--section-py-compact` | `4rem` (`64px`) | Directory & Archives vertical padding (`py-16`) |
| `--section-py-default` | `5rem` (`80px`) | Foundation & Mission/Vision vertical padding (`py-20`) |
| `--section-py-spacious` | `6rem` (`96px`) | Featured & Events vertical padding (`py-24`) |
| `--container-content` | `85rem` (`1360px`) | Shared content width; page containers use `12px` mobile / `32px` `md+` gutters |
| `--container-prose` | `42rem` (`672px`) | `max-w-2xl` |
| `--container-narrow` | `48rem` (`768px`) | `max-w-3xl` |
| `--container-form` | `28rem` (`448px`) | `max-w-md` (reference `/login` & `/register` cards) |
| `--container-form-wide` | `36rem` (`576px`) | `max-w-xl` (reference `/join` card) |

### Border Radii — Exact

- `--radius-lg`: `0.5rem` (`8px`) — Hero primary/secondary buttons
- `--radius-xl`: `0.75rem` (`12px`) — Inputs, icon badges, inner action buttons
- `--radius-2xl`: `1rem` (`16px`) — Content cards, portraits
- `--radius-3xl`: `1.5rem` (`24px`) — Auth & join modal cards
- Pills: `9999px` (`rounded-full`) — Header CTAs, dark pill CTAs, search inputs

### Shadows & Glassmorphism — Exact

- `--shadow-nav-green`: `0 4px 14px 0 rgba(3, 102, 50, 0.39)`
- `--shadow-nav-green-hover`: `0 6px 20px rgba(3, 102, 50, 0.23)`
- `--shadow-nav-yellow`: `0 4px 14px 0 rgba(251, 226, 48, 0.39)`
- `--shadow-nav-yellow-hover`: `0 6px 20px rgba(251, 226, 48, 0.23)`
- `--shadow-glass-nav`: `0 4px 30px rgba(0, 0, 0, 0.1)`
- `--shadow-glass-dark`: `0 4px 30px rgba(0, 0, 0, 0.5)`
- `--shadow-card`: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)`
- `--shadow-card-elevated`: `0 25px 50px -12px rgba(0, 0, 0, 0.25)`
- `--text-shadow-sm`: `0 2px 4px rgba(0, 0, 0, 0.5)`

### Blur & Transitions — Exact

- Blurs: `--blur-sm: 8px`, `--blur-md: 12px`, `--blur-xl: 24px`, `--blur-2xl: 40px`, `--blur-3xl: 64px`
- Default transition: `0.15s cubic-bezier(0.4, 0, 0.2, 1)`
- UI transition (`--transition-ui`): `300ms cubic-bezier(0.4, 0, 0.2, 1)`

## 5. Responsive Breakpoints & Mobile Observations

Breakpoints in `src/styles/tokens.css` (standard Tailwind v4):
- `sm`: `40rem` (`640px`)
- `md`: `48rem` (`768px`)
- `lg`: `64rem` (`1024px`)
- `xl`: `80rem` (`1280px`)
- `2xl`: `96rem` (`1536px`)

Observed reference behavior:
- **Desktop (`1440px`):** Inline 10-link header + 2 pill CTAs; 2-column hero (`h1` `72px`, subtitle `24px`, side-by-side CTAs, `512×640px` `4:5` image); `64px` container padding (`md:px-16`); 4-col stats strip & footer.
- **Tablet (`768px`):** Desktop nav collapses to `40×40px` hamburger below `1024px`; hero stacks vertically (`h1` `72px`, side-by-side CTAs, centered `384×480px` image); Mission/Vision and Footer use 2 columns.
- **Mobile (`390px`):** Container horizontal padding drops to `16px` (`px-4`); hero `h1` scales to `30px` (`leading 1.05`), subtitle & body to `16px`, section headings to `30px`; CTAs stack full-width (`px-6 py-4`); stats strip uses 2 columns; cards and footer collapse to 1 column.

## 6. Tailwind CSS v4 Conventions & Reusable Classes

- Uses `@theme static { ... }` in `src/styles/tokens.css` so every variable is emitted to `:root` even when not yet referenced in templates. *(Audit note: line 4 comment currently writes `(@theme)` while line 10 actually uses `@theme static`.)*
- Base rules live in `@layer base` in `src/index.css` so utilities always win cascade order.
- Reusable `@layer components` utilities in `src/index.css`:

| Class | Purpose | Usage / Verification Status |
| --- | --- | --- |
| `.site-container` | Centered `1360px` max-width container (`12px` mobile / `32px` `md+` padding) | Shared page and footer gutters; navbar explicitly retains its `1280px` max width and `16px` / `64px` padding |
| `.type-section-title` | Responsive heading (`30px` → `48px` → `60px`) | Used in `PlaceholderPage.jsx` — verified |
| `.type-body` | `16px`, light `300`, `1.625` leading | Used in `PlaceholderPage.jsx` — verified |
| `.type-caption` | `12px`, semibold, uppercase, `0.1em` tracking | Used in `PlaceholderPage.jsx` — verified |
| `.section-space`, `-compact`, `-spacious` | Vertical section padding (`80px` / `64px` / `96px`) | Implemented, **not yet used on live pages** |
| `.type-display`, `.type-page-title`, `.type-card-title`, `.type-body-lg`, `.eyebrow-label` | Reference typography presets | Implemented, **not yet used on live pages** |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline-green`, `.btn-brand-green`, `.btn-pill` | Institutional button presets | Implemented; use green for primary and yellow for secondary emphasis |
| `.glass-nav`, `.glass-dark`, `.text-shadow-sm` | Exact glassmorphism & text-shadow helpers | Implemented, **not yet used on live pages** |

## 8. Registration and Onboarding States

Milestone 07 uses the existing auth-card, border, text, button, light-green, pale-yellow, and red validation tokens. Registration fields use `rounded-xl` inputs, `12px` mobile gutters, two-column desktop/tablet groups, and independent password visibility controls. Consent uses a native checkbox with a clearly associated inline notice. Success states use a light-green success panel and a pale-yellow privacy distinction panel. The onboarding preview uses a compact numbered list and a single animated-free progress track, keeping it visible and usable at all required viewports.

## 9. Member Dashboard and Profile UI

The dashboard reuses the institutional green, yellow, neutral, border, text and light-green tokens. Desktop uses a `256px` sidebar and a max-width content area; tablet and mobile use compact horizontal dashboard navigation. Cards use `rounded-2xl`, `rounded-3xl` for welcome panels, `rounded-xl` inputs, existing card/button shadows, and visible green focus rings. Progress uses green tracks on light-green backgrounds. Privacy options and account settings use single-select-style cards and native checkboxes without introducing additional palette or dependencies.

Milestone 09 uses the same cards and focus patterns for skills, services, businesses, support requests, mentorship and community contributions. Empty states, status badges, destructive-action confirmation dialogs and pale-yellow dummy-data labels communicate demo behavior without adding warning-heavy decoration.

## 10. Cloudinary Emblem Delivery

The shared header and footer brand lockup uses `CloudinaryImage` with the verified emblem:

- Public ID: `gicosa-logo`
- Secure URL: `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`

The image preserves its original aspect ratio with `object-contain`. It uses the same GICOSA branding and is responsive at all header widths.

## 7. Homepage Implementation

Milestone 04 introduces Homepage-only components under `src/components/home/`:

- `HomePage.jsx` composes the complete route
- `HeroSection.jsx`
- `HighlightsStrip.jsx`
- `FoundationSection.jsx`
- `MissionVisionSection.jsx`
- `NetworkSection.jsx`
- `PrincipalSection.jsx`
- `PresidentSection.jsx`
- `ArchivesSection.jsx`
- `GatheringsSection.jsx`

Homepage copy is centralized in `src/data/home.js`. Official association-specific facts and media are deliberately not invented. The hero image and emblem are configured through `IMAGES.home.hero` and `IMAGES.branding.emblem` in `src/data/images.js`; no local emblem file is required.

Since the pre-Milestone 15 public Events improvement, `GatheringsSection.jsx` doubles as the homepage Upcoming Gatherings section: it renders the shared Events dataset through the public visibility helpers (drafts excluded; demo records displayed with explicit Demo Data labelling), spotlights the selected featured event through `selectPublicFeaturedEvent` (a verified upcoming published GICOSA Hangout first, otherwise the featured yearly set reunion demonstration record), shows up to three upcoming event cards via `PublicEventCard`, and otherwise falls back to the shared empty-state component. The public Events page, its detail route, and the event cards reuse existing institutional tokens, section spacing, card, badge, hero, and empty-state primitives only — no new design tokens or global styles were added.

## 11. Member Directory

The dashboard directory uses white bordered cards, light-green initials avatars, small pale-yellow demo labels, and compact filter controls consistent with the existing dashboard. Search and six native selects are keyboard-accessible with visible green focus rings; the view switch announces its pressed state. The member preview uses a responsive, scrollable overlay with a labelled dialog, Escape dismissal, focus return and a mobile bottom-sheet treatment. Private records are not represented by hidden cards. Empty states use concise guidance and a clear-all action. No new palette, font, image dependency or global token was introduced.

## 12. Administrator Portal and Role Badges

The `/admin` portal reuses the existing GICOSA institutional tokens with a distinct deep forest-green sidebar (`bg-brand-dark-green`) and golden-yellow active navigation state (`bg-brand-yellow text-brand-black`) to visually distinguish administration from the white-sidebar member dashboard while keeping both portals unmistakably GICOSA. Role badges map consistently across portals: `MEMBER` (neutral bordered pill), `ADMIN` (light-green pill with dark-green text), and `SUPER_ADMIN` (pale-yellow/yellow pill with black text). Sample/demo data warnings use `bg-brand-pale-yellow` with black text. Data tables automatically swap to stacked cards below `md`. No new colors, fonts, shadows, or chart/UI dependencies were introduced.

## 13. Admin Member Management & Profile Review UI

Milestone 12 reuses the same institutional token set: white `rounded-2xl`/`rounded-3xl` cards on the neutral admin canvas, green/yellow completion progress tracks (`bg-brand-green` for complete, `bg-brand-yellow` for incomplete), light-green initials avatars, pale-yellow demo badges, red-50/red-800 suspended and validation states, and visible green focus rings. The roster uses a desktop table and stacked cards below `lg`, matching the portal's existing responsive table convention. The status confirmation modal reuses the established dialog treatment (`role="dialog"`, backdrop, `shadow-card-elevated`) with red emphasis for suspension and green for reactivation. No new design tokens, fonts, images, shadows, or UI dependencies were introduced.

## 14. Events and Announcements Management UI

Milestone 13 extends the same institutional visual language without adding tokens, fonts, or dependencies:
- **Event Status & Timing Badges:** Published/Upcoming (`bg-brand-light-green text-brand-dark-green`), Draft (`bg-brand-pale-yellow text-brand-black`), Completed/Past (`bg-brand-neutral text-brand-muted`/`text-brand-text`), and Featured (`bg-brand-yellow text-brand-black`).
- **Announcement Priority Distinction:** `NORMAL` uses clean white bordered cards; `IMPORTANT` adds a `border-l-4 border-l-brand-yellow` accent, subtle `bg-brand-pale-yellow/40` tint, pale-yellow badge, and detail banner; `URGENT` adds a `border-l-4 border-l-red-600` accent, subtle `bg-red-50/35` tint, red badge, and red detail banner.
- **Event Cover Images & Fallbacks:** `EventCoverImage` wraps `CloudinaryImage` inside `aspect-[16/9]` containers with a forest-green branded fallback card when empty or on load error; emblem presets use `object-contain` on a neutral background.
- **Confirmation Dialogs:** `ContentConfirmModal` matches `MemberStatusConfirmModal` with tone variants (`danger`, `warning`, `primary`, `neutral`).

## 15. Communications, Notifications, Reports & Admin Settings UI

Milestone 14 extends the same institutional tokens (`#036632` primary green, `#FBE230` accent yellow, `#030303`/brand black text, `#FFFFFF` surfaces, brand dark green `#024B25`, light green, pale yellow, neutral surface, and brand border) without adding fonts, tokens, chart libraries, or UI packages:

- **Simulation & Demo Labelling:** Pale-yellow `FlaskConical` pills (`bg-brand-pale-yellow`, `border-brand-yellow/80`, `text-brand-black`) and light-green `Derived From Live Demo State` pills mark demo/simulated features. Every channel label carries `(simulation only)` except `IN_APP` (`In-app notification`), and cards/banners explicitly state that no real email, SMS, or WhatsApp message is transmitted.
- **Communication Status & Priority Badges:** Status pills distinguish `DRAFT` (neutral), `SCHEDULED` (pale yellow / yellow border), `SENT` (light green / dark green, labelled simulated), and `FAILED` (red-50 background, red-700/800 text). Priority badges differentiate `URGENT` (red tones), `IMPORTANT` (pale yellow), and `NORMAL` (neutral/light green).
- **Summary Stat Cards:** Communications summary uses five white `rounded-2xl border border-brand-border` cards (`grid-cols-1` base, `sm:grid-cols-2`, `lg:grid-cols-3`, `xl:grid-cols-5`) with tinted icon tiles (`bg-brand-light-green text-brand-green`, `bg-brand-pale-yellow text-brand-black`, `bg-red-50 text-red-700`, `bg-brand-neutral`) and large bold figures. Member Notification Centre uses a summary banner card with unread emphasis.
- **Responsive History Table ↔ Cards (`lg` breakpoint):** Communications history renders a desktop `<table>` inside `hidden overflow-x-auto lg:block` and a stacked `<ul className="... lg:hidden">` card list below `lg` (`1024px`), matching the M12 admin roster convention. Compact mode (`adminSettings.compactTables`) switches desktop `<td>` vertical padding from `py-4` to `py-2` live.
- **Composer, Inline Details & Filter Bars:** The composer is a white `rounded-3xl` section card with labelled inputs (`#comm-title`, `#comm-category`, `#comm-priority`, `#comm-channel`, `#comm-audience`, `#comm-sector`, `#comm-schedule`, `#comm-body`), `aria-invalid` + linked red error text, and action buttons (`Save as Draft`/`Save Draft Changes` light-green, `Schedule (Simulate)` pale-yellow, `Preview` bordered white, `Preview & Send (Simulate)` solid green). Details open in an inline `section` (`#comm-detail-heading`) focused/scrolled into view rather than a modal. Filter bars wrap search plus native `select` controls with visible green focus rings.
- **Modals & Confirmation Dialogs:** `CommunicationPreviewModal` and `ContentConfirmModal` render fixed inset overlays with `bg-black/50`-style dark backdrops, centred white `rounded-3xl` panels with `max-h` overflow scrolling, `role="dialog"` / `aria-modal="true"`, Escape dismissal, and labelled close/cancel actions. Preview sample recipient lists show display-safe fields only (name, sector, location, status, role) inside neutral bordered list items.
- **Notification Centre & Preferences Controls:** Notification items are white cards with unread visual emphasis, priority/category pills, explicit `Mark as read` buttons, and expandable `View details`/`Hide details` toggles with `aria-expanded`. Notification Preferences uses grouped checkbox grids (`sm:grid-cols-2` for channels, category rows with descriptions) and native checkboxes with accessible names (`channel-*`, `category-*`).
- **Dependency-Free Report Bars & Settings Tabs:** Report distributions render as accessible horizontal bar tracks (`h-2.5 rounded-full bg-brand-neutral` track, inner `bg-brand-green` / `bg-brand-yellow` / `bg-brand-dark-green` fill with `role="img"` and `aria-label` carrying exact count). Admin Settings uses an ARIA tablist with horizontal wrapping/tab buttons, active green/white contrast, keyboard arrow/Home/End navigation, red-bordered invalid inputs (`border-red-400` / `aria-invalid`), green `role="status"` save banners, and `ContentConfirmModal` for reset-to-defaults. All pages have zero horizontal overflow at `1440px`, `768px`, and `390px`.
