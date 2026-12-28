# Cloudinary Image Infrastructure

- **Infrastructure Task:** Public Cloudinary image delivery setup
- **Status:** COMPLETE
- **Commit Hash:** `e81d2f8c99739635fe5c3ff428cb44c6a6250bdb`
- **Commit Message:** `feat: integrate Cloudinary image delivery`
- **Scope:** Frontend image configuration, reusable image rendering, and verified emblem delivery

## 1. Cloudinary Configuration

- Cloud name: `ssmu1zpo`
- Delivery type: Public, HTTPS, frontend-read-only
- Environment override: `VITE_CLOUDINARY_CLOUD_NAME=ssmu1zpo`
- No API secret, signing secret, upload preset, or private credential is stored in the repository

The configured environment variable is optional. `src/data/cloudinary.js` falls back to the confirmed public cloud name.

## 2. Verified Emblem

- Public ID: `gicosa-logo`
- Secure URL: `https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg`
- Natural source dimensions observed in browser: `1061 × 1024`
- HTTP response: `200`

The complete Secure URL is preserved by the helper and is not rewritten or resized by the URL builder.

## 3. Files Added

- `src/data/cloudinary.js` — Cloud name, URL validation, and transformation URL helper
- `src/data/images.js` — Structured branding and future page image collections
- `src/components/common/CloudinaryImage.jsx` — Reusable React image component
- `src/components/common/CloudinaryImageTest.jsx` — Temporary development verification component
- `.env.example` — Public cloud-name example only

## 4. Files Modified

- `src/components/navigation/BrandLink.jsx` — Header and footer emblem now use `CloudinaryImage`
- `PROJECT_STATUS.md`
- `AGENTS.md`
- `README.md`
- `docs/PROJECT_CONTEXT.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/DECISIONS.md`
- `docs/MILESTONE_LOG.md`

## 5. URL Helper Behaviour

`buildCloudinaryImageUrl()`:

- Returns a complete `https://res.cloudinary.com/...` URL unchanged.
- Returns `null` for missing or invalid Public IDs.
- Generates `f_auto,q_auto,c_limit` delivery transformations.
- Adds `w_<width>` and `h_<height>` only when valid positive values are provided.
- Supports an optional crop value.

Example generated URL shape:

```text
https://res.cloudinary.com/ssmu1zpo/image/upload/f_auto,q_auto,c_limit,w_640,h_640/gicosa-example
```

Generated public IDs must be supplied manually; the infrastructure does not discover or validate assets in the Cloudinary Media Library.

## 6. Reusable Component

Use `CloudinaryImage` with either `publicId` or `secureUrl`:

```jsx
<CloudinaryImage
  publicId="gicosa-example"
  alt="GICOSA school community"
  width={640}
  height={640}
  priority
  className="object-cover"
/>
```

Use `secureUrl` for already verified complete URLs:

```jsx
<CloudinaryImage
  secureUrl="https://res.cloudinary.com/ssmu1zpo/image/upload/v1798495599/gicosa-logo.jpg"
  alt="GICOSA school emblem"
  priority
/>
```

The component supports:

- `alt`
- `width`
- `height`
- `crop`
- `format`
- `quality`
- `priority`
- `loading`
- `className`
- `onLoad`
- `onError`
- Additional standard `<img>` props

## 7. Image Library Organisation

`src/data/images.js` contains:

- `branding.emblem`
- `home.hero`
- `home.highlights`
- `gallery`
- `members.profiles`
- `executives.profiles`
- `events`
- `news`

Recommended Cloudinary folders and descriptive Public ID conventions:

- `branding/gicosa-logo`
- `home/gicosa-home-hero`
- `gallery/gicosa-alumni-reunion`
- `members/gicosa-member-<descriptive-name>`
- `executives/gicosa-executive-president`
- `events/gicosa-school-event-2026`
- `news/gicosa-news-<descriptive-topic>`

These folder/Public ID examples are recommendations only and must not be assumed to exist.

## 8. Testing

Browser verification passed for:

- Header and footer emblem rendering
- Direct Cloudinary Secure URL response
- Natural dimensions `1061 × 1024`
- Rendered header size `48 × 48`
- Desktop `1440 × 900`
- Tablet `768 × 1024`
- Mobile `390 × 844`
- Mobile drawer interaction
- No horizontal overflow
- No browser console errors or warnings

Final build command:

```text
npm run build
```

Result: passed.

## 9. Security and Upload Limitations

- Cloudinary cloud name is public configuration.
- API secrets must never be placed in React source or Vite variables.
- This setup does not support unsigned uploads.
- This setup does not implement member uploads.
- Member uploads require an authenticated backend, signing/approval flow, upload preset policy, file validation, and persistent image metadata.

## 10. Development Test Component

`CloudinaryImageTest.jsx` displays:

- Emblem image
- Secure URL source
- Loading status
- Natural dimensions
- Success or failure state

It is not mounted on a public route and can be removed or added to a temporary development view without changing application routing.

## 11. Outstanding Work

- Upload additional verified Public IDs manually as project owner supplies them.
- Replace placeholder image collections for home, gallery, members, executives, events, and news.
- Add backend signing only after authentication and upload policy requirements are approved.
- No member upload functionality was implemented.
