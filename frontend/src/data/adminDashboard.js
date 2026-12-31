import { ROLES } from './roles.js';

/**
 * Strictly fictional demonstration metrics for the Admin Dashboard Overview.
 * These figures do NOT represent real GICOSA membership statistics.
 */
export const ADMIN_DEMO_STATS = Object.freeze([
  {
    id: 'total-members',
    label: 'Total Registered Members',
    value: 148,
    detail: 'Sample demo count',
    accent: 'green',
  },
  {
    id: 'active-members',
    label: 'Active Members',
    value: 112,
    detail: 'Active in last 90 days (demo)',
    accent: 'green',
  },
  {
    id: 'incomplete-profiles',
    label: 'Incomplete Profiles',
    value: 41,
    detail: 'Needs profile follow-up (demo)',
    accent: 'yellow',
  },
  {
    id: 'new-registrations',
    label: 'New Registrations',
    value: 12,
    detail: 'Sample past 30 days',
    accent: 'green',
  },
  {
    id: 'completed-profiles',
    label: 'Completed Profiles',
    value: 107,
    detail: '72% of sample total',
    accent: 'green',
  },
]);

export const ADMIN_MEMBERSHIP_BREAKDOWN = Object.freeze({
  total: 148,
  completedProfiles: 107,
  incompleteProfiles: 41,
  activeMembers: 112,
  inactiveOrPending: 36,
});

export const ADMIN_RECENT_REGISTRATIONS = Object.freeze([
  {
    id: 'demo-reg-01',
    fullName: 'Amara Bello',
    location: 'Abuja, FCT',
    registeredAt: '2026-12-28',
    completionStatus: 'Complete',
    completionPercent: 100,
  },
  {
    id: 'demo-reg-02',
    fullName: 'Zainab Musa',
    location: 'Jos, Plateau',
    registeredAt: '2026-12-26',
    completionStatus: 'In Progress',
    completionPercent: 64,
  },
  {
    id: 'demo-reg-03',
    fullName: 'Tunde Akinyemi',
    location: 'Lagos, Lagos',
    registeredAt: '2026-12-23',
    completionStatus: 'Incomplete',
    completionPercent: 38,
  },
  {
    id: 'demo-reg-04',
    fullName: 'Fatima Abdullahi',
    location: 'Ilorin, Kwara',
    registeredAt: '2026-12-20',
    completionStatus: 'Complete',
    completionPercent: 95,
  },
  {
    id: 'demo-reg-05',
    fullName: 'Musa Ibrahim',
    location: 'Maiduguri, Borno',
    registeredAt: '2026-12-17',
    completionStatus: 'In Progress',
    completionPercent: 72,
  },
]);

export const INITIAL_ADMIN_ACTIVITY = [
  {
    id: 'act-demo-01',
    category: 'registration',
    title: 'New registration received',
    description: 'Fictional demo account Amara Bello submitted a registration.',
    timestamp: '2 hours ago',
    isDemo: true,
  },
  {
    id: 'act-demo-02',
    category: 'profile',
    title: 'Member profile updated',
    description: 'Fictional demo member Zainab Musa updated career details.',
    timestamp: '5 hours ago',
    isDemo: true,
  },
  {
    id: 'act-demo-03',
    category: 'announcement',
    title: 'Announcement drafted',
    description: 'Sample draft prepared for upcoming set review notice.',
    timestamp: '1 day ago',
    isDemo: true,
  },
  {
    id: 'act-demo-04',
    category: 'review',
    title: 'Member profile reviewed',
    description: 'Sample profile completion check completed for Fatima Abdullahi.',
    timestamp: '2 days ago',
    isDemo: true,
  },
];

export const ADMIN_DEMO_NOTIFICATIONS = Object.freeze([
  {
    id: 'notif-demo-01',
    title: 'Incomplete profile reminder',
    message: 'Several fictional demo profiles have missing hometown, birthday, or education fields.',
    time: '1 hour ago',
    unread: true,
  },
  {
    id: 'notif-demo-02',
    title: 'Draft announcement awaiting review',
    message: 'Example announcement draft is ready for future publishing tools.',
    time: '6 hours ago',
    unread: true,
  },
  {
    id: 'notif-demo-03',
    title: 'Demo registration summary',
    message: 'Recent fictional registrations are available for review inside Member Management.',
    time: '1 day ago',
    unread: false,
  },
]);

export const ADMIN_QUICK_ACTIONS = Object.freeze([
  {
    id: 'view-members',
    title: 'View Members',
    description: 'Search, filter, review, and manage fictional demonstration member records.',
    to: '/admin/members',
    status: 'Available',
  },
  {
    id: 'incomplete-profiles',
    title: 'Review Incomplete Profiles',
    description: 'Jump directly to demo members with missing important profile fields.',
    to: '/admin/members?view=incomplete',
    status: 'Available',
  },
  {
    id: 'manage-announcements',
    title: 'Manage Announcements',
    description: 'Create, edit, publish, archive, and restore demonstration announcements.',
    to: '/admin/announcements',
    status: 'Available',
  },
  {
    id: 'manage-events',
    title: 'Manage Events',
    description: 'Create, edit, publish, complete, and manage draft demonstration events.',
    to: '/admin/events',
    status: 'Available',
  },
]);

/**
 * Fictional demonstration accounts used in Super Admin Management.
 * Names are fictional placeholders and do NOT represent actual GICOSA
 * executives or administrators.
 */
export const INITIAL_ADMIN_DEMO_USERS = [
  {
    id: 'demo-user-super',
    fullName: 'Adaeze Okafor',
    email: 'adaeze@example.com',
    role: ROLES.SUPER_ADMIN,
    joinedAt: '2026-01-10',
    profileStatus: 'Complete',
    location: 'Jos, Plateau',
    isProtectedSuperAdmin: true,
    note: 'Primary seeded Super Admin (protected demo account)',
  },
  {
    id: 'demo-user-01',
    fullName: 'Amara Bello',
    email: 'amara.bello@example.com',
    role: ROLES.ADMIN,
    joinedAt: '2026-02-14',
    profileStatus: 'Complete',
    location: 'Abuja, FCT',
    isProtectedSuperAdmin: false,
    note: 'Fictional demo account',
  },
  {
    id: 'demo-user-02',
    fullName: 'Chidi Nwosu',
    email: 'chidi.nwosu@example.com',
    role: ROLES.ADMIN,
    joinedAt: '2026-03-02',
    profileStatus: 'Complete',
    location: 'Enugu, Enugu',
    isProtectedSuperAdmin: false,
    note: 'Fictional demo account',
  },
  {
    id: 'demo-user-03',
    fullName: 'Zainab Musa',
    email: 'zainab.musa@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-04-19',
    profileStatus: 'In Progress',
    location: 'Jos, Plateau',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
  {
    id: 'demo-user-04',
    fullName: 'Tunde Akinyemi',
    email: 'tunde.akinyemi@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-05-08',
    profileStatus: 'Incomplete',
    location: 'Lagos, Lagos',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
  {
    id: 'demo-user-05',
    fullName: 'Ifeoma Okeke',
    email: 'ifeoma.okeke@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-06-11',
    profileStatus: 'Complete',
    location: 'Port Harcourt, Rivers',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
  {
    id: 'demo-user-06',
    fullName: 'Bashir Garba',
    email: 'bashir.garba@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-07-22',
    profileStatus: 'Complete',
    location: 'Kano, Kano',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
  {
    id: 'demo-user-07',
    fullName: 'Samuel Danjuma',
    email: 'samuel.danjuma@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-08-30',
    profileStatus: 'Complete',
    location: 'Kaduna, Kaduna',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
  {
    id: 'demo-user-08',
    fullName: 'Fatima Abdullahi',
    email: 'fatima.abdullahi@example.com',
    role: ROLES.MEMBER,
    joinedAt: '2026-12-20',
    profileStatus: 'Complete',
    location: 'Ilorin, Kwara',
    isProtectedSuperAdmin: false,
    note: 'Eligible fictional demo member',
  },
];

export const ADMIN_PLACEHOLDER_SECTIONS = Object.freeze({
  members: {
    title: 'Members Management',
    eyebrow: 'Administration — Future Module',
    description:
      'Full member roster search, verification workflows, incomplete-profile outreach, and account review will be implemented in a future milestone.',
    plannedItems: [
      'Searchable administrative roster with profile completion filters',
      'Review and follow up on incomplete member profiles',
      'Account status notes and verification controls (backend required)',
      'Safe handling of private directory fields per executive permissions',
    ],
  },
  events: {
    title: 'Events Management',
    eyebrow: 'Administration — Future Module',
    description:
      'Event creation, reunion planning, attendance tracking, and RSVP oversight are reserved for a future approved milestone.',
    plannedItems: [
      'Draft, schedule, and publish GICOSA Set 2013 gatherings',
      'Manage venue, date, and event briefing details',
      'Track member attendance and RSVP summaries',
    ],
  },
  announcements: {
    title: 'Announcements',
    eyebrow: 'Administration — Future Module',
    description:
      'Drafting, approving, and publishing official association notices will be added in a future milestone.',
    plannedItems: [
      'Create and preview official set announcements',
      'Categorize notices (welfare, reunions, general updates)',
      'Publish history and editorial workflow (backend required)',
    ],
  },
  communications: {
    title: 'Communications',
    eyebrow: 'Administration — Future Module',
    description:
      'Structured member outreach, broadcast templates, and welfare notification tools are planned for a future milestone.',
    plannedItems: [
      'Draft email and WhatsApp broadcast templates',
      'Segment recipients by location or profile status (backend required)',
      'Message delivery logs and consent respect',
    ],
  },
  reports: {
    title: 'Reports & Insights',
    eyebrow: 'Administration — Future Module',
    description:
      'Exportable membership reports, engagement trends, and audit summaries will be implemented once verified backend data is available.',
    plannedItems: [
      'Profile completion and registration trend reports',
      'Skill, service, and business participation summaries',
      'Role-change and administrative audit log exports (backend required)',
    ],
  },
  settings: {
    title: 'Admin Settings',
    eyebrow: 'Administration — Future Module',
    description:
      'Portal configuration, executive permission policies, and notification rules are prepared here for future implementation.',
    plannedItems: [
      'Role policy reference and future backend security checklist',
      'Administrative notification preferences',
      'Association branding and portal metadata configuration',
    ],
  },
});
