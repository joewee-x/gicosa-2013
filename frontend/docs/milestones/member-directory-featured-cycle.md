# Member Directory Cleanup and Daily Featured Profiles

## Status

Implementation commit: `3fa90336a4e611ffd816568643807d0d2438be7d`.

Implemented and browser-verified. This remains a frontend-only improvement.

## Summary

- Removed directory statistics cards from public `/members` and dashboard `/dashboard/directory`.
- Removed the Recently Added Profiles presentation and kept all records in the shared fictional dataset.
- Added a shared Featured Profiles section to both directory pages.
- Uses up to three eligible privacy-projected profiles per local calendar day.
- Uses a persisted shuffled cycle so every eligible profile is featured before a profile repeats.

## Algorithm

The utility in `src/utils/memberDirectoryFeatured.js`:

1. Filters eligible profiles through privacy and account-status guards.
2. Sorts eligible IDs for stable pool normalization.
3. Creates a deterministic shuffled cycle using a hashed seed and a local PRNG.
4. Persists `cycleOrder`, `cursor`, `cycleId`, `dateKey`, and `featuredIds` in `localStorage`.
5. Reuses the stored `featuredIds` for the same local date.
6. Advances sequentially through the cycle at the next calendar-day boundary.
7. Starts a newly shuffled cycle after the eligible pool is exhausted.
8. Appends newly eligible profiles and removes private/suspended/inactive profiles without exposing restricted fields.

## Privacy and Eligibility

Eligibility begins with `getDirectoryVisibleMembers`, which already removes private/invalid visibility profiles and projects only allowlisted fields. The featured utility additionally rejects suspended, inactive, disabled or removed accounts and members with missing names.

## Frontend Limitations

`localStorage` is browser-local. It provides refresh, route and same-origin consistency but does not synchronize across devices or users. A backend implementation should authorize eligibility server-side and persist a shared daily cycle for the complete member pool.

## Files

- `src/pages/MemberDirectoryPage.jsx`
- `src/utils/memberDirectoryPrivacy.js`
- `src/utils/memberDirectoryFeatured.js`
- Project architecture, design and status documentation

## Verification

- Public and dashboard Featured Profiles showed the same selection in the same browser session.
- Refresh did not change the current selection.
- Public and dashboard both omitted statistics cards and Recently Added Profiles.
- Browser algorithm assertion covered 18 profiles across six simulated dates: all 18 featured once before repeat, and no duplicate appeared in any daily selection.
- Private and suspended eligibility guards returned false.
- Search and profile preview remained functional.
- Public/dashboard viewports had zero horizontal overflow at `390×844`, `768×1024`, and `1440×900`.
- `npm --prefix frontend run build` passed with only the existing >500 kB chunk advisory.
