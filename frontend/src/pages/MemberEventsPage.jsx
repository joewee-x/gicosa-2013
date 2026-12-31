import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  FlaskConical,
  MapPin,
  RotateCcw,
  Search,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import EventCoverImage from '../components/common/EventCoverImage.jsx';
import {
  EventTimingBadge,
  FeaturedBadge,
} from '../components/common/ContentBadges.jsx';
import {
  classifyMemberEventTiming,
  filterEvents,
  formatEventDateRange,
  getEventCategoryOptions,
  isEventVisibleToMembers,
} from '../utils/eventHelpers.js';

function EventCard({ eventItem, highlighted = false }) {
  const timing = classifyMemberEventTiming(eventItem);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:shadow-card ${
        highlighted ? 'border-brand-yellow ring-1 ring-brand-yellow/50' : 'border-brand-border hover:border-brand-green/40'
      }`}
    >
      <EventCoverImage
        src={eventItem.coverImage}
        alt={eventItem.title}
        wrapperClassName="relative aspect-[16/9] w-full overflow-hidden bg-brand-light-green"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <EventTimingBadge timing={timing} />
          <span className="rounded-full bg-brand-neutral px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
            {eventItem.category}
          </span>
          {eventItem.featured && <FeaturedBadge />}
        </div>

        <h3 className="mt-3 text-lg font-bold text-brand-text group-hover:text-brand-green">
          <Link
            to={`/dashboard/events/${eventItem.id}`}
            className="focus-visible:outline-none focus-visible:underline"
          >
            {eventItem.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-muted">
          {eventItem.shortDescription}
        </p>

        <dl className="mt-4 space-y-1.5 border-t border-brand-border pt-3.5 text-xs text-brand-muted">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
            <dd className="font-semibold text-brand-text">
              {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
            <dd>
              {eventItem.venue} · {eventItem.location}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
            <dd>{eventItem.organizer}</dd>
          </div>
        </dl>

        <div className="mt-auto pt-4">
          <Link
            to={`/dashboard/events/${eventItem.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-green bg-brand-light-green px-4 py-2.5 text-xs font-bold text-brand-dark-green transition hover:bg-brand-green hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            View event details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function MemberEventsPage() {
  useDocumentTitle('Events');
  const { events } = useMemberProfile();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [timingFilter, setTimingFilter] = useState('ALL');

  const visibleEvents = useMemo(
    () => events.filter((item) => isEventVisibleToMembers(item)),
    [events],
  );
  const categoryOptions = useMemo(
    () => getEventCategoryOptions(visibleEvents),
    [visibleEvents],
  );
  const featuredEvents = useMemo(
    () =>
      visibleEvents
        .filter((item) => item.featured)
        .sort(
          (a, b) =>
            (Date.parse(b.startDateTime || '') || 0) -
            (Date.parse(a.startDateTime || '') || 0),
        ),
    [visibleEvents],
  );

  const upcomingCount = useMemo(
    () =>
      visibleEvents.filter((item) => classifyMemberEventTiming(item) === 'UPCOMING')
        .length,
    [visibleEvents],
  );
  const pastCount = visibleEvents.length - upcomingCount;

  const filteredEvents = useMemo(
    () =>
      filterEvents(visibleEvents, {
        search,
        category: categoryFilter,
        timing: timingFilter,
        memberOnly: true,
      }),
    [visibleEvents, search, categoryFilter, timingFilter],
  );

  const upcomingResults = useMemo(
    () =>
      filteredEvents
        .filter((item) => classifyMemberEventTiming(item) === 'UPCOMING')
        .sort(
          (a, b) =>
            (Date.parse(a.startDateTime || '') || 0) -
            (Date.parse(b.startDateTime || '') || 0),
        ),
    [filteredEvents],
  );
  const pastResults = useMemo(
    () =>
      filteredEvents.filter(
        (item) => classifyMemberEventTiming(item) === 'PAST',
      ),
    [filteredEvents],
  );

  const hasActiveFilters =
    search.trim() !== '' || categoryFilter !== 'ALL' || timingFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setCategoryFilter('ALL');
    setTimingFilter('ALL');
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Demonstration Events (No Booking Active)
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Events &amp; Gatherings
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Browse published upcoming and past demonstration events. Draft events remain hidden until published by an administrator.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-xl border border-brand-green/20 bg-brand-light-green px-3.5 py-2 text-xs font-bold text-brand-dark-green">
              {upcomingCount} Upcoming
            </span>
            <span className="rounded-xl border border-brand-border bg-brand-neutral px-3.5 py-2 text-xs font-bold text-brand-muted">
              {pastCount} Past / Completed
            </span>
          </div>
        </div>
      </section>

      {featuredEvents.length > 0 && !hasActiveFilters && (
        <section aria-labelledby="featured-events-heading" className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="featured-events-heading" className="text-lg font-bold text-brand-text">
              Featured Events
            </h2>
            <span className="text-xs font-medium text-brand-muted">
              Highlighted by administrators
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredEvents.map((eventItem) => (
              <EventCard key={eventItem.id} eventItem={eventItem} highlighted />
            ))}
          </div>
        </section>
      )}

      <section
        className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
        aria-labelledby="member-events-filter-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="member-events-filter-heading" className="text-base font-bold text-brand-text">
              Browse Events
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredEvents.length}</strong> of{' '}
              <strong className="text-brand-text">{visibleEvents.length}</strong> published events
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="member-events-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search events
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="member-events-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, venue, location, organizer..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="member-events-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="member-events-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All categories</option>
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="member-events-timing" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Schedule
            </label>
            <select
              id="member-events-timing"
              value={timingFilter}
              onChange={(e) => setTimingFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All published</option>
              <option value="UPCOMING">Upcoming</option>
              <option value="PAST">Past / Completed</option>
            </select>
          </div>
        </div>
      </section>

      {filteredEvents.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-brand-border bg-white p-10 text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
          <h2 className="mt-3 text-base font-bold text-brand-text">No matching events</h2>
          <p className="mt-1 text-sm text-brand-muted">
            No published demonstration events match your current search or filters.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-dark-green"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show all published events
            </button>
          )}
        </section>
      ) : (
        <div className="space-y-8">
          {(timingFilter === 'ALL' || timingFilter === 'UPCOMING') &&
            upcomingResults.length > 0 && (
              <section aria-labelledby="upcoming-events-heading" className="space-y-3">
                <h2 id="upcoming-events-heading" className="text-lg font-bold text-brand-text">
                  Upcoming Events ({upcomingResults.length})
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {upcomingResults.map((eventItem) => (
                    <EventCard key={eventItem.id} eventItem={eventItem} />
                  ))}
                </div>
              </section>
            )}

          {(timingFilter === 'ALL' || timingFilter === 'PAST') &&
            pastResults.length > 0 && (
              <section aria-labelledby="past-events-heading" className="space-y-3">
                <h2 id="past-events-heading" className="text-lg font-bold text-brand-text">
                  Past / Completed Events ({pastResults.length})
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {pastResults.map((eventItem) => (
                    <EventCard key={eventItem.id} eventItem={eventItem} />
                  ))}
                </div>
              </section>
            )}
        </div>
      )}
    </div>
  );
}

export default MemberEventsPage;
