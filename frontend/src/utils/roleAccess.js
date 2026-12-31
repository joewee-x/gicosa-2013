import {
  ADMIN_PORTAL_ALLOWED_ROLES,
  DEFAULT_REGISTRATION_ROLE,
  ROLE_METADATA,
  ROLES,
  SUPER_ADMIN_ALLOWED_ROLES,
} from '../data/roles.js';

/**
 * Normalize an incoming role value to a known role constant or null.
 */
export function normalizeRole(role) {
  if (typeof role !== 'string') return null;
  const upper = role.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(ROLES, upper) ? ROLES[upper] : null;
}

export function isValidRole(role) {
  return normalizeRole(role) !== null;
}

/**
 * Check whether the given role belongs to an allowlist of roles.
 * Fails closed when the role is missing or unrecognized.
 */
export function hasRole(currentRole, allowedRoles = []) {
  const normalized = normalizeRole(currentRole);
  if (!normalized || !Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    return false;
  }
  return allowedRoles.includes(normalized);
}

export function canAccessAdminPortal(role) {
  return hasRole(role, ADMIN_PORTAL_ALLOWED_ROLES);
}

export function canAccessSuperAdminManagement(role) {
  return hasRole(role, SUPER_ADMIN_ALLOWED_ROLES);
}

/**
 * Policy: only SUPER_ADMIN can appoint an eligible MEMBER to ADMIN.
 * No user may be promoted to SUPER_ADMIN through frontend controls.
 */
export function canPromoteToAdmin(actorRole, targetRecord) {
  if (!canAccessSuperAdminManagement(actorRole) || !targetRecord) {
    return false;
  }
  if (targetRecord.isProtectedSuperAdmin) {
    return false;
  }
  return normalizeRole(targetRecord.role) === ROLES.MEMBER;
}

/**
 * Policy: only SUPER_ADMIN can revoke an ordinary ADMIN back to MEMBER.
 * The SUPER_ADMIN account cannot be revoked, demoted, or replaced here.
 */
export function canRevokeAdmin(actorRole, targetRecord) {
  if (!canAccessSuperAdminManagement(actorRole) || !targetRecord) {
    return false;
  }
  if (targetRecord.isProtectedSuperAdmin) {
    return false;
  }
  return normalizeRole(targetRecord.role) === ROLES.ADMIN;
}

export function getRoleMetadata(role) {
  const normalized = normalizeRole(role) || DEFAULT_REGISTRATION_ROLE;
  return ROLE_METADATA[normalized];
}

export function getRoleLabel(role) {
  return getRoleMetadata(role).label;
}

export function getRoleShortLabel(role) {
  return getRoleMetadata(role).shortLabel;
}
