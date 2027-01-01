# Public Header Navigation Update

## Summary

- Added Members immediately after Home in `PRIMARY_NAVIGATION`.
- Replaced the desktop and mobile Magazine action with Registration.
- Registration action links to `/register`.
- Preserved Login, existing public routes and mobile drawer behavior.

## Verification

- Desktop `1440×900`: Home, Members, About, Events, Executives, Gallery, Impact, Businesses, Donate, Contact; no horizontal overflow.
- Mobile `390×844`: the same primary order, Registration link opens `/register`, and no horizontal overflow.
- Tablet `768×1024`: mobile drawer behavior remains responsive.
- Production build passed with only the existing >500 kB chunk advisory.
