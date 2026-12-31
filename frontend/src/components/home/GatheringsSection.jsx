import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/home.js';
import { PUBLIC_EVENT_LABELS } from '../../data/events.js';
import { useMemberProfile } from '../member/MemberProfileContext.jsx';
import EventCoverImage from '../common/EventCoverImage.jsx';
import EmptyState from '../common/EmptyState.jsx';
import PublicEventCard from '../common/PublicEventCard.jsx';
import {
  formatEventDateRange,
  getPublicUpcomingEvents,
  selectPublicFeaturedEvent,
} from '../../utils/eventHelpers.js';

function GatheringsSection() {
  const copy = HOME_CONTENT.gatherings;
  const labels = PUBLIC_EVENT_LABELS;
  const { events } = useMemberProfile();
  const upcomingEvents = getPublicUpcomingEvents(events);
  const featuredSelection = selectPublicFeaturedEvent(events);
  const featuredEvent = featuredSelection?.event || null;
  const previewEvents = upcomingEvents.slice(0, 3);

  return (
    <section
      data-section="home-events"
      className="section-space-spacious bg-brand-neutral"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow-label">{copy.eyebrow}</p>
            <h2 className="mt-5 type-section-title text-brand-text">{copy.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted md:text-lg">
              {copy.description}
            </p>
          </div>
          <Link
            to="/events"
            data-testid="home-view-all-events"
            className="btn btn-pill shrink-0 bg-brand-green px-5 py-3 text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            {labels.viewAllEvents}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              icon={CalendarDays}
              title={copy.emptyTitle}
              description={copy.emptyDescription}
            />
          </div>
        ) : (
          <>
            {featuredEvent && (
              <article
                data-home-featured-event
                data-event-id={featuredEvent.id}
                className="mt-10 overflow-hidden rounded-2xl border-2 border-brand-yellow bg-white shadow-card"
              >
                <div className="grid md:grid-cols-[260px_1fr]">
                  <EventCoverImage
                    src={featuredEvent.coverImage}
                    alt={featuredEvent.title}
                    fallbackLabel={
                      featuredEvent.isDemo ? labels.demoCoverLabel : labels.officialCoverLabel
                    }
                    wrapperClassName="aspect-[16/9] w-full overflow-hidden bg-brand-light-green md:h-full md:aspect-auto"
                  />
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-black">
                        {featuredSelection.kind === 'HANGOUT'
                          ? labels.hangoutBadge
                          : labels.featuredBadgeLabel}
                      </span>
                      {featuredEvent.isDemo && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                          {labels.demoBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-brand-text sm:text-2xl">
                      <Link
                        to={`/events/${featuredEvent.id}`}
                        className="hover:text-brand-green focus-visible:outline-none focus-visible:underline"
                      >
                        {featuredEvent.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                        {formatEventDateRange(
                          featuredEvent.startDateTime,
                          featuredEvent.endDateTime,
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                        {featuredEvent.venue} · {featuredEvent.location}
                      </span>
                    </p>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brand-muted">
                      {featuredEvent.shortDescription}
                    </p>
                    <Link
                      to={`/events/${featuredEvent.id}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:text-brand-dark-green"
                    >
                      {labels.viewFullDetails}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {previewEvents.map((eventItem) => (
                <PublicEventCard
                  key={eventItem.id}
                  eventItem={eventItem}
                  highlighted={Boolean(
                    featuredEvent && eventItem.id === featuredEvent.id,
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default GatheringsSection;
