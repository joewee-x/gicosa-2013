import { computeAdminMemberStats, getMemberCompletionSummary } from './adminMemberHelpers.js';
import { computeEventStats } from './eventHelpers.js';
import { computeAnnouncementStats } from './announcementHelpers.js';
import { computeCommunicationStats } from './communicationHelpers.js';
import { COMMUNICATION_CHANNELS } from '../data/communications.js';
import { ANNOUNCEMENT_PRIORITIES } from '../data/announcements.js';

function normalizeDateBound(dateStr, isEnd = false) {
  if (!dateStr) return null;
  const parsed = Date.parse(`${dateStr}${isEnd ? 'T23:59:59.999' : 'T00:00:00.000'}`);
  return Number.isNaN(parsed) ? null : parsed;
}

export function filterItemsByDateRange(items = [], dateGetter, fromDate = '', toDate = '') {
  const fromMs = normalizeDateBound(fromDate, false);
  const toMs = normalizeDateBound(toDate, true);
  if (fromMs === null && toMs === null) return items;

  return items.filter((item) => {
    const raw = dateGetter(item);
    if (!raw) return false;
    const ms = Date.parse(raw.length === 10 ? `${raw}T12:00:00` : raw);
    if (Number.isNaN(ms)) return false;
    if (fromMs !== null && ms < fromMs) return false;
    if (toMs !== null && ms > toMs) return false;
    return true;
  });
}

function countByKey(items, keyFn) {
  const map = new Map();
  items.forEach((item) => {
    const key = keyFn(item) || 'Unspecified';
    map.set(key, (map.get(key) || 0) + 1);
  });
  return Array.from(map.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function buildMembershipReport(adminMembers = [], { fromDate = '', toDate = '' } = {}) {
  const filtered = filterItemsByDateRange(
    adminMembers,
    (m) => m.registeredAt,
    fromDate,
    toDate,
  );
  const stats = computeAdminMemberStats(filtered);

  const byLocation = countByKey(filtered, (m) => {
    const state = m.stateCountry ? m.stateCountry.split(',')[0].trim() : '';
    return state || m.city || 'Unspecified';
  });

  const bySector = countByKey(filtered, (m) => m.employmentSector || 'Unspecified');
  const byOccupation = countByKey(filtered, (m) => m.occupation || 'Unspecified');

  const registrationsByMonth = countByKey(filtered, (m) =>
    m.registeredAt ? m.registeredAt.slice(0, 7) : 'Unknown',
  ).sort((a, b) => a.label.localeCompare(b.label));

  const completionBreakdown = filtered.map((member) => {
    const summary = getMemberCompletionSummary(member);
    return {
      id: member.id,
      fullName: member.fullName,
      accountStatus: member.accountStatus,
      role: member.role,
      location: [member.city, member.stateCountry?.split(',')[0]].filter(Boolean).join(', '),
      sector: member.employmentSector || 'Unspecified',
      registeredAt: member.registeredAt,
      completionStatus: summary.statusLabel,
      completionPercent: summary.percentage,
    };
  });

  const averageCompletionPercent = completionBreakdown.length
    ? Math.round(
        completionBreakdown.reduce((sum, item) => sum + item.completionPercent, 0) /
          completionBreakdown.length,
      )
    : 0;

  return {
    records: filtered,
    stats,
    byStatus: [
      { label: 'Active', count: stats.active },
      { label: 'Suspended', count: stats.suspended },
    ],
    byCompletion: [
      { label: 'Complete', count: stats.complete },
      { label: 'Incomplete', count: stats.incomplete },
    ],
    averageCompletionPercent,
    byLocation,
    bySector,
    byOccupation,
    registrationsByMonth,
    completionBreakdown,
  };
}

export function buildEventsReport(
  events = [],
  { fromDate = '', toDate = '', category = 'ALL', status = 'ALL' } = {},
) {
  let filtered = filterItemsByDateRange(
    events,
    (e) => e.startDateTime || e.createdAt,
    fromDate,
    toDate,
  );
  if (category !== 'ALL') {
    filtered = filtered.filter((e) => e.category === category);
  }
  if (status !== 'ALL') {
    filtered = filtered.filter((e) => e.status === status);
  }

  const stats = computeEventStats(filtered);
  return {
    records: filtered,
    stats,
    byStatus: [
      { label: 'Published', count: stats.published },
      { label: 'Draft', count: stats.draft },
      { label: 'Completed', count: stats.completed },
    ],
    byCategory: countByKey(filtered, (e) => e.category),
  };
}

export function buildAnnouncementsReport(
  announcements = [],
  { fromDate = '', toDate = '', category = 'ALL', status = 'ALL' } = {},
) {
  let filtered = filterItemsByDateRange(
    announcements,
    (a) => a.publishedAt || a.createdAt,
    fromDate,
    toDate,
  );
  if (category !== 'ALL') {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (status !== 'ALL') {
    filtered = filtered.filter((a) => a.status === status);
  }

  const stats = computeAnnouncementStats(filtered);
  const byPriority = [
    {
      label: 'Urgent',
      count: filtered.filter((a) => a.priority === ANNOUNCEMENT_PRIORITIES.URGENT).length,
    },
    {
      label: 'Important',
      count: filtered.filter((a) => a.priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT).length,
    },
    {
      label: 'Normal',
      count: filtered.filter((a) => a.priority === ANNOUNCEMENT_PRIORITIES.NORMAL).length,
    },
  ];

  return {
    records: filtered,
    stats,
    byPriority,
    byStatus: [
      { label: 'Published', count: stats.published },
      { label: 'Draft', count: stats.draft },
      { label: 'Archived', count: stats.archived },
    ],
  };
}

export function buildCommunicationsReport(
  communications = [],
  { fromDate = '', toDate = '', category = 'ALL', status = 'ALL' } = {},
) {
  let filtered = filterItemsByDateRange(
    communications,
    (c) => c.createdAt,
    fromDate,
    toDate,
  );
  if (category !== 'ALL') {
    filtered = filtered.filter((c) => c.category === category);
  }
  if (status !== 'ALL') {
    filtered = filtered.filter((c) => c.status === status);
  }

  const stats = computeCommunicationStats(filtered);
  const simulatedDelivered = filtered.reduce(
    (sum, item) => sum + (item.simulatedDelivery?.simulatedDelivered || 0),
    0,
  );
  const simulatedFailed = filtered.reduce(
    (sum, item) => sum + (item.simulatedDelivery?.simulatedFailed || 0),
    0,
  );

  return {
    records: filtered,
    stats,
    simulatedDelivered,
    simulatedFailed,
    byStatus: [
      { label: 'Sent (sim)', count: stats.sent },
      { label: 'Scheduled', count: stats.scheduled },
      { label: 'Draft', count: stats.draft },
      { label: 'Failed (sim)', count: stats.failed },
    ],
    byChannel: COMMUNICATION_CHANNELS.map((channel) => ({
      label: channel.label,
      count: filtered.filter((c) => c.channel === channel.id).length,
    })),
  };
}

/**
 * RFC 4180 compliant CSV cell escaping (handles commas, quotes, CR/LF).
 */
export function escapeCsvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvString(columns = [], rows = []) {
  const headerLine = columns.map((col) => escapeCsvCell(col.label)).join(',');
  const bodyLines = rows.map((row) =>
    columns
      .map((col) => {
        const raw = typeof col.value === 'function' ? col.value(row) : row[col.key];
        return escapeCsvCell(raw);
      })
      .join(','),
  );
  return [headerLine, ...bodyLines].join('\r\n');
}

export function downloadCsvFile(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
