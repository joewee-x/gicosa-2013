# Reference Website Analysis

Reconnaissance findings from inspecting `https://msgoba-2-k13.vercel.app/` during Milestones 02 and 05.

> **Important Note on Inspection Depth:**
> - The Milestone 02 notes below are a historical snapshot of the earlier inspection.
> - Before Milestone 05 implementation, all nine planned public inner routes were visited individually. Their rendered page structure, heading hierarchy, and visible controls were inspected at desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) viewports.
> - The reference `/members` page exhibited horizontal overflow at the inspected desktop and tablet widths. External media requests sometimes returned 404 or aborted during navigation; these were reference-site issues, not evidence that the corresponding assets are available for GICOSA.
> - All content values on the reference belong to the original association and **must be replaced** with the user's own association data when building pages.

---

## Global Shell Components

### 1. Header / Navigation Bar
- **Purpose:** Persistent primary site navigation across all public pages (omitted on `/login`, `/register`, `/join`).
- **Visual Structure:** Fixed top bar (`96px` tall, `py-5`), `bg-[#090D24]` unscrolled transitioning to `.glass-nav` (`rgba(31,29,107,0.85)` + `blur(12px)`) when scrolled.
- **Left:** Logo lockup (`rounded-xl` white icon badge + two-line association title / class label).
- **Center/Right (Desktop `>= 1024px`):** 10 inline links (`text-[13px] font-bold whitespace-nowrap`, `text-white/90`, active/hover `text-brand-red`): Home (`/`), About (`/about`), News & Articles (`/news`), Members (`/members`), Executives (`/executives`), Gallery (`/gallery`), Impact (`/impact`), Businesses (`/businesses`), Donate (`/donate`), Contact (`/contact`).
- **Action Pills:** White `Magazine` pill (`text-brand-red`, `--shadow-nav-blue`) linking to a PDF, and red `Login` pill (`bg-brand-red text-white`, `--shadow-nav-red`) linking to `/login`.
- **Responsive:** Desktop links and pills hide below `1024px` (`lg`), replaced by a `40×40px` hamburger toggle button. Mobile drawer contents/animation were **not yet inspected open**.
- **Implementation Status:** Implemented in **Milestone 03**. Desktop navigation begins at `1280px`; the mobile drawer is used below `1280px`.

### 2. Footer
- **Purpose:** Secondary navigation, association tagline, social links, and credits across public pages.
- **Visual Structure:** `bg-[#090D24]`, `border-t border-white/10`, `pt-20 pb-10` (`482px` desktop, `786px` tablet, `1066px` mobile).
- **Main Grid:** 4 columns on `lg+`, 2 columns on `md`, 1 column on mobile. Brand tagline heading (`text-2xl md:text-3xl font-light text-white` with red accent phrase), uppercase `text-xs tracking-widest` column headings, `text-sm text-brand-silver/70 hover:text-white hover:translate-x-1` links, and circular `40×40px` social buttons (`bg-white/5 border border-white/10`, hover `bg-brand-red`).
- **Links Observed:** `/members`, `/gallery`, `/events`, `/impact`, `/businesses`, `/donate`, `/login`, `/join`, `/contact`, `/privacy` (**returned 404 on reference**), plus external links.
- **Implementation Status:** Implemented in **Milestone 03** as a responsive 4-column footer using neutral placeholder identity and copy.

---

## Page-by-Page Breakdown

### 1. Homepage (`/`) — *Fully Inspected*
- **Purpose:** Primary showcase introducing the association, its heritage, leadership, community, archives, and upcoming gatherings.
- **Visual Structure:** Alternating crisp white (`#ffffff`), ivory (`#f8f7f4`), and deep dark (`#07090e`) full-bleed bands.
- **Main Sections Observed:**
  1. **Hero (`min-h-svh`, `bg-white`, `pt-38 pb-16`):** 2-column desktop layout (`flex-col lg:flex-row`). `h1` (`text-3xl sm:text-4xl md:text-7xl leading-[1.05] tracking-tight`, brand-blue accent span), light subtitle (`text-base sm:text-xl md:text-2xl`), primary red CTA (`rounded-lg`), secondary outline CTA (`rounded-lg border-gray-300`), sharp `4:5` hero image (`512×640px` desktop), followed by a 4-column stats strip (`border-t border-gray-100`).
  2. **Foundation / Heritage Section (`py-20`):** Eyebrow label (`tracking-[0.3em] uppercase text-xs text-brand-red`), large `h3` (`text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]`), light body text, `4:5` sharp image (stacks above text on mobile).
  3. **Featured Tribute / Fr. Fraser (`py-24`, dark band):** `h2` (`text-3xl sm:text-5xl md:text-6xl`), `3:4` `rounded-2xl object-cover object-top` portrait, bio text and headings.
  4. **President's Desk (`py-24`, dark band):** `4:5` `rounded-2xl` portrait with `.glass-dark` overlay badge, quote heading (`text-xl sm:text-3xl md:text-4xl`), left-bordered pull quote (`border-l-2 border-brand-red`).
  5. **Testimonials & Mission/Vision (`py-20`):** 2-column desktop/tablet card grid (`bg-white p-8 md:p-12 border border-gray-100 rounded-2xl shadow-lg`) with `h4` uppercase headings (`text-brand-red` vs `text-brand-blue`).
  6. **Directory Teaser & Archives (`py-16`):** Eyebrow (`tracking-[0.2em]`), dark pill CTA (`Open Vault`, `bg-brand-slate rounded-full`), large `h2` (`md:text-7xl`).
  7. **Upcoming Gatherings / Events (`py-24`):** Event title (`md:text-4xl`), `Reserve Seat` dark pill CTA, `View All Events` uppercase text link (`/events`).
- **Reusable Components:** Eyebrow label, section heading block, stat item, Mission/Vision card, portrait frame with glass badge, pill & rectangular CTAs.
- **Interactive Elements:** Navigation links, Hero CTAs (external WhatsApp link on reference + `/members`), Archives link (`/gallery`), Events links (`/events`).
- **Responsive Observations:** Hero image moves below text on tablet/mobile; CTAs stay side-by-side at `768px` and stack full-width at `390px`; stats grid `4→4→2`; Mission/Vision grid `2→2→1`; Foundation image moves above text on mobile.
- **Implementation Status:** Implemented in **Milestone 04** using the official GICOSA green/yellow palette and neutral, replaceable content. The homepage uses separate principal and president leadership sections. Official portraits and speeches were unavailable, so dedicated documented placeholders are used; association statistics were not invented.

### 2. About (`/about`) — *Fully Inspected (Desktop)*
- **Purpose:** Detailed history, heritage, mission, vision, and foundation narrative.
- **Visual Structure:** Inner banner (`pt-32 pb-12 bg-white border-b border-gray-100`, centered red rule, `h1` `md:text-7xl`), main wrapper `bg-[#0A0D14]` alternating `bg-white`, `bg-[#07090E]`, and `bg-gray-50` sections.
- **Main Sections / Components:** Shared inner page header, alternating editorial light/dark narrative bands, Mission/Vision cards.
- **Interactive Elements:** Standard nav/footer links.
- **Responsive Observations:** Not yet individually inspected at tablet/mobile (inherits responsive banner/grid scale).
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. The verified emblem is reused; association history and leadership copy remain replaceable, and no unavailable biography or portrait is fabricated.

### 3. Members Directory (`/members`) — *Fully Inspected (Desktop)*
- **Purpose:** Searchable directory of association members.
- **Visual Structure:** Shared white inner page banner, `bg-white` content area (`px-6 md:px-16 lg:px-24`), rounded-full search bar (`bg-gray-50 border-gray-200`), card grid.
- **Reusable Components:** Inner page header, rounded-full search input, member card, contact link (`text-xs text-gray-500 hover:text-brand-blue`).
- **Interactive Elements:** Search/filter input, member contact links.
- **Responsive Observations:** Not yet individually inspected at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. The directory is an explicit empty state; search remains disabled until approved member records are supplied.

### 4. Executives (`/executives`) — *Partially Inspected*
- **Purpose:** Executive committee leadership roster and roles.
- **Visual Structure:** Shared white inner banner; alternates `bg-white` and `bg-brand-slate` (`#111827`) sections.
- **Main Sections / Reusable Components:** Shared inner header, executive profile cards (exact card internals **not yet fully inspected**).
- **Interactive Elements:** Standard nav/footer links; contact/social links if present (unverified).
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. It explains that verified executive names, roles, biographies, and portraits are pending; no sample executives are presented as real.

### 5. Gallery / Archives (`/gallery`) — *Fully Inspected (Desktop)*
- **Purpose:** Photo and video archive albums (also target of `/events` redirect on reference).
- **Visual Structure:** Dark canvas (`bg-[#07090E] overflow-x-hidden`) combining a light `bg-brand-ivory` header/carousel band with dark album cards (`168` memories on reference) and translucent dark search (`bg-white/5 border-white/10 rounded-full`).
- **Reusable Components:** Carousel/featured band, album card, dark search input, media lightbox/viewer (**interactions not yet deeply inspected**).
- **Interactive Elements:** Search/filter input, album navigation, video/photo playback.
- **Notes:** Reference logged aborted MP4 video/image fetches during fast navigation.
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. Gallery content and categories remain empty/disabled until approved media is available; no reference images are reused.

### 6. News & Articles (`/news`) — *Partially Inspected*
- **Purpose:** Articles, announcements, and news updates.
- **Visual Structure:** Shared white inner banner, `bg-gray-50` canvas, rounded-full white search input (`focus:ring-4 focus:ring-brand-blue/10`).
- **Main Sections / Reusable Components:** Shared inner header, search bar, article card grid (article detail modal/route **not yet inspected**).
- **Interactive Elements:** Search input, article links/filters (unverified).
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. The news archive is an explicit empty state and search is disabled until verified articles are provided.

### 7. Impact & Projects (`/impact`) — *Partially Inspected*
- **Purpose:** Community outreach, alumni projects, and measurable impact.
- **Visual Structure:** Shared white inner banner (`::selection:bg-brand-red`), outline red / brand blue action buttons (`py-4 rounded-xl`).
- **Main Sections / Reusable Components:** Project showcase blocks/cards (**exact sections not yet fully inspected**).
- **Interactive Elements:** Action/donation CTAs (**unverified**).
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. Project and impact information is presented without invented outcomes, metrics, or testimonials.

### 8. Business Network (`/businesses`) — *Partially Inspected*
- **Purpose:** Member-owned businesses directory.
- **Visual Structure:** Shared white inner banner, `bg-white` content container (`px-6 md:px-16 lg:px-24`), directory card layout similar to `/members`.
- **Main Sections / Reusable Components:** Directory grid, business cards, contact links (**exact fields/filters not yet fully inspected**).
- **Interactive Elements:** Search/category controls (**unverified**), contact links.
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. The directory has no invented business records; verified listings and contact data are pending.

### 9. Donate / Contribute (`/donate`) — *Fully Inspected (Desktop)*
- **Purpose:** Association bank transfer / contribution details.
- **Visual Structure:** Shared white inner banner, centered bordered white bank-transfer card with icon tiles and rounded-full `Copy` button (`bg-white border border-gray-200 hover:text-brand-blue hover:border-brand-blue hover:shadow-md`).
- **Reusable Components:** Inner page header, bank detail row with icon tile, copy-to-clipboard pill button.
- **Interactive Elements:** Copy buttons (replace real account numbers with placeholders until user provides target details).
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. No bank name, account number, or other contribution instruction is displayed until the project owner supplies verified details.

### 10. Contact (`/contact`) — *Partially Inspected*
- **Purpose:** Contact channels and inquiry interface.
- **Visual Structure:** Shared white inner banner (`::selection:bg-brand-red`), white/light surface cards and action buttons.
- **Main Sections / Reusable Components:** Contact info cards / inquiry form (**exact form fields not yet fully inspected**).
- **Interactive Elements:** Contact form / external links (**unverified**).
- **Responsive Observations:** **Not yet inspected** at tablet/mobile.
- **Implementation Status:** Dedicated GICOSA page implemented in Milestone 05. Contact channels remain pending; the page does not invent an email address, telephone number, or inquiry backend.

### 11. Login (`/login`) — *Inspected (Desktop, Tablet, Mobile)*
- **Purpose:** Member portal sign-in screen.
- **Visual Structure:** Minimal standalone layout (no global navbar/footer), `bg-gray-50`, floating `Back to Home` pill (`top-6 left-6`), ambient `blur-[150px]` blue glow, centered `rounded-3xl bg-white border-gray-200 shadow-2xl p-10 max-w-md` card.
- **Reusable Components:** Standalone auth shell, uppercase `text-xs tracking-widest` labels, `bg-gray-50 rounded-xl` inputs (`focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10`), solid `bg-brand-blue rounded-xl` submit button.
- **Interactive Elements:** Email/password form inputs, submit button, link to `/register`, back link to `/`. Reference interface only; it does not supply GICOSA authentication or a backend.
- **Responsive Observations:** Inspected at `1440×900`, `768×1024`, and `390×844`; the standalone card and fields remain within the viewport without horizontal overflow.
- **Implementation Status:** GICOSA login page implemented in Milestone 06 using the existing `AuthLayout` and green/yellow tokens. Reference association copy and colors were not reused; authentication is explicitly inactive.

### 12. Register (`/register`) — *Inspected (Desktop, Tablet, Mobile)*
- **Purpose:** Member registration screen linked from `/login`.
- **Visual Structure:** Mirrors `/login` with a standalone shell, centered white card, simple heading and description, registration form, submit action, and sign-in link. The reference form presents first name, surname, email, and password.
- **Interactive Elements:** Four reference inputs, create-account action, link to `/login`, and back link. GICOSA's approved Milestone 06 form additionally confirms the password before submission.
- **Responsive Observations:** Inspected at `1440×900`, `768×1024`, and `390×844`; the page remains within the viewport without horizontal overflow.
- **Implementation Status:** GICOSA registration page implemented in Milestone 06 using the existing `AuthLayout`. No reference identity or association-specific information was copied; account creation is explicitly inactive.

The reference auth routes were available during the Milestone 06 inspection. A third-party decorative `noise.svg` request was blocked by the browser (`ERR_BLOCKED_BY_ORB`); the login and registration page content itself rendered at all three viewport sizes.

### Additional Reference Routes (Not Registered in Our App)
- **`/join` (Request Access, *Inspected Desktop*):** Standalone `bg-gray-50` shell linked from footer, wider `max-w-xl p-10 md:p-14` card using `brand-red` focus/submit accents and `appearance-none` `<select>`.
- **`/events`:** Redirects/resolves to `/gallery` on the reference site.
- **`/privacy`:** Linked from reference footer, returns HTTP `404` on the reference site.

---

## Milestone 05 Implementation Scope and Follow-up

The nine public inner pages now have dedicated GICOSA components. The reference was used to understand page purpose and broad information architecture, not as a source of GICOSA identity, copy, member records, images, account details, or contact information. Missing project-owner content is represented as pending/empty rather than fabricated. Search and gallery category controls are disabled until their underlying approved data exists.

The responsive layout of the GICOSA implementation was checked at the three viewport sizes listed above. The reference site's `/members` overflow is recorded as an observation only; it was not copied into the GICOSA implementation.

## Remaining Reference Inspection

Before implementing interactive archive features, inspect the reference's mobile navigation drawer and any article, album, or lightbox detail views. Authentication page structure has now been inspected; backend behavior remains unimplemented and cannot be inferred from the reference UI.
