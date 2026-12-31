import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FlaskConical,
  Megaphone,
  RotateCcw,
  Search,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { AnnouncementPriorityBadge } from '../components/common/ContentBadges.jsx';
import {
  ANNOUNCEMENT_PRIORITIES,
  ANNOUNCEMENT_PRIORITY_OPTIONS,
} from '../data/announcements.js';
import {
  filterAnnouncements,
  formatAnnouncementDate,
  getAnnouncementCategoryOptions,
  isAnnouncementVisibleToMembers,
} from '../utils/announcementHelpers.js';

function cardAccentClasses(priority) {
  if (priority === ANNOUNCEMENT_PRIORITIES.URGENT) {
    return 'border-l-4 border-l-red-600 border-red-200 bg-red-50/35';
  }
  if (priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT) {
    return 'border-l-4 border-l-brand-yellow border-brand-yellow/80 bg-brand-pale-yellow/40';
  }
  return 'border-brand-border bg-white';
}

function MemberAnnouncementsPage() {
  useDocumentTitle('Announcements');
  const { announcements } = useMemberProfile();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const visibleAnnouncements = useMemo(
    () => announcements.filter((item) => isAnnouncementVisibleToMembers(item)),
    [announcements],
  );
  const categoryOptions = useMemo(
    () => getAnnouncementCategoryOptions(visibleAnnouncements),
    [visibleAnnouncements],
  );
  const filteredAnnouncements = useMemo(
    () =>
      filterAnnouncements(visibleAnnouncements, {
        search,
        category: categoryFilter,
        priority: priorityFilter,
        memberOnly: true,
      }),
    [visibleAnnouncements, search, categoryFilter, priorityFilter],
  );

  const urgentCount = visibleAnnouncements.filter(
    (item) => item.priority === ANNOUNCEMENT_PRIORITIES.URGENT,
  ).length;
  const importantCount = visibleAnnouncements.filter(
    (item) => item.priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT,
  ).length;

  const hasActiveFilters =
    search.trim() !== '' || categoryFilter !== 'ALL' || priorityFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setCategoryFilter('ALL');
    setPriorityFilter('ALL');
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Demonstration Notices Only
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Announcements
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Read published association demonstration notices. Draft and archived announcements remain strictly administrator-only.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {urgentCount > 0 && (
              <span className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-800">
                {urgentCount} Urgent
              </span>
            )}
            {importantCount > 0 && (
              <span className="rounded-xl border border-brand-yellow bg-brand-pale-yellow px-3 py-2 text-xs font-bold text-brand-black">
                {importantCount} Important
              </span>
            )}
            <span className="rounded-xl border border-brand-green/20 bg-brand-light-green px-3 py-2 text-xs font-bold text-brand-dark-green">
              {visibleAnnouncements.length} Published
            </span>
          </div>
        </div>
      </section>

      <section
        className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
        aria-labelledby="member-ann-filters-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="member-ann-filters-heading" className="text-base font-bold text-brand-text">
              Filter Notices
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredAnnouncements.length}</strong> of{' '}
              <strong className="text-brand-text">{visibleAnnouncements.length}</strong> published announcements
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
            <label htmlFor="member-ann-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search announcements
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="member-ann-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, summary, or content..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="member-ann-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="member-ann-category"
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
            <label htmlFor="member-ann-priority" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Priority
            </label>
            <select
              id="member-ann-priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All priorities</option>
              {ANNOUNCEMENT_PRIORITY_OPTIONS.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {filteredAnnouncements.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-brand-border bg-white p-10 text-center">
          <Megaphone className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
          <h2 className="mt-3 text-base font-bold text-brand-text">No matching announcements</h2>
          <p className="mt-1 text-sm text-brand-muted">
            No published demonstration notices match your search or filter choices.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-dark-green"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show all published announcements
            </button>
          )}
        </section>
      ) : (
        <ul className="space-y-4">
          {filteredAnnouncements.map((item) => (
            <li key={item.id}>
              <article
                className={`rounded-2xl border p-5 transition hover:shadow-card sm:p-6 ${cardAccentClasses(
                  item.priority,
                )}`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <AnnouncementPriorityBadge priority={item.priority} />
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted ring-1 ring-brand-border">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatAnnouncementDate(item.publishedAt)}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold text-brand-text">
                      <Link
                        to={`/dashboard/announcements/${item.id}`}
                        className="hover:text-brand-green focus-visible:outline-none focus-visible:underline"
                      >
                        {item.title}
                      </Link>
                    </h2>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-muted">
                      {item.summary}
                    </p>
                  </div>

                  <Link
                    to={`/dashboard/announcements/${item.id}`}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-green bg-white px-4 py-2.5 text-xs font-bold text-brand-green transition hover:bg-brand-green hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                  >
                    Read announcement
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MemberAnnouncementsPage;
