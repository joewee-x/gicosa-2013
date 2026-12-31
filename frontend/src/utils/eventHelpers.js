import { EVENT_CATEGORIES, EVENT_STATUSES } from '../data/events.js';

export function normalizeEventStatus(status) {
  if (typeof status !== 'string') return null;
  const upper = status.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(EVENT_STATUSES, upper)
    ? EVENT_STATUSES[upper]
    : null;
}

/**
 * Members may only view PUBLISHED or COMPLETED events.
 * DRAFT or invalid records are strictly administrator-only.
 */
export function isEventVisibleToMembers(event) {
  if (!event) return false;
  const status = normalizeEventStatus(event.status);
  return status === EVENT_STATUSES.PUBLISHED || status === EVENT_STATUSES.COMPLETED;
}

/**
 * Classify a member-visible event as UPCOMING or PAST.
 * Returns null for non-member-visible records (e.g., DRAFT).
 */
export function classifyMemberEventTiming(event, referenceTime = Date.now()) {
  if (!isEventVisibleToMembers(event)) return null;
  if (event.status === EVENT_STATUSES.COMPLETED) return 'PAST';

  const endMs = Date.parse(event.endDateTime || event.startDateTime || '');
  if (!Number.isNaN(endMs) && endMs < referenceTime) {
    return 'PAST';
  }
  return 'UPCOMING';
}

/**
 * Public visitors may view member-visible events (`PUBLISHED`/`COMPLETED`).
 * Drafts remain strictly administrator-only. Fictional demonstration records
 * (`isDemo: true`) ARE rendered on public surfaces, but every public card,
 * spotlight, and detail view labels them explicitly as Demo Data (ADR-039);
 * admin-authored records (`isDemo: false`) render without that label.
 */
export function isEventVisibleToPublic(event) {
  return isEventVisibleToMembers(event);
}

/**
 * Identifies a GICOSA Hangout event by title so an upcoming, published Hangout
 * receives featured prominence without fabricating a Hangout record.
 */
export function isGicosaHangoutEvent(event) {
  if (!event || typeof event.title !== 'string') return false;
  return /\bhangout\b/i.test(event.title);
}

/**
 * Publicly visible upcoming events: strictly PUBLISHED (never DRAFT/COMPLETED),
 * classified UPCOMING, ordered soonest first.
 */
export function getPublicUpcomingEvents(events = [], referenceTime = Date.now()) {
  return (Array.isArray(events) ? events : [])
    .filter(
      (event) =>
        isEventVisibleToPublic(event) &&
        normalizeEventStatus(event.status) === EVENT_STATUSES.PUBLISHED &&
        classifyMemberEventTiming(event, referenceTime) === 'UPCOMING',
    )
    .sort(
      (a, b) =>
        (Date.parse(a.startDateTime || '') || 0) -
        (Date.parse(b.startDateTime || '') || 0),
    );
}

/**
 * Publicly visible past/completed events (COMPLETED status or published events
 * whose scheduled end time has passed), ordered most recent first.
 */
export function getPublicPastEvents(events = [], referenceTime = Date.now()) {
  return (Array.isArray(events) ? events : [])
    .filter(
      (event) =>
        isEventVisibleToPublic(event) &&
        classifyMemberEventTiming(event, referenceTime) === 'PAST',
    )
    .sort(
      (a, b) =>
        (Date.parse(b.startDateTime || '') || 0) -
        (Date.parse(a.startDateTime || '') || 0),
    );
}

/**
 * Checks that essential event information is present and non-placeholder so a
 * record is never spotlighted with missing, TBD, or incomplete details.
 */
export function hasEssentialEventDetails(event) {
  if (!event || typeof event !== 'object') return false;
  if (typeof event.title !== 'string' || !event.title.trim()) return false;

  const startMs = Date.parse(event.startDateTime || '');
  const endMs = Date.parse(event.endDateTime || '');
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) return false;

  const venue = String(event.venue || '').trim();
  const location = String(event.location || '').trim();
  if (!venue || /\btbd\b/i.test(venue)) return false;
  if (!location || /\btbd\b/i.test(location)) return false;

  if (!String(event.shortDescription || '').trim()) return false;
  if (!String(event.fullDescription || '').trim()) return false;

  return true;
}

/**
 * A GICOSA Hangout qualifies for public featured prominence only when it is
 * PUBLISHED, scheduled in the future (UPCOMING), identified as a Hangout by
 * title, and carries essential non-TBD details.
 */
export function isVerifiedHangoutEvent(event, referenceTime = Date.now()) {
  if (!isGicosaHangoutEvent(event)) return false;
  if (!isEventVisibleToPublic(event)) return false;
  if (normalizeEventStatus(event.status) !== EVENT_STATUSES.PUBLISHED) return false;
  if (classifyMemberEventTiming(event, referenceTime) !== 'UPCOMING') return false;
  return hasEssentialEventDetails(event);
}

/**
 * Returns the eligible upcoming published GICOSA Hangout for public spotlight
 * sections (both /events and the homepage), or null when none qualifies.
 */
export function selectPublicHangoutEvent(events = [], referenceTime = Date.now()) {
  return (
    getPublicUpcomingEvents(events, referenceTime).find((event) =>
      isVerifiedHangoutEvent(event, referenceTime),
    ) || null
  );
}

/**
 * Selects the public spotlight event with kind 'HANGOUT' or 'FEATURED':
 * a verified upcoming published GICOSA Hangout always takes precedence;
 * otherwise the earliest upcoming published event flagged `featured` with
 * complete essential details (e.g., the yearly set reunion demonstration
 * record); otherwise the earliest upcoming published event at all. Returns
 * null only when no publicly visible upcoming event exists.
 */
export function selectPublicFeaturedEvent(events = [], referenceTime = Date.now()) {
  const upcoming = getPublicUpcomingEvents(events, referenceTime);
  const hangout = upcoming.find((event) =>
    isVerifiedHangoutEvent(event, referenceTime),
  );
  if (hangout) return { event: hangout, kind: 'HANGOUT' };

  const featured = upcoming.find(
    (event) => Boolean(event.featured) && hasEssentialEventDetails(event),
  );
  if (featured) return { event: featured, kind: 'FEATURED' };

  const fallback = upcoming[0];
  return fallback ? { event: fallback, kind: 'FEATURED' } : null;
}

export function isValidImageUrl(url) {
  if (!url || typeof url !== 'string' || !url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getEventCategoryOptions(events = []) {
  const unique = new Set(EVENT_CATEGORIES);
  events.forEach((event) => {
    if (event?.category && event.category.trim()) {
      unique.add(event.category.trim());
    }
  });
  return Array.from(unique);
}

export function computeEventStats(events = [], referenceTime = Date.now()) {
  let published = 0;
  let draft = 0;
  let completed = 0;
  let upcoming = 0;
  let featured = 0;

  events.forEach((event) => {
    const status = normalizeEventStatus(event.status);
    if (status === EVENT_STATUSES.PUBLISHED) published += 1;
    if (status === EVENT_STATUSES.DRAFT) draft += 1;
    if (status === EVENT_STATUSES.COMPLETED) completed += 1;
    if (classifyMemberEventTiming(event, referenceTime) === 'UPCOMING') upcoming += 1;
    if (event.featured) featured += 1;
  });

  return {
    total: events.length,
    published,
    draft,
    completed,
    upcoming,
    featured,
  };
}

export function matchesEventSearch(event, query) {
  const term = String(query || '').trim().toLowerCase();
  if (!term) return true;
  const fields = [
    event.title,
    event.shortDescription,
    event.fullDescription,
    event.category,
    event.venue,
    event.location,
    event.organizer,
  ];
  return fields.some((value) => String(value || '').toLowerCase().includes(term));
}

export function filterEvents(
  events = [],
  { search = '', category = 'ALL', status = 'ALL', timing = 'ALL', memberOnly = false } = {},
  referenceTime = Date.now(),
) {
  return events
    .filter((event) => {
      if (memberOnly && !isEventVisibleToMembers(event)) return false;
      if (status !== 'ALL' && normalizeEventStatus(event.status) !== status) return false;
      if (category !== 'ALL' && event.category !== category) return false;
      if (timing !== 'ALL') {
        const eventTiming = classifyMemberEventTiming(event, referenceTime);
        if (eventTiming !== timing) return false;
      }
      return matchesEventSearch(event, search);
    })
    .sort((a, b) => {
      const aTime = Date.parse(a.startDateTime || '') || 0;
      const bTime = Date.parse(b.startDateTime || '') || 0;
      return bTime - aTime;
    });
}

export function validateEventForm(formData = {}) {
  const errors = {};

  const title = String(formData.title || '').trim();
  const shortDescription = String(formData.shortDescription || '').trim();
  const fullDescription = String(formData.fullDescription || '').trim();
  const category = String(formData.category || '').trim();
  const startDateTime = String(formData.startDateTime || '').trim();
  const endDateTime = String(formData.endDateTime || '').trim();
  const venue = String(formData.venue || '').trim();
  const location = String(formData.location || '').trim();
  const organizer = String(formData.organizer || '').trim();
  const coverImage = String(formData.coverImage || '').trim();

  if (!title) errors.title = 'Event title is required.';
  else if (title.length < 3) errors.title = 'Event title must be at least 3 characters.';

  if (!shortDescription) errors.shortDescription = 'Short description is required.';
  if (!fullDescription) errors.fullDescription = 'Full description is required.';
  if (!category) errors.category = 'Please choose an event category.';

  if (!startDateTime) {
    errors.startDateTime = 'Start date and time is required.';
  } else if (Number.isNaN(Date.parse(startDateTime))) {
    errors.startDateTime = 'Enter a valid start date and time.';
  }

  if (!endDateTime) {
    errors.endDateTime = 'End date and time is required.';
  } else if (Number.isNaN(Date.parse(endDateTime))) {
    errors.endDateTime = 'Enter a valid end date and time.';
  }

  if (
    startDateTime &&
    endDateTime &&
    !errors.startDateTime &&
    !errors.endDateTime &&
    Date.parse(endDateTime) <= Date.parse(startDateTime)
  ) {
    errors.endDateTime = 'End date and time must be after the start date and time.';
  }

  if (!venue) errors.venue = 'Venue is required.';
  if (!location) errors.location = 'Location is required.';
  if (!organizer) errors.organizer = 'Organizer is required.';

  if (coverImage && !isValidImageUrl(coverImage)) {
    errors.coverImage = 'Cover image must be a valid http:// or https:// URL.';
  }

  return errors;
}

export function formatEventDate(dateTimeStr) {
  const parsed = Date.parse(dateTimeStr || '');
  if (Number.isNaN(parsed)) return dateTimeStr || 'Date TBD';
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
  }).format(new Date(parsed));
}

export function formatEventTime(dateTimeStr) {
  const parsed = Date.parse(dateTimeStr || '');
  if (Number.isNaN(parsed)) return '';
  return new Intl.DateTimeFormat('en-NG', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(parsed));
}

export function formatEventDateRange(startDateTime, endDateTime) {
  const startMs = Date.parse(startDateTime || '');
  const endMs = Date.parse(endDateTime || '');
  if (Number.isNaN(startMs)) return 'Date & time to be announced';

  const startDate = new Date(startMs);
  const startDateLabel = formatEventDate(startDateTime);
  const startTimeLabel = formatEventTime(startDateTime);

  if (Number.isNaN(endMs)) {
    return `${startDateLabel} · ${startTimeLabel}`;
  }

  const endDate = new Date(endMs);
  const endDateLabel = formatEventDate(endDateTime);
  const endTimeLabel = formatEventTime(endDateTime);

  const sameDay =
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate();

  if (sameDay) {
    return `${startDateLabel} · ${startTimeLabel} – ${endTimeLabel}`;
  }
  return `${startDateLabel}, ${startTimeLabel} – ${endDateLabel}, ${endTimeLabel}`;
}
