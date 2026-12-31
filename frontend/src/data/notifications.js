export const NOTIFICATION_PREFERENCE_CHANNELS = Object.freeze([
  {
    id: 'inApp',
    label: 'In-app notifications',
    description: 'Simulated preference flag for in-app alerts. Sent in-app demo messages always appear in the Notification Centre.',
  },
  {
    id: 'email',
    label: 'Email notifications (simulation only)',
    description: 'Mock preference for future email alerts. No emails are currently sent.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp notifications (simulation only)',
    description: 'Mock preference for future WhatsApp updates. No WhatsApp API is connected.',
  },
  {
    id: 'sms',
    label: 'SMS notifications (simulation only)',
    description: 'Mock preference for future SMS alerts. No SMS gateway is connected.',
  },
]);

export const NOTIFICATION_PREFERENCE_CATEGORIES = Object.freeze([
  {
    id: 'generalAnnouncements',
    label: 'General announcements',
    description: 'Portal updates and general demonstration notices.',
  },
  {
    id: 'events',
    label: 'Events',
    description: 'Published upcoming gatherings and schedule updates.',
  },
  {
    id: 'welfare',
    label: 'Welfare',
    description: 'Support notices and welfare check-in reminders.',
  },
  {
    id: 'fellowshipUpdates',
    label: 'Fellowship updates',
    description: 'Community news, mentorship highlights, and set stories.',
  },
  {
    id: 'importantNotices',
    label: 'Important notices',
    description: 'High-priority or urgent demonstration notices.',
  },
]);

export const NOTIFICATION_FILTER_CATEGORIES = Object.freeze([
  'General Update',
  'Events',
  'Welfare',
  'Fellowship News',
  'Important Notice',
  'Emergency Notice',
]);

export const DEFAULT_NOTIFICATION_PREFERENCES = Object.freeze({
  channels: {
    inApp: true,
    email: true,
    whatsapp: false,
    sms: false,
  },
  categories: {
    generalAnnouncements: true,
    events: true,
    welfare: true,
    fellowshipUpdates: true,
    importantNotices: true,
  },
});

/**
 * Strictly fictional member-facing notifications.
 * Admin-only records (audience === 'ADMINISTRATORS') are filtered out for
 * ordinary MEMBER views. Draft/failed/scheduled communications never appear here.
 */
export const INITIAL_MEMBER_NOTIFICATIONS = [
  {
    id: 'notif-member-001',
    title: 'Sample Urgent Notice: Demo Portal Review Reminder',
    message:
      'A fictional urgent demonstration announcement is available in the Announcements section. No official directive is issued.',
    category: 'Important Notice',
    priority: 'URGENT',
    audience: 'ALL_MEMBERS',
    createdAt: '2026-12-29',
    read: false,
    sourceLabel: 'Demo Announcement',
    isDemo: true,
  },
  {
    id: 'notif-member-002',
    title: 'Sample Upcoming Gathering Published',
    message:
      'A fictional featured reunion gathering has been published to the Events page for frontend previewing.',
    category: 'Events',
    priority: 'NORMAL',
    audience: 'ALL_MEMBERS',
    createdAt: '2026-12-24',
    read: false,
    sourceLabel: 'Demo Events',
    isDemo: true,
  },
  {
    id: 'notif-member-003',
    title: 'Sample Portal Feature Overview (Demo)',
    message:
      'This fictional demonstration message illustrates a simulated in-app communication marked as SENT.',
    category: 'General Update',
    priority: 'NORMAL',
    audience: 'ALL_MEMBERS',
    createdAt: '2026-12-18',
    read: true,
    sourceLabel: 'Demo Communications',
    isDemo: true,
  },
  {
    id: 'notif-member-004',
    title: 'Sample Welfare Resources Preview',
    message:
      'Placeholder welfare update demonstrating how category filters and unread states work in the notification centre.',
    category: 'Welfare',
    priority: 'NORMAL',
    audience: 'ACTIVE_MEMBERS',
    createdAt: '2026-12-15',
    read: false,
    sourceLabel: 'Demo Welfare',
    isDemo: true,
  },
  {
    id: 'notif-member-005',
    title: 'Sample Mentorship & Skills Spotlight',
    message:
      'Explore the fictional Member Directory and Community Support pages inside your dashboard.',
    category: 'Fellowship News',
    priority: 'NORMAL',
    audience: 'ALL_MEMBERS',
    createdAt: '2026-12-11',
    read: true,
    sourceLabel: 'Demo Fellowship',
    isDemo: true,
  },
  {
    id: 'notif-admin-001',
    title: 'Admin Internal: Sample Roster Review Queue',
    message:
      'Internal administrator-only notification preview. Ordinary MEMBER accounts must never see this notice.',
    category: 'Important Notice',
    priority: 'IMPORTANT',
    audience: 'ADMINISTRATORS',
    createdAt: '2026-12-28',
    read: false,
    sourceLabel: 'Admin Only (Demo)',
    isDemo: true,
  },
];
