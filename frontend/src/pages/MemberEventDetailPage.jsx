import {
  ArrowLeft,
  CalendarDays,
  FlaskConical,
  Info,
  MapPin,
  UserRound,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import EventCoverImage from '../components/common/EventCoverImage.jsx';
import {
  EventTimingBadge,
  FeaturedBadge,
} from '../components/common/ContentBadges.jsx';
import {
  classifyMemberEventTiming,
  formatEventDateRange,
  isEventVisibleToMembers,
} from '../utils/eventHelpers.js';

function MemberEventDetailPage() {
  const { eventId } = useParams();
  const { events } = useMemberProfile();

  const match = events.find((item) => item.id === eventId);
  const eventItem = match && isEventVisibleToMembers(match) ? match : null;

  useDocumentTitle(eventItem ? eventItem.title : 'Event Unavailable');

  if (!eventItem) {
    return (
      <section className="rounded-3xl border border-dashed border-brand-border bg-white p-8 text-center sm:p-12">
        <CalendarDays className="mx-auto h-10 w-10 text-brand-muted" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-brand-text">Event unavailable</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-muted">
          This event may have been unpublished, kept as an administrator draft, or does not exist.
        </p>
        <Link
          to="/dashboard/events"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Events
        </Link>
      </section>
    );
  }

  const timing = classifyMemberEventTiming(eventItem);
  const paragraphs = String(eventItem.fullDescription || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard/events"
        className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Events
      </Link>

      <article className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card">
        <EventCoverImage
          src={eventItem.coverImage}
          alt={eventItem.title}
          wrapperClassName="aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-brand-light-green"
        />

        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <EventTimingBadge timing={timing} />
            <span className="rounded-full bg-brand-neutral px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
              {eventItem.category}
            </span>
            {eventItem.featured && <FeaturedBadge />}
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Demo Event
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
            {eventItem.title}
          </h1>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-brand-muted">
            {eventItem.shortDescription}
          </p>

          <dl className="mt-6 grid gap-4 rounded-2xl border border-brand-border bg-brand-neutral/60 p-5 sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                <CalendarDays className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                Date &amp; Time
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                <MapPin className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                Venue &amp; Location
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                {eventItem.venue}
              </dd>
              <dd className="text-xs text-brand-muted">{eventItem.location}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                <UserRound className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                Organizer
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                {eventItem.organizer}
              </dd>
            </div>
          </dl>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-text sm:text-base">
            <h2 className="text-lg font-bold text-brand-text">Event Details</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-3xl text-brand-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-xs leading-relaxed text-brand-black">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Event booking and registration are not included in this frontend demonstration. Viewing this page does not register you for any event. All details shown are fictional placeholders.
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}

export default MemberEventDetailPage;
