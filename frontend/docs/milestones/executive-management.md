# Executive Management and Public Executives Page

## Status

Implementation commit: `31bffd3367b5e90db9cef53015314780e284c00f`.

Implemented and browser-verified. This is a frontend-only demonstration; no backend, database or real authorization is added.

## Summary

- Added `/executives` public leadership rendering backed by shared executive context state.
- Added `/admin/executives` for SUPER_ADMIN executive management.
- Added configurable executive positions and fictional seed appointments.
- Kept account roles separate from executive positions.
- Appointments are linked to existing `adminMembers` and `adminUsers` records.
- Added appointment, edit, publish/unpublish and removal workflows.
- Removing an appointment archives it while preserving the person's ADMIN role and member profile.

## Shared Architecture

Executive appointments live in `MemberProfileContext`:

- `executiveAppointments` contains current appointments.
- `archivedExecutives` retains removed demo appointments.
- Public `/executives` reads both datasets but displays only published, active appointments.
- Executive names, occupations and photos resolve through existing member/admin records.
- No independent executive member identity is created.

## Permissions

- SUPER_ADMIN can appoint, edit, publish/unpublish and remove executives.
- Eligible appointment accounts must have the `ADMIN` role.
- ADMIN and MEMBER routes receive existing fail-closed role guards.
- Removing an executive does not change the underlying account role.

## Dummy Data

Initial Amara Bello and Chidi Nwosu records are fictional demonstration appointments. No names or leadership claims represent verified GICOSA leadership.

## Verification

- Public `/executives` rendered seeded President and General Secretary demo profiles.
- Appointment of an existing ADMIN account appeared in management and public state in the same session.
- Public executives were responsive at `1440×900`, `768×1024`, and `390×844` with zero horizontal overflow.
- Production build passed with the existing >500 kB chunk advisory.

## Known Limitations

- State resets on full reload.
- Role guards are frontend demonstrations.
- Executive photo URLs and archive persistence require a backend in a future milestone.
