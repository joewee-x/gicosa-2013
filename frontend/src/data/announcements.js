export const ANNOUNCEMENT_STATUSES = Object.freeze({
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
});

export const ANNOUNCEMENT_STATUS_OPTIONS = Object.freeze([
  ANNOUNCEMENT_STATUSES.DRAFT,
  ANNOUNCEMENT_STATUSES.PUBLISHED,
  ANNOUNCEMENT_STATUSES.ARCHIVED,
]);

export const ANNOUNCEMENT_PRIORITIES = Object.freeze({
  NORMAL: 'NORMAL',
  IMPORTANT: 'IMPORTANT',
  URGENT: 'URGENT',
});

export const ANNOUNCEMENT_PRIORITY_OPTIONS = Object.freeze([
  ANNOUNCEMENT_PRIORITIES.NORMAL,
  ANNOUNCEMENT_PRIORITIES.IMPORTANT,
  ANNOUNCEMENT_PRIORITIES.URGENT,
]);

export const ANNOUNCEMENT_CATEGORIES = Object.freeze([
  'General',
  'Events',
  'Welfare',
  'Membership',
  'Opportunities',
  'Administration',
]);

export const EDITABLE_ANNOUNCEMENT_FIELDS = Object.freeze([
  'title',
  'summary',
  'content',
  'category',
  'priority',
  'publishedAt',
]);

/**
 * Strictly fictional demonstration announcements for Milestone 13 frontend testing.
 * These do NOT represent official GICOSA announcements, policies, or leadership messages.
 */
export const INITIAL_DEMO_ANNOUNCEMENTS = [
  {
    id: 'announcement-demo-001',
    title: 'Sample Urgent Notice: Demo Portal Review Reminder',
    summary:
      'Fictional urgent announcement demonstrating high-priority visual emphasis in the member portal.',
    content:
      'This is a strictly fictional demonstration notice created to showcase how URGENT announcements are visually distinguished across the administrator and member portals.\n\nNo official GICOSA directive, deadline, or payment instruction is communicated here. In a future backend-connected version, verified executive announcements will be authored and published by authorized administrators only.',
    category: 'Administration',
    priority: ANNOUNCEMENT_PRIORITIES.URGENT,
    status: ANNOUNCEMENT_STATUSES.PUBLISHED,
    publishedAt: '2026-12-29',
    createdAt: '2026-12-28',
    updatedAt: '2026-12-29',
    isDemo: true,
  },
  {
    id: 'announcement-demo-002',
    title: 'Sample Important Update: Profile Completion Preview',
    summary:
      'Example important announcement reminding demo reviewers to keep optional profile fields up to date.',
    content:
      'This sample notice illustrates the IMPORTANT priority tier. Members reviewing the portal can filter announcements by category and priority, then open any published notice to read its full message.\n\nOfficial membership guidelines and verification policies will replace this demonstration copy once supplied by the association.',
    category: 'Membership',
    priority: ANNOUNCEMENT_PRIORITIES.IMPORTANT,
    status: ANNOUNCEMENT_STATUSES.PUBLISHED,
    publishedAt: '2026-12-24',
    createdAt: '2026-12-22',
    updatedAt: '2026-12-24',
    isDemo: true,
  },
  {
    id: 'announcement-demo-003',
    title: 'Sample Event Notice: Checking Upcoming Demo Gatherings',
    summary:
      'Fictional announcement linking readers to the new demonstration Events section inside the member dashboard.',
    content:
      'This placeholder announcement demonstrates how event-related updates are displayed to members alongside the Events module.\n\nVisit the Events page in the member dashboard to explore sample upcoming and completed demonstration gatherings. All dates, venues, and descriptions are fictional placeholders.',
    category: 'Events',
    priority: ANNOUNCEMENT_PRIORITIES.NORMAL,
    status: ANNOUNCEMENT_STATUSES.PUBLISHED,
    publishedAt: '2026-12-19',
    createdAt: '2026-12-18',
    updatedAt: '2026-12-19',
    isDemo: true,
  },
  {
    id: 'announcement-demo-004',
    title: 'Sample Community Update: Mentorship & Skills Section',
    summary:
      'General demonstration notice highlighting existing member-portal modules for peer support and discovery.',
    content:
      'Members exploring the GICOSA frontend demo can preview Skills, Services, Community Support, and the privacy-aware Member Directory inside the dashboard.\n\nAll directory records, events, and notices shown in this prototype are fictional sample items stored temporarily in React state.',
    category: 'Opportunities',
    priority: ANNOUNCEMENT_PRIORITIES.NORMAL,
    status: ANNOUNCEMENT_STATUSES.PUBLISHED,
    publishedAt: '2026-12-11',
    createdAt: '2026-12-10',
    updatedAt: '2026-12-11',
    isDemo: true,
  },
  {
    id: 'announcement-demo-005',
    title: 'Draft: Sample Welfare Coordination Brief (Demo)',
    summary:
      'Unpublished draft announcement that must remain hidden from all member-facing pages.',
    content:
      'This draft record verifies that unpublished notices appear only in the administrator portal at /admin/announcements. Administrators can edit and publish this notice, at which point it immediately becomes visible to members.',
    category: 'Welfare',
    priority: ANNOUNCEMENT_PRIORITIES.IMPORTANT,
    status: ANNOUNCEMENT_STATUSES.DRAFT,
    publishedAt: '',
    createdAt: '2026-12-26',
    updatedAt: '2026-12-26',
    isDemo: true,
  },
  {
    id: 'announcement-demo-006',
    title: 'Archived: Sample Earlier Portal Update (Demo)',
    summary:
      'Fictional archived announcement demonstrating restoration controls and member-side exclusion.',
    content:
      'Archived notices are retained for administrator reference but excluded from member-facing announcement lists and detail routes. Administrators may restore archived notices back to draft or republish them with confirmation.',
    category: 'General',
    priority: ANNOUNCEMENT_PRIORITIES.NORMAL,
    status: ANNOUNCEMENT_STATUSES.ARCHIVED,
    publishedAt: '2026-08-14',
    createdAt: '2026-08-10',
    updatedAt: '2026-10-02',
    isDemo: true,
  },
];
