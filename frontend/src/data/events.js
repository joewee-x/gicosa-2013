import { IMAGES } from './images.js';

export const EVENT_STATUSES = Object.freeze({
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  COMPLETED: 'COMPLETED',
});

export const EVENT_STATUS_OPTIONS = Object.freeze([
  EVENT_STATUSES.DRAFT,
  EVENT_STATUSES.PUBLISHED,
  EVENT_STATUSES.COMPLETED,
]);

export const EVENT_CATEGORIES = Object.freeze([
  'Reunion',
  'Meeting',
  'Welfare',
  'Networking',
  'Career & Mentorship',
  'Community Service',
  'General',
]);

export const EDITABLE_EVENT_FIELDS = Object.freeze([
  'title',
  'shortDescription',
  'fullDescription',
  'category',
  'startDateTime',
  'endDateTime',
  'venue',
  'location',
  'organizer',
  'coverImage',
  'featured',
]);

/**
 * Reuse only verified existing Cloudinary demonstration images already configured
 * in src/data/images.js. Do NOT invent official GICOSA event photographs.
 */
export const EVENT_DEMO_IMAGE_PRESETS = Object.freeze([
  {
    id: 'none',
    label: 'No cover image (branded placeholder)',
    url: '',
  },
  {
    id: 'campus-hero',
    label: 'Existing site hero photo (Demo)',
    url: IMAGES.home.hero.secureUrl,
  },
  {
    id: 'emblem-graphic',
    label: 'Institutional emblem graphic (Demo)',
    url: IMAGES.branding.emblem.secureUrl,
  },
]);

export const PUBLIC_EVENT_LABELS = Object.freeze({
  viewDetails: 'View event details',
  viewFullDetails: 'View full event details',
  demoBadge: 'Demo Data',
  demoCoverLabel: 'GICOSA Demo Event',
  officialCoverLabel: 'GICOSA Event',
  hangoutBadge: 'GICOSA Hangout',
  featuredHangoutEyebrow: 'Featured Event — GICOSA Hangout Spotlight',
  featuredPendingEyebrow: 'Featured Event — GICOSA Hangout',
  featuredHangoutTitle: 'GICOSA Hangout',
  hangoutPendingTitle: 'GICOSA Hangout — Official Details Pending',
  hangoutPendingDescription:
    'No verified GICOSA Hangout record is currently published as an upcoming event. Official Hangout details will be featured here once confirmed information is supplied and published by authorized administrators.',
  hangoutMissingHeading: 'Verified information still required before featuring GICOSA Hangout',
  hangoutMissingItems: [
    'Confirmed event date and start/end times',
    'Confirmed venue and location',
    'Approved event description and programme details',
    'Official confirmation to publish from authorized administrators',
  ],
  hangoutPendingFootnote:
    'No dates, times, venues, descriptions, or event photographs have been invented for GICOSA Hangout. This spotlight updates automatically from the shared event schedule once a verified upcoming Hangout is published.',
  browseUpcomingCta: 'Browse Published Upcoming Events',
  dateTimeLabel: 'Date & Time',
  venueLabel: 'Venue & Location',
  categoryLabel: 'Category',
  organizerLabel: 'Organizer',
  fullDetailsHeading: 'Full Event Information',
  backToEvents: 'Back to Events',
  unavailableTitle: 'Event unavailable',
  unavailableDescription:
    'This event may have been unpublished, kept as an administrator draft, marked as a fictional demonstration record, or does not exist. Draft and demo records are never visible to public visitors.',
  noBookingNotice:
    'Event booking and registration are not included in this frontend demonstration. Viewing this page does not register you for any event.',
  demoDetailNotice:
    'Demo Data notice: this record is a fictional demonstration entry from the shared frontend dataset, not an official GICOSA announcement. Its title, date, venue, and organizer must not be treated as confirmed association plans.',
  viewAllEvents: 'View All Events',
});

/**
 * Strictly fictional demonstration events for Milestone 13 frontend testing.
 * These do NOT represent official GICOSA events, dates, venues, or organizers.
 */
export const INITIAL_DEMO_EVENTS = [
  {
    id: 'event-demo-001',
    title: 'Sample Annual Set Reunion (Demo)',
    shortDescription:
      'A fictional demonstration gathering illustrating how a featured set reunion appears across admin and member portals.',
    fullDescription:
      'This is a fictional demonstration event created strictly to preview the Events Management workflow. In production, verified reunion details, programme schedules, and official venue information will be entered by authorized administrators.\n\nNo booking, ticketing, or RSVP registration is active in this frontend demonstration. Members can browse published event information and review upcoming schedules once official notices are approved.',
    category: 'Reunion',
    startDateTime: '2027-02-20T10:00',
    endDateTime: '2027-02-20T15:00',
    venue: 'Example Community Hall (Demo Venue)',
    location: 'Jos, Plateau State',
    organizer: 'Demo Events Committee (Placeholder)',
    coverImage: IMAGES.home.hero.secureUrl,
    featured: true,
    status: EVENT_STATUSES.PUBLISHED,
    createdAt: '2026-12-10',
    updatedAt: '2026-12-18',
    isDemo: true,
  },
  {
    id: 'event-demo-002',
    title: 'Sample Quarterly General Meeting (Demo)',
    shortDescription:
      'Placeholder quarterly meeting entry demonstrating published upcoming agenda details for members.',
    fullDescription:
      'This demonstration record illustrates a published general meeting notice. Actual dates, agenda points, and virtual or in-person meeting instructions will be supplied by verified set leadership when live data is introduced.\n\nTopics shown in this sample layout include reviewing member directory participation, discussing welfare support ideas, and collecting feedback on upcoming gatherings.',
    category: 'Meeting',
    startDateTime: '2027-03-14T16:00',
    endDateTime: '2027-03-14T18:00',
    venue: 'Sample Conference Link (Online Demo)',
    location: 'Online / Remote',
    organizer: 'Demo Secretariat (Placeholder)',
    coverImage: '',
    featured: false,
    status: EVENT_STATUSES.PUBLISHED,
    createdAt: '2026-12-12',
    updatedAt: '2026-12-15',
    isDemo: true,
  },
  {
    id: 'event-demo-003',
    title: 'Sample Career & Mentorship Roundtable (Demo)',
    shortDescription:
      'Fictional networking and mentorship session highlighting how category filters and featured flags work.',
    fullDescription:
      'This fictional event entry showcases a career and mentorship discussion format. Real speaker profiles, session links, and topics are intentionally omitted until verified association programming is approved.\n\nUse this card to inspect event detail layouts across desktop, tablet, and mobile viewports.',
    category: 'Career & Mentorship',
    startDateTime: '2027-04-10T11:00',
    endDateTime: '2027-04-10T13:30',
    venue: 'Example Innovation Hub (Demo Venue)',
    location: 'Abuja, FCT',
    organizer: 'Demo Mentorship Group (Placeholder)',
    coverImage: IMAGES.branding.emblem.secureUrl,
    featured: true,
    status: EVENT_STATUSES.PUBLISHED,
    createdAt: '2026-12-14',
    updatedAt: '2026-12-20',
    isDemo: true,
  },
  {
    id: 'event-demo-004',
    title: 'Sample Community Outreach Planning Day (Demo)',
    shortDescription:
      'A fictional past event used to demonstrate how completed activities appear in the member events archive.',
    fullDescription:
      'This sample completed event shows how previously held gatherings are grouped under Past / Completed Events for member reference.\n\nAll names, locations, and summaries are fictional demonstration copy and do not represent actual GICOSA outreach records or statistics.',
    category: 'Community Service',
    startDateTime: '2026-09-12T09:00',
    endDateTime: '2026-09-12T13:00',
    venue: 'Example Civic Centre (Demo Venue)',
    location: 'Jos, Plateau State',
    organizer: 'Demo Welfare Team (Placeholder)',
    coverImage: IMAGES.home.hero.secureUrl,
    featured: false,
    status: EVENT_STATUSES.COMPLETED,
    createdAt: '2026-08-01',
    updatedAt: '2026-09-15',
    isDemo: true,
  },
  {
    id: 'event-demo-005',
    title: 'Sample Regional Networking Meetup (Demo)',
    shortDescription:
      'Another fictional completed event illustrating archived past-event presentation.',
    fullDescription:
      'Demonstration record representing a completed regional networking meetup. No official attendance metrics, photographs, or quotes are included in this frontend prototype.',
    category: 'Networking',
    startDateTime: '2026-06-27T14:00',
    endDateTime: '2026-06-27T17:00',
    venue: 'Example Courtyard Lounge (Demo Venue)',
    location: 'Lagos, Lagos State',
    organizer: 'Demo Lagos Chapter (Placeholder)',
    coverImage: '',
    featured: false,
    status: EVENT_STATUSES.COMPLETED,
    createdAt: '2026-05-15',
    updatedAt: '2026-06-30',
    isDemo: true,
  },
  {
    id: 'event-demo-006',
    title: 'Draft: Sample Welfare Check-In Forum (Demo)',
    shortDescription:
      'Unpublished draft event visible only to administrators until explicitly published.',
    fullDescription:
      'This draft event exists solely to verify that draft content remains hidden from the member-facing Events page and detail routes. Administrators can edit, publish, or delete this draft with confirmation.',
    category: 'Welfare',
    startDateTime: '2027-05-08T15:00',
    endDateTime: '2027-05-08T16:30',
    venue: 'TBD (Draft Demo Venue)',
    location: 'Online / Remote',
    organizer: 'Demo Welfare Committee (Placeholder)',
    coverImage: '',
    featured: false,
    status: EVENT_STATUSES.DRAFT,
    createdAt: '2026-12-22',
    updatedAt: '2026-12-22',
    isDemo: true,
  },
  {
    id: 'event-demo-007',
    title: 'Draft: Sample Year-End Social Evening (Demo)',
    shortDescription:
      'Administrator-only draft demonstrating deletion and editing safeguards before publication.',
    fullDescription:
      'Use this fictional draft record to test editing validation, publishing workflows, and draft deletion confirmation dialogs without affecting published sample events.',
    category: 'General',
    startDateTime: '2027-11-27T17:00',
    endDateTime: '2027-11-27T21:00',
    venue: 'TBD (Draft Demo Venue)',
    location: 'Kaduna, Kaduna State',
    organizer: 'Demo Social Committee (Placeholder)',
    coverImage: IMAGES.branding.emblem.secureUrl,
    featured: false,
    status: EVENT_STATUSES.DRAFT,
    createdAt: '2026-12-27',
    updatedAt: '2026-12-27',
    isDemo: true,
  },
];
