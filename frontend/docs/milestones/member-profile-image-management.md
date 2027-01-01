# Member Profile Image Management

## Status

Implementation commit: `c7cdaaf98b95fff413679fae9bf8ac64352c49c5`.

Implemented and browser-verified. This is a frontend-only demo; no real Cloudinary upload or deletion occurs.

## Shared Data Model

`INITIAL_MEMBER_PROFILE.profileImage` contains:

- `url`
- `publicId`
- `updatedAt`

The existing `photoPreview` field remains temporarily compatible. Profile updates set both fields for existing components, but the canonical image source is `profileImage.url`.

## Interface

The Personal Information profile section now supports:

- Local image preview
- JPEG, PNG and WebP validation
- 5 MB maximum size
- Image readability validation
- Cancel preview
- Simulated save
- Confirmed removal
- Default initials fallback

Blob preview URLs are revoked after selection or save. The demo save creates a data URL for in-session display; it is not persisted as a Cloudinary asset or submitted to a backend.

## Shared Appearance

`ProfileAvatar` is reused across dashboard, profile, directory and executive/admin surfaces. Profile image updates sync to the matching fictional admin member record in `MemberProfileContext`. Executive portraits use the official portrait first and otherwise fall back to the linked member image.

## Cloudinary Status

The existing `CloudinaryImage` and public Cloudinary infrastructure remain in use. No API secret or unsigned preset was added. The upload utility exposes explicit mock/demo behavior and future signed-upload contract errors.

Future backend workflow:

1. Authenticated member requests a signed upload authorization.
2. Express validates the request and signs the Cloudinary operation.
3. Frontend uploads directly to Cloudinary.
4. Express verifies the returned asset and stores URL/public ID.
5. Replacement/deletion is authorized and performed securely by Express.

## Verification

- Invalid MIME type rejected.
- File over 5 MB rejected.
- Valid local preview appeared.
- Cancel preview preserved no saved image change.
- Save displayed a frontend-demo success state.
- Remove confirmation restored the initials avatar.
- Saved photograph appeared in the member directory within the same SPA session.
- Profile/directory surfaces had no overflow at `1440×900`, `768×1024`, and `390×844`.
- Production build passed.

## Limitations

- Demo save state resets on full reload.
- Blob URLs are never written as permanent profile image URLs.
- No Cloudinary upload, public ID lifecycle or secure deletion exists without a backend signing endpoint.
