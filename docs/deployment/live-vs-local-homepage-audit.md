# Live vs Local Homepage and Deployment Audit

- **Audit date:** 2026-12-29
- **Production URL:** <https://gicosa-2013.vercel.app/>
- **Local application:** `frontend/` in the Gicosa2013 monorepo; browser-tested at `http://127.0.0.1:5184/`
- **Repository:** `main`, `HEAD` and `origin/main` both `e3fcf122c188caff8467009403bc531a91c390da` at the audit baseline
- **Publishing:** No push or production deployment was performed.

## Executive Summary

The local `frontend/` app is the source of truth and has a real Cloudinary hero photo plus newer Foundation and Principal-section copy. The live homepage still shows the school emblem as its hero image and older section headings. The shared header/footer, other homepage sections, brand colors, and overall section order are substantially the same.

The live root URL returns HTTP 200, but direct HTTP requests to every registered non-root route (`/about`, `/members`, `/executives`, `/gallery`, `/news`, `/impact`, `/businesses`, `/donate`, `/contact`, `/login`, `/register`) return HTTP 404. Local Vite serves each route and the fallback route correctly. A Vercel SPA rewrite has therefore been added at `frontend/vercel.json`.

The strongest available evidence points to Vercel building the obsolete duplicate frontend at the repository root before it was removed, rather than the current application in `frontend/`. The GitHub Vercel status for the current commit is failed. The Vercel project settings and failure logs are behind a login prompt, so the configured Root Directory, build settings, production branch, and exact build error cannot be independently confirmed here. Do not treat the root-directory finding as a verified dashboard setting.

## Comparison Method

- Inspected the actual current source, routes, centralized image configuration, Vite configuration, repository root, Git history/status, and checked-in Vercel configuration candidates.
- Read the project status, README files, architecture/design/decision/milestone documentation, relevant Milestone 04–06 reports, Cloudinary infrastructure guide, and emblem bug-fix report.
- Opened production and the running local app in the browser. Reviewed the complete homepage content from hero through footer and captured visual screenshots at 1440×900, 768×1024, and 390×844.
- Compared rendered headings, section sequence, image source/natural dimensions, layout bounds, navigation state, responsive document widths, and visible colors.
- Checked Cloudinary image loading, browser errors, local route rendering, live direct-route responses, build status, GitHub commit check statuses, and Vercel response headers.
- The browser screenshots are present in the audit conversation, but were not saved as repository image files.

## Confirmed Homepage Differences

| Area | Local implementation (`frontend/`) | Live implementation | Confirmed difference |
| --- | --- | --- | --- |
| Header | GICOSA wordmark, Set 2013, Cloudinary emblem, same navigation and 96px dark-green header | Same visible brand lockup, emblem, navigation, height, and dark-green color | No meaningful content difference observed in the header at tested viewports. |
| Hero copy and CTAs | “Shared heritage. Stronger connections.”, same supporting text, About and Members CTAs | Same headline, supporting text, and CTAs | Copy and actions match. |
| Hero image | Cloudinary `hero.jpg`, natural size 1280×960, displayed in a 4:3 frame | The emblem is reused as the hero image, natural size 1061×1024, displayed in a tall frame | Live is missing the intended hero photograph. At 1440×900, the local image is approximately 626×469; live emblem approximately 414×542. At 768×1024, local approximately 670×502; live approximately 414×542. At 390×844, local approximately 350×262; live approximately 278×363. |
| Foundation | H2 “Forged in Gindiri, destined for greatness.” with *Gindiri* italic/muted; H3 “Built on a shared school experience.” | Only H2 “Built on a shared school experience.” | Live lacks the newer main heading and its smaller subheading hierarchy. The paragraph and foundation emblem are otherwise consistent. |
| Principal / legacy | “A Living Legacy”; “Celebrating a legacy that shaped generations”; subtitle “Honouring Dara Job Dung — Former Principal and Mentor” | “From the Principal’s Desk”; “Message from the Principal”; no subtitle | Live has the earlier principal heading and omits the approved legacy heading/subtitle. Placeholder portrait and message remain. |
| President | President’s Desk heading and placeholder message | Same | No meaningful content difference observed. |
| Mission and vision | Same two cards, copy, and order | Same | No meaningful content difference observed. |
| Community / network | Same community heading, links, and labels | Same | No meaningful content difference observed. |
| Gallery / archives / gatherings | Same placeholder archive cards, descriptions, and pending-event state | Same | No meaningful content difference observed. |
| Footer | Same emblem/wordmark, tagline, link groups, association placeholder, and copyright | Same visible content and structure | No meaningful content difference observed; overall page height differs slightly with section layout. |
| Typography, palette, spacing | Same hierarchy, green/yellow brand, 96px header; measured body background `rgb(248, 249, 246)` and header `rgb(2, 75, 37)` | Same measured colors and header height | The hero image aspect ratio and the changed Foundation/legacy text cause visible differences in section layout; no other material styling difference was confirmed. |
| Responsive behavior | Mobile/tablet menu and layout; no horizontal overflow at 1440×900, 768×1024, or 390×844 | Same responsive navigation behavior; no horizontal overflow at the same sizes | Both layouts remain within the viewport. Live’s tall emblem makes the hero image substantially narrower/taller than the local landscape photo. |

### Image Loading

- Both versions loaded the Cloudinary emblem successfully at `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg` (natural dimensions 1061×1024).
- Local additionally loaded `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798497511/hero.jpg` (natural dimensions 1280×960).
- Live uses the emblem URL for the hero instead of `hero.jpg`.
- No failed image requests were captured during clean homepage reloads; no runtime/page errors were captured during those reloads.

## Git and Deployment Evidence

- `frontend/` is the current Vite application. The repository root has no `package.json`, Vite config, or app source after the monorepo cleanup; `backend/` is reserved and has no backend app.
- No Vercel configuration existed in the repository or local `.vercel/` project metadata. The Vercel CLI is not installed.
- The last successful GitHub Vercel status found in the recent history was on `d0c17838bb0d486912cca4ed118dee264b391aef` (`chore: organize GICOSA frontend and backend monorepo`), with a deployment-completed status at `2026-12-29T00:44:28Z`.
- At `d0c1783`, the root still contained a duplicate frontend (`package.json`, `vite.config.js`, `src/`) as well as `frontend/`. The old root `src/data/images.js` had `home.hero: null`; its `HeroSection` used the emblem. Its `src/data/home.js` also had the old Foundation and Principal headings. Those values match the content still visible on production.
- Commit `f28d6e4` removed the duplicate root frontend and preserved the active app under `frontend/`. Its Vercel check was still pending when inspected.
- The Vercel check on current `HEAD` `e3fcf122c188caff8467009403bc531a91c390da` is **failed**. GitHub’s check description points to Vercel logs but does not include the build error.
- The Vercel deployment/details URL redirects to a Vercel login page. Therefore, the dashboard’s configured project Root Directory, production branch, build/install/output settings, environment variables, and exact failed build logs remain unverified.
- The observed sequence and matching source content strongly suggest the Vercel project was building from the repository root: that built the stale root duplicate at `d0c1783`; after the root app files were removed, the latest deployment failed. This is an evidence-based inference, not a verified dashboard setting.
- Git was clean and `main` matched `origin/main` at the audit baseline. Audit changes listed below are now local uncommitted changes; they have not been pushed.

## Vercel Configuration and Local Correction

Added `frontend/vercel.json` with the Vite SPA fallback rewrite:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This is the Vercel-recommended rewrite for Vite SPA deep links. It is only applied when Vercel uses `frontend/` as the project Root Directory. No dashboard setting, production branch, build command, environment variable, or production deployment was changed.

### Expected Vercel project settings (not yet verified or changed)

- **Root Directory:** `frontend`
- **Framework preset:** Vite
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Production branch:** confirm the project’s intended branch is `main`
- **Environment variables:** no Vercel secret is required for the current frontend. `VITE_CLOUDINARY_CLOUD_NAME` is optional because the public cloud name has a source-code fallback. Never configure a Cloudinary API secret in the frontend.
- **SPA routing:** use `frontend/vercel.json`, then verify deployed deep links return the app and render the route.

## Verification Results

| Check | Result |
| --- | --- |
| `npm run build` from `frontend/` before local deployment correction | Passed (Vite 8.4.6; HTML 1.15 kB, CSS 42.51 kB, JS 317.75 kB). |
| `npm run build` after adding `frontend/vercel.json` | Passed (Vite 8.4.6; HTML 1.15 kB, CSS 42.51 kB, JS 317.75 kB; 422 ms). |
| Live homepage `/` | HTTP 200; older homepage content. |
| Live direct registered routes | All 11 direct non-root routes returned HTTP 404. |
| Local homepage at 1440×900, 768×1024, 390×844 | Rendered; no horizontal overflow at each size. |
| Local direct route rendering at mobile width | All 12 registered routes and unknown-route fallback rendered with expected page headings; each direct request returned HTTP 200 from Vite. |
| Mobile navigation to `/about` | Worked in both live and local client-side routing. Refresh/direct request on live `/about` still returns 404. |
| Emblem and local hero images | Loaded successfully; dimensions match configured source assets. |
| Clean homepage reload console/network | No runtime errors or failed image requests captured. The explicit live 404 route probes produced expected 404 resource errors. |
| `frontend/vercel.json` | Added from the official Vercel Vite SPA rewrite guidance; needs a deployment/preview test after Vercel root settings are corrected. |
| Rewrite JSON validation | Passed: valid JSON with the expected catch-all rewrite. |
| Vercel production deployment | Not run. Current commit’s Vercel check is failed. |

The Vercel rewrite itself cannot be verified in production without an authorized deployment.

## Files Changed Locally

- Added `frontend/vercel.json` — SPA fallback rewrite.
- Updated root `README.md` — links deployment audit and expected deployment layout.
- Updated `frontend/README.md` — expected Vercel deployment settings and status reference.
- Updated `frontend/PROJECT_STATUS.md` — current production/deployment findings and approval gate.
- Updated `frontend/docs/ARCHITECTURE.md` — Vercel SPA deployment behavior.
- Added this report.

No homepage source, routes, content, or image configuration was changed.

## Exact Steps to Publish After Approval

1. Review this audit and the local changes. Resolve any question about Vercel project ownership/settings with the project owner.
2. In the Vercel project settings, set Root Directory to `frontend`. Confirm framework preset Vite, install command `npm install`, build command `npm run build`, output directory `dist`, and production branch `main`.
3. Confirm the Vercel check failure logs. Do not infer a successful build from the existing failed status.
4. Use a Vercel preview deployment to verify the build and ensure direct requests to `/about`, `/members`, `/login`, and other registered paths return the app rather than a 404. Confirm images and browser console.
5. Only after explicit user approval, commit and push the reviewed local changes to the intended branch or trigger a deployment. No push/deployment is authorized by this audit.
6. After production deployment succeeds, verify the production commit, homepage sections/images, and all direct routes at 1440×900, 768×1024, and 390×844. Update this report with the actual deployed commit and results.

## Remaining Limitations

- Vercel dashboard settings and build logs require account access; the dashboard redirected to login.
- The production alias’s exact deployed commit could not be certified from the accessible status metadata. `d0c1783` is the latest successful Vercel check found, not a verified production-alias mapping.
- `frontend/vercel.json` is not active unless Vercel’s Root Directory is set to `frontend`.
- The current main-commit Vercel check failed; the site is not ready to declare synchronized or deployment-ready.
- No production changes were made.
