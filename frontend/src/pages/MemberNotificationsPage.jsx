import { useMemo, useState } from 'react';
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  FlaskConical,
  Settings2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { AnnouncementPriorityBadge } from '../components/common/ContentBadges.jsx';
import { NOTIFICATION_FILTER_CATEGORIES } from '../data/notifications.js';
import {
  countUnreadNotifications,
  filterMemberNotifications,
  formatCommDate,
  getViewerSectors,
} from '../utils/communicationHelpers.js';

function MemberNotificationsPage() {
  useDocumentTitle('Notifications');
  const {
    profile,
    adminMembers,
    memberNotifications,
    currentRole,
    markNotificationRead,
    markAllNotificationsRead,
  } = useMemberProfile();

  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [readFilter, setReadFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(null);
  const viewerSectors = useMemo(
    () => getViewerSectors(profile, adminMembers),
    [profile, adminMembers],
  );

  const unreadCount = useMemo(
    () => countUnreadNotifications(memberNotifications, currentRole, profile, viewerSectors),
    [memberNotifications, currentRole, profile, viewerSectors],
  );

  const visibleList = useMemo(
    () =>
      filterMemberNotifications(memberNotifications, {
        category: categoryFilter,
        readStatus: readFilter,
        currentRole,
        viewerProfile: profile,
        viewerSectors,
      }),
    [memberNotifications, categoryFilter, readFilter, currentRole, profile, viewerSectors],
  );

  const hasActiveFilters = categoryFilter !== 'ALL' || readFilter !== 'ALL';

  const selectedNotification = visibleList.find((item) => item.id === selectedId) || null;

  function handleOpenNotification(item) {
    setSelectedId(item.id === selectedId ? null : item.id);
    if (!item.read) markNotificationRead(item.id);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Simulated Member Notifications
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Notification Centre
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Review updates intended for your account ({unreadCount} unread). Administrative drafts and private admin-only messages are excluded for ordinary members.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
              >
                <CheckCheck className="h-4 w-4" aria-hidden="true" />
                Mark all as read
              </button>
            )}
            <Link
              to="/dashboard/settings/notifications"
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              Preferences
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="notif-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="notif-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All categories</option>
              {NOTIFICATION_FILTER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="notif-read-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Read status
            </label>
            <select
              id="notif-read-status"
              value={readFilter}
              onChange={(e) => setReadFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All notifications</option>
              <option value="UNREAD">Unread only</option>
              <option value="READ">Read only</option>
            </select>
          </div>

          <div className="flex items-end">
            <p className="text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{visibleList.length}</strong> notifications
            </p>
          </div>
        </div>

        {visibleList.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-10 text-center">
            <Bell className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-brand-text">No notifications found</h2>
            <p className="mt-1 text-sm text-brand-muted">
              No demonstration notifications match your selected filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('ALL');
                  setReadFilter('ALL');
                }}
                className="mt-4 rounded-xl border border-brand-green bg-white px-4 py-2 text-xs font-bold text-brand-green hover:bg-brand-light-green"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            {visibleList.map((item) => {
              const isExpanded = selectedNotification?.id === item.id;
              return (
                <li key={item.id}>
                  <article
                    className={`rounded-2xl border p-4 transition sm:p-5 ${
                      item.read
                        ? 'border-brand-border bg-white'
                        : 'border-brand-green/35 bg-brand-light-green/35'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {!item.read && (
                            <span className="inline-flex rounded-full bg-brand-green px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                              Unread
                            </span>
                          )}
                          <AnnouncementPriorityBadge priority={item.priority} />
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted ring-1 ring-brand-border">
                            {item.category}
                          </span>
                          <span className="text-[11px] text-brand-muted">
                            {formatCommDate(item.createdAt)} · {item.sourceLabel}
                          </span>
                        </div>
                        <h2 className="mt-2.5 text-base font-bold text-brand-text">
                          {item.title}
                        </h2>
                        <p className={`mt-1 text-sm leading-relaxed text-brand-muted ${isExpanded ? '' : 'line-clamp-2'}`}>
                          {item.message}
                        </p>
                        {isExpanded && (
                          <dl
                            id={`notif-details-${item.id}`}
                            className="mt-3 grid gap-2 rounded-xl border border-brand-green/20 bg-white/80 p-3 text-xs sm:grid-cols-3"
                          >
                            <div>
                              <dt className="font-bold text-brand-muted">Source</dt>
                              <dd className="mt-0.5 font-semibold text-brand-text">{item.sourceLabel}</dd>
                            </div>
                            <div>
                              <dt className="font-bold text-brand-muted">Target audience</dt>
                              <dd className="mt-0.5 font-semibold text-brand-text">
                                {item.audience === 'ADMINISTRATORS'
                                  ? 'Administrators'
                                  : item.audience === 'BY_SECTOR'
                                    ? `Sector: ${item.audienceGroup || 'Specified'}`
                                    : item.audience === 'ACTIVE_MEMBERS'
                                      ? 'Active members'
                                      : 'All members'}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-bold text-brand-muted">Status</dt>
                              <dd className="mt-0.5 font-semibold text-brand-text">
                                {item.read ? 'Read' : 'Unread'} (demo)
                              </dd>
                            </div>
                          </dl>
                        )}
                      </div>

                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenNotification(item)}
                          aria-expanded={isExpanded}
                          aria-controls={`notif-details-${item.id}`}
                          className="rounded-xl border border-brand-green bg-white px-3.5 py-2 text-xs font-bold text-brand-green hover:bg-brand-light-green"
                        >
                          {isExpanded ? 'Hide details' : 'View details'}
                        </button>
                        {!item.read && (
                          <button
                            type="button"
                            onClick={() => markNotificationRead(item.id)}
                            className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-semibold text-brand-text hover:border-brand-green hover:text-brand-green"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Mark read
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

export default MemberNotificationsPage;
