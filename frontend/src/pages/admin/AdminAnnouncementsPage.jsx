import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArchiveRestore,
  CheckCircle2,
  EyeOff,
  FileText,
  FlaskConical,
  Globe,
  Megaphone,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import AdminAnnouncementForm from '../../components/admin/AdminAnnouncementForm.jsx';
import ContentConfirmModal from '../../components/admin/ContentConfirmModal.jsx';
import {
  AnnouncementPriorityBadge,
  AnnouncementStatusBadge,
} from '../../components/common/ContentBadges.jsx';
import {
  ANNOUNCEMENT_PRIORITY_OPTIONS,
  ANNOUNCEMENT_STATUSES,
} from '../../data/announcements.js';
import {
  computeAnnouncementStats,
  filterAnnouncements,
  formatAnnouncementDate,
  getAnnouncementCategoryOptions,
} from '../../utils/announcementHelpers.js';

function AdminAnnouncementsPage() {
  useDocumentTitle('Announcements Management');
  const {
    announcements,
    createAnnouncement,
    updateAnnouncement,
    setAnnouncementStatus,
  } = useMemberProfile();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [formMode, setFormMode] = useState(null); // null | 'create' | 'edit'
  const [editingItem, setEditingItem] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const formAnchorRef = useRef(null);

  const stats = useMemo(
    () => computeAnnouncementStats(announcements),
    [announcements],
  );
  const categoryOptions = useMemo(
    () => getAnnouncementCategoryOptions(announcements),
    [announcements],
  );
  const filteredAnnouncements = useMemo(
    () =>
      filterAnnouncements(announcements, {
        search,
        category: categoryFilter,
        priority: priorityFilter,
        status: statusFilter,
      }),
    [announcements, search, categoryFilter, priorityFilter, statusFilter],
  );

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'ALL' ||
    priorityFilter !== 'ALL' ||
    statusFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setCategoryFilter('ALL');
    setPriorityFilter('ALL');
    setStatusFilter('ALL');
  }

  function openCreateForm() {
    setEditingItem(null);
    setFormMode('create');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function openEditForm(item) {
    setEditingItem(item);
    setFormMode('edit');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function closeForm() {
    setFormMode(null);
    setEditingItem(null);
  }

  function handleFormSubmit(formData, targetStatus) {
    if (formMode === 'edit' && editingItem) {
      const result = updateAnnouncement(editingItem.id, formData);
      setFeedback({
        kind: result.ok ? 'success' : 'error',
        message: result.message,
      });
      if (result.ok) closeForm();
      return;
    }

    const result = createAnnouncement(formData, targetStatus);
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) closeForm();
  }

  function handleConfirmAction() {
    if (!pendingAction) return;
    const result = setAnnouncementStatus(
      pendingAction.announcement.id,
      pendingAction.nextStatus,
    );
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPendingAction(null);
  }

  function getModalConfig() {
    if (!pendingAction) return null;
    const { announcement, nextStatus } = pendingAction;
    if (nextStatus === ANNOUNCEMENT_STATUSES.PUBLISHED) {
      return {
        title:
          announcement.status === ANNOUNCEMENT_STATUSES.ARCHIVED
            ? 'Restore & Publish Announcement?'
            : 'Publish Announcement?',
        description: `Publish "${announcement.title}" so it becomes immediately visible in the member Announcements portal?`,
        confirmLabel: 'Confirm Publish',
        tone: 'primary',
      };
    }
    if (nextStatus === ANNOUNCEMENT_STATUSES.ARCHIVED) {
      return {
        title: 'Archive Announcement?',
        description: `Archive "${announcement.title}"? It will be removed from member-facing pages immediately and kept here for reference or restoration.`,
        confirmLabel: 'Confirm Archive',
        tone: 'warning',
      };
    }
    if (announcement.status === ANNOUNCEMENT_STATUSES.ARCHIVED) {
      return {
        title: 'Restore Announcement to Draft?',
        description: `Restore "${announcement.title}" back to Draft status? It will remain hidden from members until published.`,
        confirmLabel: 'Restore to Draft',
        tone: 'neutral',
      };
    }
    return {
      title: 'Unpublish Announcement?',
      description: `Move "${announcement.title}" back to Draft status? It will be hidden immediately from all member-facing pages.`,
      confirmLabel: 'Confirm Unpublish',
      tone: 'warning',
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
                Demo Notices Only
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Announcements Management
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Draft, edit, publish, unpublish, archive, and restore demonstration announcements. Only published notices appear in the member portal.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Create Announcement
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Announcement statistics">
        {[
          {
            id: 'total',
            label: 'Total Announcements',
            value: stats.total,
            detail: `${stats.urgentPublished} urgent, ${stats.importantPublished} important live`,
            icon: Megaphone,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'published',
            label: 'Published',
            value: stats.published,
            detail: 'Visible to members',
            icon: Globe,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'draft',
            label: 'Drafts',
            value: stats.draft,
            detail: 'Administrator-only',
            icon: FileText,
            iconClass: 'bg-brand-pale-yellow text-brand-black',
          },
          {
            id: 'archived',
            label: 'Archived',
            value: stats.archived,
            detail: 'Hidden & restorable',
            icon: Archive,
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
          <AdminAnnouncementForm
            initialAnnouncement={formMode === 'edit' ? editingItem : null}
            onSubmit={handleFormSubmit}
            onCancel={closeForm}
          />
        )}
      </div>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="announcement-filters-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="announcement-filters-heading" className="text-base font-bold text-brand-text">
              Search &amp; Filters
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredAnnouncements.length}</strong> of{' '}
              <strong className="text-brand-text">{stats.total}</strong> demo announcements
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

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <label htmlFor="admin-ann-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search announcements
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="admin-ann-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Title, summary, content..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-ann-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="admin-ann-category"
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
            <label htmlFor="admin-ann-priority" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Priority
            </label>
            <select
              id="admin-ann-priority"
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

          <div>
            <label htmlFor="admin-ann-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Status
            </label>
            <select
              id="admin-ann-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All statuses</option>
              <option value={ANNOUNCEMENT_STATUSES.DRAFT}>Draft</option>
              <option value={ANNOUNCEMENT_STATUSES.PUBLISHED}>Published</option>
              <option value={ANNOUNCEMENT_STATUSES.ARCHIVED}>Archived</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-label="Announcements list">
        {filteredAnnouncements.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-10 text-center">
            <Megaphone className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-brand-text">No matching announcements found</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Try clearing your filters or create a new demonstration announcement.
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
                Create Announcement
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4 font-semibold">Announcement</th>
                    <th className="pb-3 pr-4 font-semibold">Category &amp; Priority</th>
                    <th className="pb-3 pr-4 font-semibold">Publication Date</th>
                    <th className="pb-3 pr-4 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredAnnouncements.map((item) => (
                    <tr key={item.id} className="align-top hover:bg-brand-neutral/60">
                      <td className="py-4 pr-4">
                        <div className="max-w-md">
                          <p className="font-bold text-brand-text">{item.title}</p>
                          <p className="mt-1 line-clamp-2 text-xs text-brand-muted">
                            {item.summary}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1.5">
                          <AnnouncementPriorityBadge priority={item.priority} />
                          <span className="text-xs text-brand-muted">{item.category}</span>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-xs font-medium text-brand-muted whitespace-nowrap">
                        {formatAnnouncementDate(item.publishedAt)}
                      </td>
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <AnnouncementStatusBadge status={item.status} />
                      </td>
                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditForm(item)}
                            className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </button>

                          {item.status === ANNOUNCEMENT_STATUSES.DRAFT && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.PUBLISHED,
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
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.ARCHIVED,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-brand-neutral px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-text/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                              >
                                <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                                Archive
                              </button>
                            </>
                          )}

                          {item.status === ANNOUNCEMENT_STATUSES.PUBLISHED && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.DRAFT,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-2.5 py-1.5 text-xs font-bold text-brand-black hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/50"
                              >
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                Unpublish
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.ARCHIVED,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-brand-neutral px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-text/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                              >
                                <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                                Archive
                              </button>
                            </>
                          )}

                          {item.status === ANNOUNCEMENT_STATUSES.ARCHIVED && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.DRAFT,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl border border-brand-green/30 bg-brand-light-green px-2.5 py-1.5 text-xs font-bold text-brand-dark-green hover:bg-brand-green/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                              >
                                <ArchiveRestore className="h-3.5 w-3.5" aria-hidden="true" />
                                Restore Draft
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    announcement: item,
                                    nextStatus: ANNOUNCEMENT_STATUSES.PUBLISHED,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-xl bg-brand-green px-2.5 py-1.5 text-xs font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
                              >
                                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                                Publish
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="space-y-4 lg:hidden">
              {filteredAnnouncements.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-brand-border bg-brand-neutral/40 p-4"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <AnnouncementStatusBadge status={item.status} />
                    <AnnouncementPriorityBadge priority={item.priority} />
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-brand-muted ring-1 ring-brand-border">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-brand-text">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">{item.summary}</p>
                  <p className="mt-2 text-[11px] font-medium text-brand-muted">
                    Publication date: {formatAnnouncementDate(item.publishedAt)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>

                    {item.status === ANNOUNCEMENT_STATUSES.DRAFT && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.PUBLISHED,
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
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.ARCHIVED,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                        >
                          <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                          Archive
                        </button>
                      </>
                    )}

                    {item.status === ANNOUNCEMENT_STATUSES.PUBLISHED && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.DRAFT,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-3 py-2 text-xs font-bold text-brand-black"
                        >
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Unpublish
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.ARCHIVED,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                        >
                          <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                          Archive
                        </button>
                      </>
                    )}

                    {item.status === ANNOUNCEMENT_STATUSES.ARCHIVED && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.DRAFT,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-green/30 bg-brand-light-green px-3 py-2 text-xs font-bold text-brand-dark-green"
                        >
                          <ArchiveRestore className="h-3.5 w-3.5" aria-hidden="true" />
                          Restore
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingAction({
                              announcement: item,
                              nextStatus: ANNOUNCEMENT_STATUSES.PUBLISHED,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-green px-3 py-2 text-xs font-bold text-white"
                        >
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          Publish
                        </button>
                      </>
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

export default AdminAnnouncementsPage;
