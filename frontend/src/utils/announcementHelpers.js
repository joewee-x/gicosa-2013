import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENT_PRIORITIES,
  ANNOUNCEMENT_STATUSES,
} from '../data/announcements.js';

const PRIORITY_RANK = {
  [ANNOUNCEMENT_PRIORITIES.URGENT]: 3,
  [ANNOUNCEMENT_PRIORITIES.IMPORTANT]: 2,
  [ANNOUNCEMENT_PRIORITIES.NORMAL]: 1,
};

export function normalizeAnnouncementStatus(status) {
  if (typeof status !== 'string') return null;
  const upper = status.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(ANNOUNCEMENT_STATUSES, upper)
    ? ANNOUNCEMENT_STATUSES[upper]
    : null;
}

export function normalizeAnnouncementPriority(priority) {
  if (typeof priority !== 'string') return null;
  const upper = priority.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(ANNOUNCEMENT_PRIORITIES, upper)
    ? ANNOUNCEMENT_PRIORITIES[upper]
    : null;
}

/**
 * Members may ONLY view PUBLISHED announcements.
 * DRAFT and ARCHIVED records are strictly administrator-only.
 */
export function isAnnouncementVisibleToMembers(announcement) {
  if (!announcement) return false;
  return normalizeAnnouncementStatus(announcement.status) === ANNOUNCEMENT_STATUSES.PUBLISHED;
}

export function getAnnouncementCategoryOptions(announcements = []) {
  const unique = new Set(ANNOUNCEMENT_CATEGORIES);
  announcements.forEach((item) => {
    if (item?.category && item.category.trim()) {
      unique.add(item.category.trim());
    }
  });
  return Array.from(unique);
}

export function computeAnnouncementStats(announcements = []) {
  let published = 0;
  let draft = 0;
  let archived = 0;
  let urgentPublished = 0;
  let importantPublished = 0;

  announcements.forEach((item) => {
    const status = normalizeAnnouncementStatus(item.status);
    const priority = normalizeAnnouncementPriority(item.priority);
    if (status === ANNOUNCEMENT_STATUSES.PUBLISHED) {
      published += 1;
      if (priority === ANNOUNCEMENT_PRIORITIES.URGENT) urgentPublished += 1;
      if (priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT) importantPublished += 1;
    }
    if (status === ANNOUNCEMENT_STATUSES.DRAFT) draft += 1;
    if (status === ANNOUNCEMENT_STATUSES.ARCHIVED) archived += 1;
  });

  return {
    total: announcements.length,
    published,
    draft,
    archived,
    urgentPublished,
    importantPublished,
  };
}

export function matchesAnnouncementSearch(announcement, query) {
  const term = String(query || '').trim().toLowerCase();
  if (!term) return true;
  const fields = [
    announcement.title,
    announcement.summary,
    announcement.content,
    announcement.category,
    announcement.priority,
  ];
  return fields.some((value) => String(value || '').toLowerCase().includes(term));
}

export function sortAnnouncements(announcements = []) {
  return [...announcements].sort((a, b) => {
    const rankDiff = (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
    if (rankDiff !== 0) return rankDiff;
    const aDate = a.publishedAt || a.updatedAt || a.createdAt || '';
    const bDate = b.publishedAt || b.updatedAt || b.createdAt || '';
    return bDate.localeCompare(aDate);
  });
}

export function filterAnnouncements(
  announcements = [],
  { search = '', category = 'ALL', priority = 'ALL', status = 'ALL', memberOnly = false } = {},
) {
  const filtered = announcements.filter((item) => {
    if (memberOnly && !isAnnouncementVisibleToMembers(item)) return false;
    if (status !== 'ALL' && normalizeAnnouncementStatus(item.status) !== status) return false;
    if (category !== 'ALL' && item.category !== category) return false;
    if (priority !== 'ALL' && normalizeAnnouncementPriority(item.priority) !== priority) return false;
    return matchesAnnouncementSearch(item, search);
  });

  return sortAnnouncements(filtered);
}

export function validateAnnouncementForm(formData = {}, { requirePublicationDate = false } = {}) {
  const errors = {};

  const title = String(formData.title || '').trim();
  const summary = String(formData.summary || '').trim();
  const content = String(formData.content || '').trim();
  const category = String(formData.category || '').trim();
  const priority = normalizeAnnouncementPriority(formData.priority);
  const publishedAt = String(formData.publishedAt || '').trim();

  if (!title) errors.title = 'Announcement title is required.';
  else if (title.length < 3) errors.title = 'Announcement title must be at least 3 characters.';

  if (!summary) errors.summary = 'A short summary is required.';
  if (!content) errors.content = 'Full announcement content is required.';
  if (!category) errors.category = 'Please choose a category.';
  if (!priority) errors.priority = 'Please select a valid priority.';

  if (requirePublicationDate && !publishedAt) {
    errors.publishedAt = 'Publication date is required when publishing.';
  } else if (publishedAt && Number.isNaN(Date.parse(publishedAt))) {
    errors.publishedAt = 'Enter a valid publication date.';
  }

  return errors;
}

export function formatAnnouncementDate(dateStr) {
  if (!dateStr) return 'Not scheduled';
  const parsed = Date.parse(dateStr.length === 10 ? `${dateStr}T00:00:00` : dateStr);
  if (Number.isNaN(parsed)) return dateStr;
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
  }).format(new Date(parsed));
}
