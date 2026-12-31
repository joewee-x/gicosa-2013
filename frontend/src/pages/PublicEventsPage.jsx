import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  History,
  Info,
  MapPin,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import EventCoverImage from '../components/common/EventCoverImage.jsx';
import PublicEventCard from '../components/common/PublicEventCard.jsx';
import { EventTimingBadge, FeaturedBadge } from '../components/common/ContentBadges.jsx';
import { PUBLIC_EVENT_LABELS } from '../data/events.js';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import {
  classifyMemberEventTiming,
  formatEventDateRange,
  getPublicPastEvents,
  getPublicUpcomingEvents,
  selectPublicFeaturedEvent,
} from '../utils/eventHelpers.js';

function PublicEventsPage() {
  const copy = INNER_PAGE_COPY.events;
  const labels = PUBLIC_EVENT_LABELS;
  const { events } = useMemberProfile();

  useDocumentTitle(copy.documentTitle);

  const upcomingEvents = getPublicUpcomingEvents(events);
  const pastEvents = getPublicPastEvents(events);
  const featuredSelection = selectPublicFeaturedEvent(events);
  const featuredEvent = featuredSelection?.event || null;

  return (
    <main className="bg-brand-neutral">
      <InnerPageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <section
        id="upcoming-events"
        data-section="upcoming-events"
        aria-labelledby="public-upcoming-heading"
        className="section-space bg-brand-neutral"
      >
        <div className="site-container">
          <div
            role="note"
            className="mb-12 flex items-start gap-3 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-xs leading-relaxed text-brand-black sm:p-5 sm:text-sm"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">{copy.dataNoticeTitle}</p>
              <p className="mt-1 text-brand-black/85">{copy.dataNoticeDescription}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow-label text-brand-green">{copy.upcomingEyebrow}</p>
              <h2 id="public-upcoming-heading" className="mt-3 type-section-title text-brand-text">
                {copy.upcomingTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-muted md:text-lg">
                {copy.upcomingDescription}
              </p>
            </div>
            <span
              data-testid="upcoming-count"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-green/20 bg-brand-light-green px-4 py-1.5 text-xs font-bold text-brand-dark-green"
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {upcomingEvents.length}
            </span>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                icon={CalendarDays}
                title={copy.emptyUpcomingTitle}
                description={copy.emptyUpcomingDescription}
              />
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((eventItem) => (
                <PublicEventCard
                  key={eventItem.id}
                  eventItem={eventItem}
                  highlighted={Boolean(featuredEvent && eventItem.id === featuredEvent.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="past-events"
        data-section="past-events"
        aria-labelledby="public-past-heading"
        className="section-space border-y border-brand-border bg-brand-white"
      >
        <div className="site-container">
          <SectionHeading
            eyebrow={copy.pastEyebrow}
            title={copy.pastTitle}
            description={copy.pastDescription}
          />

          {pastEvents.length === 0 ? (
            <div className="mt-10">
              <EmptyState
                icon={History}
                title={copy.emptyPastTitle}
                description={copy.emptyPastDescription}
              />
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map((eventItem) => (
                <PublicEventCard key={eventItem.id} eventItem={eventItem} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="featured-event"
        data-section="featured-event"
        aria-labelledby="public-featured-heading"
        className="section-space bg-brand-neutral"
      >
        <div className="site-container">
          <SectionHeading
            eyebrow={copy.featuredEyebrow}
            title={
              featuredEvent ? featuredEvent.title : labels.hangoutPendingTitle
            }
            description={copy.featuredDescription}
          />

          {featuredEvent ? (
            <article
              data-event-spotlight="published"
              data-event-id={featuredEvent.id}
              className="mt-10 overflow-hidden rounded-3xl border-2 border-brand-yellow bg-white shadow-card"
            >
              <EventCoverImage
                src={featuredEvent.coverImage}
                alt={featuredEvent.title}
                fallbackLabel={
                  featuredEvent.isDemo ? labels.demoCoverLabel : labels.officialCoverLabel
                }
                wrapperClassName="aspect-[16/9] max-h-[440px] w-full overflow-hidden bg-brand-light-green"
              />
              <div className="p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  {featuredSelection.kind === 'HANGOUT' && (
                    <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-black">
                      {labels.hangoutBadge}
                    </span>
                  )}
                  {featuredSelection.kind === 'FEATURED' && (
                    <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-black">
                      {labels.featuredBadgeLabel}
                    </span>
                  )}
                  <EventTimingBadge timing={classifyMemberEventTiming(featuredEvent)} />
                  {featuredEvent.featured && <FeaturedBadge />}
                  {featuredEvent.isDemo && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                      <FlaskConical className="h-3 w-3" aria-hidden="true" />
                      {labels.demoBadge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-brand-text sm:text-3xl">
                  {featuredEvent.title}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-muted">
                  {featuredEvent.shortDescription}
                </p>

                <dl className="mt-6 grid gap-4 rounded-2xl border border-brand-border bg-brand-neutral p-5 sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      <CalendarDays className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                      {labels.dateTimeLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                      {formatEventDateRange(featuredEvent.startDateTime, featuredEvent.endDateTime)}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      <MapPin className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                      {labels.venueLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                      {featuredEvent.venue}
                    </dd>
                    <dd className="text-xs text-brand-muted">{featuredEvent.location}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      <UserRound className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                      {labels.organizerLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-brand-text">
                      {featuredEvent.organizer}
                    </dd>
                    <dd className="text-xs text-brand-muted">{featuredEvent.category}</dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <Link
                    to={`/events/${featuredEvent.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
                  >
                    {labels.viewFullDetails}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ) : (
            <div
              data-hangout-spotlight="pending"
              className="mt-10 overflow-hidden rounded-3xl bg-brand-dark-green p-6 text-white shadow-card sm:p-8 md:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-brand-black">
                    <CalendarClock className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                    {labels.hangoutPendingTitle}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-white/80">
                    {labels.hangoutPendingDescription}
                  </p>
                  <div className="mt-6">
                    <a
                      href="#upcoming-events"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-black transition hover:bg-brand-pale-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40"
                    >
                      {labels.browseUpcomingCta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6">
                  <h4 className="text-sm font-bold text-brand-yellow">
                    {labels.hangoutMissingHeading}
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm text-white/90">
                    {labels.hangoutMissingItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/70">
                    {labels.hangoutPendingFootnote}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default PublicEventsPage;
