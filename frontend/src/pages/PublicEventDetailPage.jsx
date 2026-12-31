import {
  ArrowLeft,
  CalendarDays,
  FlaskConical,
  Info,
  MapPin,
  Tag,
  UserRound,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import EventCoverImage from '../components/common/EventCoverImage.jsx';
import { EventTimingBadge, FeaturedBadge } from '../components/common/ContentBadges.jsx';
import { PUBLIC_EVENT_LABELS } from '../data/events.js';
import {
  classifyMemberEventTiming,
  formatEventDateRange,
  isGicosaHangoutEvent,
  isEventVisibleToPublic,
} from '../utils/eventHelpers.js';

function PublicEventDetailPage() {
  const labels = PUBLIC_EVENT_LABELS;
  const { eventId } = useParams();
  const { events } = useMemberProfile();

  const match = events.find((item) => item.id === eventId);
  const eventItem = match && isEventVisibleToPublic(match) ? match : null;

  useDocumentTitle(eventItem ? eventItem.title : 'Event Unavailable');

  return (
    <main className="bg-brand-neutral py-10 md:py-16">
      <div className="site-container max-w-5xl">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {labels.backToEvents}
        </Link>

        {!eventItem ? (
          <section
            data-event-unavailable="true"
            className="mt-6 rounded-3xl border border-dashed border-brand-border bg-white p-8 text-center sm:p-12"
          >
            <CalendarDays className="mx-auto h-10 w-10 text-brand-muted" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-bold text-brand-text sm:text-3xl">
              {labels.unavailableTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
              {labels.unavailableDescription}
            </p>
            <Link
              to="/events"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {labels.backToEvents}
            </Link>
          </section>
        ) : (
          <article
            data-event-id={eventItem.id}
            className="mt-6 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card"
          >
            <EventCoverImage
              src={eventItem.coverImage}
              alt={eventItem.title}
              fallbackLabel={
                eventItem.isDemo ? labels.demoCoverLabel : labels.officialCoverLabel
              }
              wrapperClassName="aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-brand-light-green"
            />

            <div className="p-5 sm:p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <EventTimingBadge timing={classifyMemberEventTiming(eventItem)} />
                {isGicosaHangoutEvent(eventItem) && (
                  <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                    {labels.hangoutBadge}
                  </span>
                )}
                {eventItem.featured && <FeaturedBadge />}
                {eventItem.isDemo && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                    <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    {labels.demoBadge}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight text-brand-text sm:text-4xl">
                {eventItem.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-muted sm:text-lg">
                {eventItem.shortDescription}
              </p>

              <dl className="mt-7 grid gap-4 rounded-2xl border border-brand-border bg-brand-neutral p-5 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    <CalendarDays className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                    {labels.dateTimeLabel}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                    {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    <MapPin className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                    {labels.venueLabel}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                    {eventItem.venue}
                  </dd>
                  <dd className="text-xs text-brand-muted">{eventItem.location}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    <Tag className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                    {labels.categoryLabel}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                    {eventItem.category}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    <UserRound className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                    {labels.organizerLabel}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                    {eventItem.organizer}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 space-y-4">
                <h2 className="text-lg font-bold text-brand-text sm:text-xl">
                  {labels.fullDetailsHeading}
                </h2>
                {String(eventItem.fullDescription || '')
                  .split(/\n\s*\n/)
                  .map((paragraph) => paragraph.trim())
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p
                      key={index}
                      className="max-w-3xl text-sm leading-relaxed text-brand-muted sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>

              <div className="mt-8 space-y-3">
                {eventItem.isDemo && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-xs leading-relaxed text-brand-black sm:text-sm">
                    <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{labels.demoDetailNotice}</span>
                  </div>
                )}
                <div className="flex items-start gap-2.5 rounded-2xl border border-brand-border bg-brand-neutral p-4 text-xs leading-relaxed text-brand-muted sm:text-sm">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{labels.noBookingNotice}</span>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}

export default PublicEventDetailPage;
