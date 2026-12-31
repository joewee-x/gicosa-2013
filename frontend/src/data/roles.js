export const ROLES = Object.freeze({
  MEMBER: 'MEMBER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN',
});

export const ROLE_ORDER = [ROLES.MEMBER, ROLES.ADMIN, ROLES.SUPER_ADMIN];

export const DEFAULT_REGISTRATION_ROLE = ROLES.MEMBER;

/**
 * Enables the clearly labelled demonstration role switcher so reviewers and
 * developers can exercise MEMBER, ADMIN, and SUPER_ADMIN views without a
 * backend. This is strictly a frontend demonstration toggle and MUST be
 * removed or replaced by server-issued sessions when the backend is built.
 */
export const DEMO_ROLE_SWITCHER_ENABLED = true;

export const ROLE_METADATA = Object.freeze({
  [ROLES.MEMBER]: {
    id: ROLES.MEMBER,
    label: 'Member',
    shortLabel: 'MEMBER',
    description: 'Standard member account with access to the member portal only.',
    badgeClass: 'bg-brand-neutral text-brand-text border border-brand-border',
    darkBadgeClass: 'bg-white/15 text-white border border-white/25',
  },
  [ROLES.ADMIN]: {
    id: ROLES.ADMIN,
    label: 'Administrator',
    shortLabel: 'ADMIN',
    description: 'Member with access to the separate administrator portal. Cannot appoint or revoke administrators.',
    badgeClass: 'bg-brand-light-green text-brand-dark-green border border-brand-green/25',
    darkBadgeClass: 'bg-brand-light-green/20 text-brand-light-green border border-brand-light-green/35',
  },
  [ROLES.SUPER_ADMIN]: {
    id: ROLES.SUPER_ADMIN,
    label: 'Super Admin',
    shortLabel: 'SUPER_ADMIN',
    description: 'Member with full administrative access, including appointing and revoking ADMIN roles.',
    badgeClass: 'bg-brand-pale-yellow text-brand-black border border-brand-yellow',
    darkBadgeClass: 'bg-brand-yellow text-brand-black border border-brand-yellow',
  },
});

export const ADMIN_PORTAL_ALLOWED_ROLES = Object.freeze([ROLES.ADMIN, ROLES.SUPER_ADMIN]);
export const SUPER_ADMIN_ALLOWED_ROLES = Object.freeze([ROLES.SUPER_ADMIN]);
