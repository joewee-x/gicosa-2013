import {
  ArrowRight,
  CalendarDays,
  FlaskConical,
  MapPin,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import EventCoverImage from './EventCoverImage.jsx';
import { EventTimingBadge, FeaturedBadge } from './ContentBadges.jsx';
import { PUBLIC_EVENT_LABELS } from '../../data/events.js';
import {
  classifyMemberEventTiming,
  formatEventDateRange,
  isGicosaHangoutEvent,
} from '../../utils/eventHelpers.js';

function PublicEventCard({ eventItem, highlighted = false }) {
  const labels = PUBLIC_EVENT_LABELS;
  const timing = classifyMemberEventTiming(eventItem);
  const detailsPath = `/events/${eventItem.id}`;

  return (
    <article
      data-event-id={eventItem.id}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:shadow-card ${
        highlighted
          ? 'border-brand-yellow ring-1 ring-brand-yellow/50'
          : 'border-brand-border hover:border-brand-green/40'
      }`}
    >
      <Link
        to={detailsPath}
        aria-label={`${labels.viewDetails}: ${eventItem.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
      >
        <EventCoverImage
          src={eventItem.coverImage}
          alt={eventItem.title}
          fallbackLabel={eventItem.isDemo ? labels.demoCoverLabel : labels.officialCoverLabel}
          wrapperClassName="aspect-[16/9] w-full overflow-hidden bg-brand-light-green"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <EventTimingBadge timing={timing} />
          <span className="rounded-full bg-brand-neutral px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
            {eventItem.category}
          </span>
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

        <h3 className="mt-3 text-lg font-bold text-brand-text group-hover:text-brand-green">
          <Link
            to={detailsPath}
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
            <CalendarDays
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
              aria-hidden="true"
            />
            <dd className="font-semibold text-brand-text">
              {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
              aria-hidden="true"
            />
            <dd>
              {eventItem.venue}
              {eventItem.location ? ` · ${eventItem.location}` : ''}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <UserRound
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
              aria-hidden="true"
            />
            <dd>{eventItem.organizer}</dd>
          </div>
        </dl>

        <div className="mt-auto pt-4">
          <Link
            to={detailsPath}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-green bg-brand-light-green px-4 py-2.5 text-xs font-bold text-brand-dark-green transition hover:bg-brand-green hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            {labels.viewDetails}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PublicEventCard;
