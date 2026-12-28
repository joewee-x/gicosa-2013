# Emblem Deletion Build Failure

## Summary

Removing the local school emblem exposed two stale static imports in the homepage. Vite could not resolve the missing asset while building the app, so the application failed before React could mount. The fix reuses the existing centralized Cloudinary image setup and provides a visible fallback if the image request fails.

## Root Cause

The working tree no longer contained `src/assets/images/gicosa.jpg`, but these components still imported it:

- `src/components/home/HeroSection.jsx`
- `src/components/home/FoundationSection.jsx`

Before the fix, `npm run build` failed with `[UNRESOLVED_IMPORT] Could not resolve '../../assets/images/gicosa.jpg'` in both files. This was a Vite module-resolution/build failure, not an exception thrown by a mounted React component.

The shared header and footer already used Cloudinary; they were not the cause of the build failure.

## Changes

- Replaced the remaining local imports in the homepage hero and foundation sections with `IMAGES.branding.emblem` from `src/data/images.js` and `CloudinaryImage`.
- Added an optional `fallback` prop to `CloudinaryImage`. It renders the supplied fallback if the source is missing or the image load fails.
- Added accessible emblem fallback content to the shared brand link (used in both header and footer), hero, and foundation sections.
- Updated the centralized emblem alt text and source dimensions to match the verified image (`1061 × 1024`). Existing `object-contain` styling preserves the image aspect ratio.
- Searched `src/` to confirm no references to `gicosa.jpg` or local image asset paths remain.

## Cloudinary Configuration

- Cloud name: `ssmu1zpo`
- Public ID: `gicosa-logo`
- Verified Secure URL: `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`
- Image references remain centralized in `src/data/images.js`; delivery behavior remains in `src/data/cloudinary.js`.
- No URLs were duplicated in the UI components, no asset was recreated or re-uploaded, and no credentials or upload functionality were added.

## Verification

- Initial `npm run build` reproduced the issue with two unresolved imports.
- After the fix, `npm run build` passed (Vite 8.4.6).
- `npm run dev -- --host 127.0.0.1 --port 5174 --strictPort` started successfully.
- Browser checks confirmed all 12 registered routes plus the unmatched-route fallback render.
- The Cloudinary URL returned HTTP `200` with content type `image/jpeg`.
- At `1440 × 900`, `768 × 1024`, and `390 × 844`, all four emblem instances (header, hero, foundation, footer) loaded with natural dimensions `1061 × 1024`; the header and footer render at `48 × 48`.
- The document `scrollWidth` matched `clientWidth` at each tested viewport. Normal browser checks recorded no console errors or failed requests.
- A failure-path test blocked the Cloudinary emblem request; visible accessible fallbacks appeared in the header, footer, hero, and foundation. The expected request and console errors from the deliberately blocked requests were confined to that simulation.
- No automated test runner is configured in this project.

## Remaining Limitations

- The official emblem depends on public Cloudinary availability. UI fallbacks prevent missing-image icons but do not provide an offline copy.
- Future emblem usage must continue to use the centralized `IMAGES.branding.emblem` entry and `CloudinaryImage`, rather than importing a deleted local asset or hardcoding the URL.

## Git

- The local deletion of `src/assets/images/gicosa.jpg` was present before the fix and is not included in the fix commit.
- Fix commit hash: `aeb7febfa5b1d4823fcc200196b8fc555a8c6217`.
