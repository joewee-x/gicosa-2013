import {
  COMMUNICATION_AUDIENCES,
  COMMUNICATION_CATEGORIES,
  COMMUNICATION_CHANNELS,
  COMMUNICATION_PRIORITIES,
  COMMUNICATION_STATUSES,
  EDITABLE_COMMUNICATION_FIELDS,
} from '../data/communications.js';
import { ACCOUNT_STATUSES } from '../data/adminMembers.js';
import { ROLES } from '../data/roles.js';
import { canAccessAdminPortal } from './roleAccess.js';

export function normalizeCommunicationStatus(status) {
  if (typeof status !== 'string') return null;
  const upper = status.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(COMMUNICATION_STATUSES, upper)
    ? COMMUNICATION_STATUSES[upper]
    : null;
}

export function normalizeCommunicationPriority(priority) {
  if (typeof priority !== 'string') return null;
  const upper = priority.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(COMMUNICATION_PRIORITIES, upper)
    ? COMMUNICATION_PRIORITIES[upper]
    : null;
}

export function getChannelLabel(channelId) {
  return (
    COMMUNICATION_CHANNELS.find((channel) => channel.id === channelId)?.label ||
    channelId ||
    'Unknown channel'
  );
}

export function getAudienceLabel(audienceId, audienceGroup = '') {
  const base =
    COMMUNICATION_AUDIENCES.find((item) => item.id === audienceId)?.label ||
    audienceId ||
    'Unknown audience';
  if (audienceId === 'BY_SECTOR' && audienceGroup) {
    return `${base}: ${audienceGroup}`;
  }
  return base;
}

export const COMMUNICATION_FORM_ACTIONS = Object.freeze(['DRAFT', 'SCHEDULE', 'SEND']);

export function getAudienceSectors(adminMembers = []) {
  if (!Array.isArray(adminMembers)) return [];
  const sectors = new Set();
  adminMembers.forEach((member) => {
    if (member?.employmentSector && member.employmentSector.trim()) {
      sectors.add(member.employmentSector.trim());
    }
  });
  return Array.from(sectors).sort((a, b) => a.localeCompare(b));
}

/**
 * Returns the demo roster records matching an audience definition.
 * Single source of truth shared by recipient counts and audience previews.
 */
export function getAudienceMembers(audience, audienceGroup = '', adminMembers = []) {
  if (!Array.isArray(adminMembers)) return [];
  const sector = String(audienceGroup || '').trim();
  switch (audience) {
    case 'ALL_MEMBERS':
      return [...adminMembers];
    case 'ACTIVE_MEMBERS':
      return adminMembers.filter(
        (member) => member.accountStatus === ACCOUNT_STATUSES.ACTIVE,
      );
    case 'ADMINISTRATORS':
      return adminMembers.filter(
        (member) =>
          member.role === ROLES.ADMIN || member.role === ROLES.SUPER_ADMIN,
      );
    case 'BY_SECTOR':
      if (!sector) return [];
      return adminMembers.filter(
        (member) =>
          member.accountStatus === ACCOUNT_STATUSES.ACTIVE &&
          member.employmentSector === sector,
      );
    default:
      return [];
  }
}

/**
 * Privacy-safe audience preview projection: exposes only demo display fields
 * (never email addresses, phone/WhatsApp numbers, or dates of birth).
 */
export function getAudiencePreview(audience, audienceGroup = '', adminMembers = [], limit = 5) {
  const matches = getAudienceMembers(audience, audienceGroup, adminMembers);
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 5;
  return {
    total: matches.length,
    remaining: Math.max(0, matches.length - safeLimit),
    sample: matches.slice(0, safeLimit).map((member) => ({
      id: member.id,
      fullName: member.fullName,
      sector: member.employmentSector || 'Unspecified sector',
      location: member.city || 'Unspecified city',
      accountStatus: member.accountStatus,
      role: member.role,
    })),
  };
}

/**
 * Allowlist sanitizer for communication fields. Strips status/id/sentAt/
 * simulatedDelivery and normalizes priority, string trimming, and sector group.
 */
export function pickCommunicationFields(data = {}, { partial = false } = {}) {
  const source = data && typeof data === 'object' ? data : {};
  const result = {};

  EDITABLE_COMMUNICATION_FIELDS.forEach((field) => {
    if (partial && !Object.prototype.hasOwnProperty.call(source, field)) return;
    const value = source[field];
    if (field === 'priority') {
      const normalized = normalizeCommunicationPriority(value);
      result.priority = normalized || (typeof value === 'string' ? value.trim() : '');
    } else {
      result[field] = typeof value === 'string' ? value.trim() : '';
    }
  });

  if (
    Object.prototype.hasOwnProperty.call(result, 'audience') &&
    result.audience !== 'BY_SECTOR'
  ) {
    result.audienceGroup = '';
  }

  return result;
}

/**
 * Estimates recipient counts from the unified demo roster without exposing
 * private contact details (emails, phones, or WhatsApp numbers).
 */
export function calculateAudienceCount(audience, audienceGroup = '', adminMembers = []) {
  return getAudienceMembers(audience, audienceGroup, adminMembers).length;
}

export function canEditCommunication(message) {
  return normalizeCommunicationStatus(message?.status) === COMMUNICATION_STATUSES.DRAFT;
}

export function canDeleteCommunication(message) {
  return normalizeCommunicationStatus(message?.status) === COMMUNICATION_STATUSES.DRAFT;
}

export function canCancelScheduledCommunication(message) {
  return (
    normalizeCommunicationStatus(message?.status) ===
    COMMUNICATION_STATUSES.SCHEDULED
  );
}

export function canSendCommunication(message) {
  const status = normalizeCommunicationStatus(message?.status);
  return (
    status === COMMUNICATION_STATUSES.DRAFT ||
    status === COMMUNICATION_STATUSES.SCHEDULED
  );
}

export function computeCommunicationStats(communications = []) {
  let draft = 0;
  let scheduled = 0;
  let sent = 0;
  let failed = 0;

  communications.forEach((item) => {
    const status = normalizeCommunicationStatus(item.status);
    if (status === COMMUNICATION_STATUSES.DRAFT) draft += 1;
    if (status === COMMUNICATION_STATUSES.SCHEDULED) scheduled += 1;
    if (status === COMMUNICATION_STATUSES.SENT) sent += 1;
    if (status === COMMUNICATION_STATUSES.FAILED) failed += 1;
  });

  return {
    total: communications.length,
    draft,
    scheduled,
    sent,
    failed,
  };
}

export function filterCommunications(
  communications = [],
  { search = '', status = 'ALL', category = 'ALL' } = {},
) {
  const term = String(search || '').trim().toLowerCase();
  return [...communications]
    .filter((item) => {
      if (status !== 'ALL' && normalizeCommunicationStatus(item.status) !== status) {
        return false;
      }
      if (category !== 'ALL' && item.category !== category) {
        return false;
      }
      if (!term) return true;
      const fields = [
        item.title,
        item.body,
        item.category,
        item.channel,
        getAudienceLabel(item.audience, item.audienceGroup),
      ];
      return fields.some((value) => String(value || '').toLowerCase().includes(term));
    })
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export function validateCommunicationForm(
  formData = {},
  { requireSchedule = false, referenceTime = Date.now(), sectors = null } = {},
) {
  const errors = {};
  const title = String(formData.title || '').trim();
  const body = String(formData.body || '').trim();
  const category = String(formData.category || '').trim();
  const priority = normalizeCommunicationPriority(formData.priority);
  const audience = String(formData.audience || '').trim();
  const audienceGroup = String(formData.audienceGroup || '').trim();
  const channel = String(formData.channel || '').trim();
  const scheduledFor = String(formData.scheduledFor || '').trim();

  if (!title) errors.title = 'Message subject/title is required.';
  else if (title.length < 3) errors.title = 'Subject must be at least 3 characters.';

  if (!body) errors.body = 'Message body is required.';

  if (!category) errors.category = 'Please select a category.';
  else if (!COMMUNICATION_CATEGORIES.includes(category)) {
    errors.category = 'Please select a supported category.';
  }

  if (!priority) errors.priority = 'Please select a valid priority.';

  if (!audience) errors.audience = 'Please select a recipient audience.';
  else if (!COMMUNICATION_AUDIENCES.some((item) => item.id === audience)) {
    errors.audience = 'Please select a supported recipient audience.';
  }

  if (audience === 'BY_SECTOR') {
    if (!audienceGroup) {
      errors.audienceGroup = 'Please select a target occupation sector.';
    } else if (Array.isArray(sectors) && sectors.length > 0 && !sectors.includes(audienceGroup)) {
      errors.audienceGroup = 'Selected occupation sector is not in the demo roster.';
    }
  }

  if (!channel) errors.channel = 'Please select a delivery channel.';
  else if (!COMMUNICATION_CHANNELS.some((item) => item.id === channel)) {
    errors.channel = 'Please select a supported delivery channel.';
  }

  if (requireSchedule && !scheduledFor) {
    errors.scheduledFor = 'Scheduled date and time is required.';
  } else if (scheduledFor && Number.isNaN(Date.parse(scheduledFor))) {
    errors.scheduledFor = 'Enter a valid scheduled date and time.';
  } else if (requireSchedule && scheduledFor && Date.parse(scheduledFor) <= referenceTime) {
    errors.scheduledFor = 'Scheduled date and time must be in the future.';
  }

  return errors;
}

/**
 * Resolves all sectors associated with the signed-in demo viewer. MemberProfile
 * stores employment types (e.g. "Private company") while the unified admin
 * roster stores industry sectors (e.g. "Education"). Combining both lets
 * BY_SECTOR broadcasts target roster sectors without hiding a viewer's own
 * profile sector value.
 */
export function getViewerSectors(viewerProfile = null, adminMembers = []) {
  const sectors = new Set();
  if (viewerProfile?.employmentSector) {
    const trimmed = String(viewerProfile.employmentSector).trim();
    if (trimmed) sectors.add(trimmed);
  }
  if (Array.isArray(adminMembers) && viewerProfile?.fullName) {
    const rosterMatch = adminMembers.find(
      (member) => member.fullName === viewerProfile.fullName,
    );
    if (rosterMatch?.employmentSector) {
      sectors.add(String(rosterMatch.employmentSector).trim());
    }
  }
  return Array.from(sectors);
}

/**
 * Visibility guard for member-facing notifications.
 * - Non-SENT records (drafts, scheduled, failed, or unknown statuses) never show.
 * - ADMINISTRATORS notifications only show to ADMIN or SUPER_ADMIN.
 * - BY_SECTOR notifications only show when a viewer sector matches.
 */
export function isNotificationVisibleToMember(
  notification,
  currentRole,
  viewerProfile = null,
  viewerSectors = null,
) {
  if (!notification) return false;
  if (notification.status !== undefined && notification.status !== COMMUNICATION_STATUSES.SENT) {
    return false;
  }
  if (notification.audience === 'ADMINISTRATORS') {
    return canAccessAdminPortal(currentRole);
  }
  if (notification.audience === 'BY_SECTOR') {
    if (!notification.audienceGroup) return false;
    const sectors = Array.isArray(viewerSectors)
      ? viewerSectors
      : viewerProfile?.employmentSector
        ? [viewerProfile.employmentSector]
        : [];
    return sectors.includes(notification.audienceGroup);
  }
  if (
    notification.audience === 'ALL_MEMBERS' ||
    notification.audience === 'ACTIVE_MEMBERS'
  ) {
    return true;
  }
  return false;
}

export function countUnreadNotifications(
  notifications = [],
  currentRole,
  viewerProfile = null,
  viewerSectors = null,
) {
  if (!Array.isArray(notifications)) return 0;
  return notifications.filter(
    (item) =>
      isNotificationVisibleToMember(item, currentRole, viewerProfile, viewerSectors) &&
      !item.read,
  ).length;
}

export function filterMemberNotifications(
  notifications = [],
  {
    category = 'ALL',
    readStatus = 'ALL',
    currentRole,
    viewerProfile = null,
    viewerSectors = null,
  } = {},
) {
  if (!Array.isArray(notifications)) return [];
  return [...notifications]
    .filter((item) => {
      if (!isNotificationVisibleToMember(item, currentRole, viewerProfile, viewerSectors)) return false;
      if (category !== 'ALL' && item.category !== category) return false;
      if (readStatus === 'UNREAD' && item.read) return false;
      if (readStatus === 'READ' && !item.read) return false;
      return true;
    })
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export function formatCommDate(value) {
  if (!value) return 'Not scheduled';
  const parsed = Date.parse(value.length === 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(parsed)) return value;
  const includeTime = value.includes('T');
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    ...(includeTime ? { timeStyle: 'short' } : {}),
  }).format(new Date(parsed));
}
