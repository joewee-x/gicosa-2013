import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  EyeOff,
  FileText,
  FlaskConical,
  Globe,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import AdminEventForm from '../../components/admin/AdminEventForm.jsx';
import ContentConfirmModal from '../../components/admin/ContentConfirmModal.jsx';
import EventCoverImage from '../../components/common/EventCoverImage.jsx';
import {
  EventStatusBadge,
  FeaturedBadge,
} from '../../components/common/ContentBadges.jsx';
import { EVENT_STATUSES } from '../../data/events.js';
import {
  computeEventStats,
  filterEvents,
  formatEventDateRange,
  getEventCategoryOptions,
} from '../../utils/eventHelpers.js';

function AdminEventsPage() {
  useDocumentTitle('Events Management');
  const { events, createEvent, updateEvent, setEventStatus, deleteEvent } =
    useMemberProfile();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [formMode, setFormMode] = useState(null); // null | 'create' | 'edit'
  const [editingEvent, setEditingEvent] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const formAnchorRef = useRef(null);

  const stats = useMemo(() => computeEventStats(events), [events]);
  const categoryOptions = useMemo(() => getEventCategoryOptions(events), [events]);
  const filteredEvents = useMemo(
    () =>
      filterEvents(events, {
        search,
        category: categoryFilter,
        status: statusFilter,
      }),
    [events, search, categoryFilter, statusFilter],
  );

  const hasActiveFilters =
    search.trim() !== '' || categoryFilter !== 'ALL' || statusFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
  }

  function openCreateForm() {
    setEditingEvent(null);
    setFormMode('create');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function openEditForm(eventItem) {
    setEditingEvent(eventItem);
    setFormMode('edit');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function closeForm() {
    setFormMode(null);
    setEditingEvent(null);
  }

  function handleFormSubmit(formData, targetStatus) {
    if (formMode === 'edit' && editingEvent) {
      const result = updateEvent(editingEvent.id, formData);
      setFeedback({
        kind: result.ok ? 'success' : 'error',
        message: result.message,
      });
      if (result.ok) closeForm();
      return;
    }

    const result = createEvent(formData, targetStatus);
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) closeForm();
  }

  function handleConfirmAction() {
    if (!pendingAction) return;
    let result;
    if (pendingAction.type === 'delete') {
      result = deleteEvent(pendingAction.event.id);
      if (result.ok && editingEvent?.id === pendingAction.event.id) {
        closeForm();
      }
    } else {
      result = setEventStatus(pendingAction.event.id, pendingAction.nextStatus);
    }

    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPendingAction(null);
  }

  function getModalConfig() {
    if (!pendingAction) return null;
    const { type, event, nextStatus } = pendingAction;
    if (type === 'delete') {
      return {
        title: 'Delete Draft Event?',
        description: `Permanently remove draft "${event.title}" from the simulated events list? Only unpublished drafts can be deleted.`,
        confirmLabel: 'Confirm Delete',
        tone: 'danger',
      };
    }
    if (nextStatus === EVENT_STATUSES.PUBLISHED) {
      return {
        title:
          event.status === EVENT_STATUSES.COMPLETED
            ? 'Re-publish Completed Event?'
            : 'Publish Event?',
        description: `Publish "${event.title}" so it becomes immediately visible on the public Events page, homepage, and member portal Events section?`,
        confirmLabel: 'Confirm Publish',
        tone: 'primary',
      };
    }
    if (nextStatus === EVENT_STATUSES.DRAFT) {
      return {
        title: 'Unpublish Event?',
        description: `Move "${event.title}" back to Draft status? It will be hidden immediately from public and member-facing pages.`,
        confirmLabel: 'Confirm Unpublish',
        tone: 'warning',
      };
    }
    return {
      title: 'Mark Event Completed?',
      description: `Mark "${event.title}" as Completed? It will move out of upcoming lists into Past Events for public visitors and members.`,
      confirmLabel: 'Mark Completed',
      tone: 'neutral',
    };
  }

  const modalConfig = getModalConfig();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
                Shared Frontend State
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                Demo Events Data
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Events Management
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Create, edit, publish, unpublish, complete, and remove draft demonstration events. Published changes appear immediately on the public Events page (/events), the homepage Upcoming section, and the member portal.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Create Event
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Event statistics">
        {[
          {
            id: 'total',
            label: 'Total Events',
            value: stats.total,
            detail: `${stats.featured} marked featured`,
            icon: CalendarDays,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'published',
            label: 'Published Events',
            value: stats.published,
            detail: `${stats.upcoming} upcoming (public & member)`,
            icon: Globe,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'draft',
            label: 'Draft Events',
            value: stats.draft,
            detail: 'Administrator-only',
            icon: FileText,
            iconClass: 'bg-brand-pale-yellow text-brand-black',
          },
          {
            id: 'completed',
            label: 'Completed Events',
            value: stats.completed,
            detail: 'Shown in past events lists',
            icon: CheckCircle2,
            iconClass: 'bg-brand-neutral text-brand-text',
          },
        ].map(({ id, label, value, detail, icon: Icon, iconClass }) => (
          <article key={id} className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-muted">
                Live
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-brand-text">{value}</p>
            <h2 className="mt-1 text-sm font-semibold text-brand-text">{label}</h2>
            <p className="mt-1 text-xs text-brand-muted">{detail}</p>
          </article>
        ))}
      </section>

      {feedback && (
        <div
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium ${
            feedback.kind === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-brand-green/25 bg-brand-light-green text-brand-dark-green'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.kind === 'error' ? (
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="shrink-0 rounded-lg p-1 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div ref={formAnchorRef} className="scroll-mt-24">
        {formMode && (
          <AdminEventForm
            initialEvent={formMode === 'edit' ? editingEvent : null}
            onSubmit={handleFormSubmit}
            onCancel={closeForm}
          />
        )}
      </div>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="event-filters-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="event-filters-heading" className="text-base font-bold text-brand-text">
              Search &amp; Filters
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredEvents.length}</strong> of{' '}
              <strong className="text-brand-text">{stats.total}</strong> demo events
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="admin-events-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search events
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="admin-events-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Title, venue, location, organizer..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-events-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="admin-events-category"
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
            <label htmlFor="admin-events-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Status
            </label>
            <select
              id="admin-events-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All statuses</option>
              <option value={EVENT_STATUSES.DRAFT}>Draft</option>
              <option value={EVENT_STATUSES.PUBLISHED}>Published</option>
              <option value={EVENT_STATUSES.COMPLETED}>Completed</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-label="Events list">
        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-10 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-brand-text">No matching events found</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Try adjusting your search or filter selections, or create a new demonstration event.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset filters
                </button>
              )}
              <button
                type="button"
                onClick={openCreateForm}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-dark-green"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Create Event
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4 font-semibold">Event</th>
                    <th className="pb-3 pr-4 font-semibold">Schedule</th>
                    <th className="pb-3 pr-4 font-semibold">Venue &amp; Location</th>
                    <th className="pb-3 pr-4 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredEvents.map((eventItem) => (
                    <tr key={eventItem.id} className="align-top hover:bg-brand-neutral/60">
                      <td className="py-4 pr-4">
                        <div className="flex items-start gap-3">
                          <EventCoverImage
                            src={eventItem.coverImage}
                            alt={eventItem.title}
                            compact
                            wrapperClassName="h-12 w-18 shrink-0 overflow-hidden rounded-lg border border-brand-border bg-brand-light-green"
                          />
                          <div className="min-w-0 max-w-xs">
                            <p className="font-bold text-brand-text">{eventItem.title}</p>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold text-brand-muted">
                                {eventItem.category}
                              </span>
                              {eventItem.featured && <FeaturedBadge />}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-xs text-brand-muted whitespace-nowrap">
                        <p className="font-semibold text-brand-text">
                          {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
                        </p>
                        <p className="mt-1">{eventItem.organizer}</p>
                      </td>
                      <td className="py-4 pr-4 text-xs text-brand-muted">
                        <p className="font-semibold text-brand-text">{eventItem.venue}</p>
                        <p className="mt-1">{eventItem.location}</p>
                      </td>
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <EventStatusBadge status={eventItem.status} />
                      </td>
                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditForm(eventItem)}
                            className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </button>

                          {eventItem.status === EVENT_STATUSES.DRAFT && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    type: 'status',
                                    event: eventItem,
                                    nextStatus: EVENT_STATUSES.PUBLISHED,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl bg-brand-green px-2.5 py-1.5 text-xs font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
                              >
                                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                                Publish
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    type: 'delete',
                                    event: eventItem,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-800 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Delete
                              </button>
                            </>
                          )}

                          {eventItem.status === EVENT_STATUSES.PUBLISHED && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    type: 'status',
                                    event: eventItem,
                                    nextStatus: EVENT_STATUSES.COMPLETED,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-green/30 bg-brand-light-green px-2.5 py-1.5 text-xs font-bold text-brand-dark-green hover:bg-brand-green/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Complete
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    type: 'status',
                                    event: eventItem,
                                    nextStatus: EVENT_STATUSES.DRAFT,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-2.5 py-1.5 text-xs font-bold text-brand-black hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/50"
                              >
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                Unpublish
                              </button>
                            </>
                          )}

                          {eventItem.status === EVENT_STATUSES.COMPLETED && (
                            <button
                              type="button"
                              onClick={() =>
                                setPendingAction({
                                  type: 'status',
                                  event: eventItem,
                                  nextStatus: EVENT_STATUSES.PUBLISHED,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-brand-green/30 bg-white px-2.5 py-1.5 text-xs font-bold text-brand-green hover:bg-brand-light-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              Re-publish
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="space-y-4 lg:hidden">
              {filteredEvents.map((eventItem) => (
                <li
                  key={eventItem.id}
                  className="overflow-hidden rounded-2xl border border-brand-border bg-white p-4 shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <EventCoverImage
                      src={eventItem.coverImage}
                      alt={eventItem.title}
                      compact
                      wrapperClassName="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-brand-border bg-brand-light-green"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <EventStatusBadge status={eventItem.status} />
                        {eventItem.featured && <FeaturedBadge />}
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-brand-text">{eventItem.title}</h3>
                      <p className="mt-0.5 text-xs text-brand-muted">{eventItem.category}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-brand-muted">
                    {eventItem.shortDescription}
                  </p>

                  <div className="mt-3 space-y-1 text-xs text-brand-muted">
                    <p className="flex items-center gap-1.5 font-medium text-brand-text">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                      {formatEventDateRange(eventItem.startDateTime, eventItem.endDateTime)}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                      {eventItem.venue} · {eventItem.location}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(eventItem)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>

                    {eventItem.status === EVENT_STATUSES.DRAFT && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              type: 'status',
                              event: eventItem,
                              nextStatus: EVENT_STATUSES.PUBLISHED,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-green px-3 py-2 text-xs font-bold text-white"
                        >
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          Publish
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({ type: 'delete', event: eventItem })
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </>
                    )}

                    {eventItem.status === EVENT_STATUSES.PUBLISHED && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              type: 'status',
                              event: eventItem,
                              nextStatus: EVENT_STATUSES.COMPLETED,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-green/30 bg-brand-light-green px-3 py-2 text-xs font-bold text-brand-dark-green"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Complete
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              type: 'status',
                              event: eventItem,
                              nextStatus: EVENT_STATUSES.DRAFT,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-3 py-2 text-xs font-bold text-brand-black"
                        >
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Unpublish
                        </button>
                      </>
                    )}

                    {eventItem.status === EVENT_STATUSES.COMPLETED && (
                      <button
                        type="button"
                        onClick={() =>
                          setPendingAction({
                            type: 'status',
                            event: eventItem,
                            nextStatus: EVENT_STATUSES.PUBLISHED,
                          })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-green/30 bg-white px-3 py-2 text-xs font-bold text-brand-green"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Re-publish
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <ContentConfirmModal
        open={Boolean(modalConfig)}
        title={modalConfig?.title || ''}
        description={modalConfig?.description || ''}
        confirmLabel={modalConfig?.confirmLabel || 'Confirm'}
        tone={modalConfig?.tone || 'primary'}
        onCancel={() => setPendingAction(null)}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}

export default AdminEventsPage;
