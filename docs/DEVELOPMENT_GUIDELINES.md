# Development Guidelines

Engineering standards for all human developers and AI coding agents working on this repository.

## 1. Pre-Task Inspection Rule

- Always inspect the existing implementation before modifying any file.
- Read `AGENTS.md`, `PROJECT_STATUS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, and `docs/MILESTONE_LOG.md` before starting work.
- Never rely on chat history or earlier summaries without confirming against actual repository files.
- Never unnecessarily rewrite completed, approved milestones.

## 2. React Best Practices

- Use React 19 functional components and hooks.
- Keep components focused and single-responsibility; extract subcomponents only when a file becomes hard to read or logic is genuinely reused.
- Pass data via props to reusable components rather than coupling generic UI primitives to page-specific data.
- Keep `useEffect` minimal (e.g., `document.title`, scroll listeners with proper cleanup). Avoid derived state stored inside `useEffect`.
- Provide stable, unique `key` props on mapped lists (avoid array indexes for dynamic/filterable lists).
- Avoid silent swallowed errors or dead event handlers; clearly label mocked/client-only actions (e.g., auth forms) until a backend exists.
- Keep authentication forms validation-only until an approved backend/security design exists: do not send or persist credentials, create fake accounts/tokens, or present a submission as successful authentication.
- Associate field errors and hints with their inputs, expose invalid state accessibly, and move focus to the first invalid field after a rejected form submission.

## 3. JavaScript Conventions

- Use **JavaScript ES Modules** (`"type": "module"` in `package.json`). Always include file extensions (`.js`, `.jsx`) for local relative imports, matching existing files (`src/App.jsx`, `src/main.jsx`, `src/pages/PlaceholderPage.jsx`).
- Prefer `const` by default and `let` only when reassigning.
- Keep code clean, readable, and consistent with existing formatting (2-space indentation, single quotes in JS/JSX, semicolons).
- No TypeScript files unless explicitly requested by the user.

## 4. Naming & Folder Organization

| Item | Convention | Location |
| --- | --- | --- |
| React components / pages | `PascalCase.jsx` | `src/components/{common,layout,navigation}/`, `src/pages/` |
| Data modules | `camelCase.js` | `src/data/` |
| Custom hooks | `useSomething.js` | `src/hooks/` |
| Utility helpers | `camelCase.js` | `src/utils/` |
| Stylesheets | `kebab-case.css` | `src/styles/` |
| Local images / icons | `kebab-case.<ext>` | `src/assets/images/`, `src/assets/icons/` |

- Do not create empty placeholder `.jsx` files for future features; keep `.gitkeep` only for intentionally empty reserved directories.
- Do not hardcode association names, navigation lists, stats, bank details, or contact info across multiple components — centralize them in `src/data/`.

## 5. Tailwind CSS v4 & Styling Conventions

- Define global design tokens in `src/styles/tokens.css` inside `@theme static { ... }` (for Tailwind utilities + `:root` variables) or `:root { ... }` (for semantic CSS-only variables).
- Keep base resets in `@layer base` and shared reusable presets in `@layer components` inside `src/index.css`.
- Prefer Tailwind v4 utility classes referencing official institutional tokens (`bg-brand-green`, `text-brand-yellow`, `bg-brand-light-green`, `text-brand-text`, `font-heading`) over arbitrary hex values when a token exists.
- Avoid inline `style={{ ... }}` unless computing dynamic runtime values (e.g., scroll progress percentages).
- Do not add `tailwind.config.js` or competing CSS frameworks.

## 6. Accessibility (a11y)

- Use semantic HTML landmarks: `<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Maintain one `<h1>` per page and logical heading order (`h1` → `h2` → `h3`).
- Mark decorative icons `aria-hidden="true"` and provide `aria-label` on icon-only buttons (e.g., mobile hamburger toggle, close button, social icon links).
- Provide descriptive `alt` text for meaningful images (`alt=""` for purely decorative visuals).
- Preserve keyboard navigation, visible focus states (`focus:ring-4` / `focus-visible`), and `aria-current="page"` on active `<NavLink>` items (handled automatically by React Router).
- Check sufficient contrast on green (`#036632`, `#024B25`) and yellow (`#FBE230`) surfaces. Use white text on green and black text on yellow; never use yellow text on white.

## 7. Responsive Development

- Build mobile-first using Tailwind v4 breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`).
- Test layouts at `390px` (mobile), `768px` (tablet), and `1440px` (desktop).
- Ensure zero horizontal overflow across all three widths.
- Pay special attention to mobile typography (`30px` display/section titles vs `72px` desktop), CTA stacking (`w-full` stacked on mobile vs inline on `md+`), and header collapse below `1024px` (`lg`).

## 8. Error Handling & Performance

- Keep `App.jsx` wildcard `*` fallback route so unknown URLs render a clean not-found view instead of a blank screen.
- Clean up event listeners, timers, and observers inside `useEffect` return functions.
- Avoid loading large unused assets or heavy libraries. Use `loading="lazy"` on below-the-fold gallery/card images where appropriate.
- Set explicit `aspect-*` containers (e.g., `aspect-4/5`, `aspect-3/4`) with `object-cover` to prevent layout shift (CLS).

## 9. Dependency Management

- Install only necessary, actively maintained, stable dependencies compatible with React 19, Vite 8, and Tailwind CSS v4.
- Never run `npm install` blindly to solve styling or routing issues already covered by installed packages.
- Record any new dependency and its justification in `docs/DECISIONS.md` and `docs/MILESTONE_LOG.md`.

## 10. Code Review, Testing & Verification

Before committing any milestone:

1. Review `git status` and `git diff` for unused imports, leftover debug logs, hardcoded secrets, unrelated edits, and unintended files.
2. Run `npm run build` and verify exit code `0`.
3. Run the dev server (`npm run dev`) and verify affected routes respond cleanly.
4. For UI milestones, visually inspect desktop (`1440px`), tablet (`768px`), and mobile (`390px`) in a browser and check the console for errors.
5. Note: No linter (`eslint`), formatter (`prettier`), or automated test framework (`vitest` / `playwright`) is installed yet. Manual build + route + visual checks are required until tooling is added.

## 11. Git Practices

- Follow Conventional Commits (`chore:`, `feat:`, `fix:`, `docs:`, `refactor:`).
- One clean commit per verified milestone/task.
- Never commit `node_modules/`, `dist/`, `.env`, `.env.local`, private keys, or log files (protected by `.gitignore`).
- Update required documentation **before** committing each milestone.
- **Do not push to GitHub** unless the user explicitly asks.
