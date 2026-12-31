export const COMMUNICATION_STATUSES = Object.freeze({
  DRAFT: 'DRAFT',
  SCHEDULED: 'SCHEDULED',
  SENT: 'SENT',
  FAILED: 'FAILED',
});

export const COMMUNICATION_STATUS_OPTIONS = Object.freeze([
  COMMUNICATION_STATUSES.DRAFT,
  COMMUNICATION_STATUSES.SCHEDULED,
  COMMUNICATION_STATUSES.SENT,
  COMMUNICATION_STATUSES.FAILED,
]);

export const COMMUNICATION_CATEGORIES = Object.freeze([
  'General Update',
  'Fellowship News',
  'Welfare',
  'Events',
  'Important Notice',
  'Emergency Notice',
]);

export const COMMUNICATION_PRIORITIES = Object.freeze({
  NORMAL: 'NORMAL',
  IMPORTANT: 'IMPORTANT',
  URGENT: 'URGENT',
});

export const COMMUNICATION_PRIORITY_OPTIONS = Object.freeze([
  COMMUNICATION_PRIORITIES.NORMAL,
  COMMUNICATION_PRIORITIES.IMPORTANT,
  COMMUNICATION_PRIORITIES.URGENT,
]);

export const COMMUNICATION_CHANNELS = Object.freeze([
  { id: 'IN_APP', label: 'In-app notification', simulated: true },
  { id: 'EMAIL', label: 'Email (simulation only)', simulated: true },
  { id: 'WHATSAPP', label: 'WhatsApp (simulation only)', simulated: true },
  { id: 'SMS', label: 'SMS (simulation only)', simulated: true },
]);

export const COMMUNICATION_AUDIENCES = Object.freeze([
  {
    id: 'ALL_MEMBERS',
    label: 'All members',
    description: 'Includes all fictional member records in the demo roster.',
  },
  {
    id: 'ACTIVE_MEMBERS',
    label: 'Active members',
    description: 'Targets members with ACTIVE account status only.',
  },
  {
    id: 'ADMINISTRATORS',
    label: 'Administrators',
    description: 'Targets ADMIN and SUPER_ADMIN accounts only (not visible to ordinary members).',
  },
  {
    id: 'BY_SECTOR',
    label: 'Members by sector',
    description: 'Targets active members belonging to a selected occupation sector.',
  },
]);

export const EDITABLE_COMMUNICATION_FIELDS = Object.freeze([
  'title',
  'body',
  'category',
  'priority',
  'audience',
  'audienceGroup',
  'channel',
  'scheduledFor',
]);

/**
 * Strictly fictional demonstration communications for Milestone 14.
 * No real email, SMS, WhatsApp, or push notifications are ever transmitted.
 */
export const INITIAL_DEMO_COMMUNICATIONS = [
  {
    id: 'comm-demo-001',
    title: 'Sample Portal Feature Overview (Demo)',
    body: 'This fictional demonstration message illustrates a simulated in-app communication marked as SENT. No real external email, SMS, or WhatsApp message was delivered.\n\nMembers exploring the portal can review upcoming demo events and published announcements from the dashboard navigation.',
    category: 'General Update',
    priority: COMMUNICATION_PRIORITIES.NORMAL,
    audience: 'ALL_MEMBERS',
    audienceGroup: '',
    channel: 'IN_APP',
    status: COMMUNICATION_STATUSES.SENT,
    createdAt: '2026-12-18',
    scheduledFor: '',
    sentAt: '2026-12-18T10:30',
    simulatedDelivery: {
      targeted: 12,
      simulatedDelivered: 12,
      simulatedFailed: 0,
      note: 'Simulated in-app delivery only — no external service used.',
    },
    isDemo: true,
  },
  {
    id: 'comm-demo-002',
    title: 'Sample Event Reminder Notice (Demo)',
    body: 'Fictional reminder demonstrating a simulated email broadcast for upcoming sample events. No actual emails were sent to any address.\n\nUse this entry to review read-only sent communication records and simulated delivery summaries.',
    category: 'Events',
    priority: COMMUNICATION_PRIORITIES.IMPORTANT,
    audience: 'ACTIVE_MEMBERS',
    audienceGroup: '',
    channel: 'EMAIL',
    status: COMMUNICATION_STATUSES.SENT,
    createdAt: '2026-12-22',
    scheduledFor: '',
    sentAt: '2026-12-22T14:15',
    simulatedDelivery: {
      targeted: 10,
      simulatedDelivered: 9,
      simulatedFailed: 1,
      note: 'Simulated email delivery outcome only — no SMTP/API service connected.',
    },
    isDemo: true,
  },
  {
    id: 'comm-demo-003',
    title: 'Scheduled: Sample Welfare Check-In Dispatch (Demo)',
    body: 'This fictional message is scheduled for future demonstration review. Administrators may preview the audience, send immediately (simulated), or cancel the schedule to return it to Draft.',
    category: 'Welfare',
    priority: COMMUNICATION_PRIORITIES.NORMAL,
    audience: 'ACTIVE_MEMBERS',
    audienceGroup: '',
    channel: 'WHATSAPP',
    status: COMMUNICATION_STATUSES.SCHEDULED,
    createdAt: '2026-12-27',
    scheduledFor: '2027-01-15T09:00',
    sentAt: '',
    simulatedDelivery: null,
    isDemo: true,
  },
  {
    id: 'comm-demo-004',
    title: 'Draft: Sample Fellowship Newsletter Outline (Demo)',
    body: 'Draft message visible only in the Administrator Communications Centre. Complete editing before scheduling or simulating a send.',
    category: 'Fellowship News',
    priority: COMMUNICATION_PRIORITIES.NORMAL,
    audience: 'ALL_MEMBERS',
    audienceGroup: '',
    channel: 'IN_APP',
    status: COMMUNICATION_STATUSES.DRAFT,
    createdAt: '2026-12-28',
    scheduledFor: '',
    sentAt: '',
    simulatedDelivery: null,
    isDemo: true,
  },
  {
    id: 'comm-demo-005',
    title: 'Draft: Internal Admin Review Coordination (Demo)',
    body: 'Fictional administrator-only draft intended strictly for ADMIN and SUPER_ADMIN accounts. Ordinary members must never see this record.',
    category: 'Important Notice',
    priority: COMMUNICATION_PRIORITIES.IMPORTANT,
    audience: 'ADMINISTRATORS',
    audienceGroup: '',
    channel: 'IN_APP',
    status: COMMUNICATION_STATUSES.DRAFT,
    createdAt: '2026-12-29',
    scheduledFor: '',
    sentAt: '',
    simulatedDelivery: null,
    isDemo: true,
  },
  {
    id: 'comm-demo-006',
    title: 'Sample Failed SMS Dispatch Simulation (Demo)',
    body: 'Fictional demonstration message representing a simulated delivery failure state so administrators can inspect failure tracking in the overview and reports.',
    category: 'Emergency Notice',
    priority: COMMUNICATION_PRIORITIES.URGENT,
    audience: 'ACTIVE_MEMBERS',
    audienceGroup: '',
    channel: 'SMS',
    status: COMMUNICATION_STATUSES.FAILED,
    createdAt: '2026-12-12',
    scheduledFor: '',
    sentAt: '2026-12-12T16:00',
    simulatedDelivery: {
      targeted: 10,
      simulatedDelivered: 0,
      simulatedFailed: 10,
      note: 'Simulated failure record — no SMS gateway is connected.',
    },
    isDemo: true,
  },
];
