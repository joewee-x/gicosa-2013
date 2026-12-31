import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Eye,
  FileText,
  FlaskConical,
  MessageSquare,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Send,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import AdminCommunicationForm from '../../components/admin/AdminCommunicationForm.jsx';
import CommunicationPreviewModal from '../../components/admin/CommunicationPreviewModal.jsx';
import ContentConfirmModal from '../../components/admin/ContentConfirmModal.jsx';
import { AnnouncementPriorityBadge } from '../../components/common/ContentBadges.jsx';
import {
  COMMUNICATION_CATEGORIES,
  COMMUNICATION_STATUSES,
} from '../../data/communications.js';
import {
  calculateAudienceCount,
  canCancelScheduledCommunication,
  canDeleteCommunication,
  canEditCommunication,
  canSendCommunication,
  computeCommunicationStats,
  filterCommunications,
  formatCommDate,
  getAudienceLabel,
  getAudiencePreview,
  getChannelLabel,
} from '../../utils/communicationHelpers.js';

function CommStatusBadge({ status }) {
  if (status === COMMUNICATION_STATUSES.SENT) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Sent (sim)
      </span>
    );
  }
  if (status === COMMUNICATION_STATUSES.SCHEDULED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
        <CalendarClock className="h-3 w-3" aria-hidden="true" />
        Scheduled
      </span>
    );
  }
  if (status === COMMUNICATION_STATUSES.FAILED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-800">
        <XCircle className="h-3 w-3" aria-hidden="true" />
        Failed (sim)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-neutral px-2.5 py-0.5 text-[11px] font-bold text-brand-text">
      <FileText className="h-3 w-3" aria-hidden="true" />
      Draft
    </span>
  );
}

function AdminCommunicationsPage() {
  useDocumentTitle('Communications Centre');
  const {
    communications,
    adminMembers,
    adminSettings,
    createCommunication,
    updateCommunication,
    sendCommunication,
    scheduleCommunication,
    cancelScheduledCommunication,
    deleteCommunication,
  } = useMemberProfile();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [formMode, setFormMode] = useState(null); // null | 'create' | 'edit'
  const [editingMessage, setEditingMessage] = useState(null);
  const [previewState, setPreviewState] = useState(null); // { message, confirmMode, source: 'form'|'row' }
  const [pendingConfirm, setPendingConfirm] = useState(null); // { type: 'delete'|'cancel', message }
  const [detailMessageId, setDetailMessageId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const formAnchorRef = useRef(null);
  const detailRef = useRef(null);

  const detailMessage = detailMessageId
    ? communications.find((item) => item.id === detailMessageId) || null
    : null;
  const cellPad = adminSettings.compactTables ? 'py-2' : 'py-4';

  const stats = useMemo(
    () => computeCommunicationStats(communications),
    [communications],
  );

  const filteredMessages = useMemo(
    () =>
      filterCommunications(communications, {
        search,
        status: statusFilter,
        category: categoryFilter,
      }),
    [communications, search, statusFilter, categoryFilter],
  );

  const hasActiveFilters =
    search.trim() !== '' || statusFilter !== 'ALL' || categoryFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setStatusFilter('ALL');
    setCategoryFilter('ALL');
  }

  function openCreate() {
    setEditingMessage(null);
    setFormMode('create');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function openEdit(message) {
    setEditingMessage(message);
    setFormMode('edit');
    requestAnimationFrame(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function closeForm() {
    setFormMode(null);
    setEditingMessage(null);
  }

  function handleSaveDraft(formData) {
    const result =
      formMode === 'edit' && editingMessage
        ? updateCommunication(editingMessage.id, formData)
        : createCommunication(formData, 'DRAFT');
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) closeForm();
  }

  function handleSchedule(formData) {
    let result;
    if (formMode === 'edit' && editingMessage) {
      const updated = updateCommunication(editingMessage.id, formData);
      if (!updated.ok) {
        setFeedback({ kind: 'error', message: updated.message });
        return;
      }
      result = scheduleCommunication(editingMessage.id, formData.scheduledFor);
    } else {
      result = createCommunication(formData, 'SCHEDULE');
    }
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) closeForm();
  }

  function openDetails(messageId) {
    setDetailMessageId(messageId);
    requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      detailRef.current?.focus({ preventScroll: true });
    });
  }

  function handlePreviewFromForm(formData) {
    setPreviewState({
      message: formData,
      confirmMode: false,
      source: 'form',
    });
  }

  function handlePreviewSendFromForm(formData) {
    setPreviewState({
      message: formData,
      confirmMode: true,
      source: 'form',
    });
  }

  function handleConfirmSimulatedSend() {
    if (!previewState) return;
    let result;
    if (previewState.source === 'form') {
      if (formMode === 'edit' && editingMessage) {
        const updated = updateCommunication(editingMessage.id, previewState.message);
        if (!updated.ok) {
          setFeedback({ kind: 'error', message: updated.message });
          setPreviewState(null);
          return;
        }
        result = sendCommunication(editingMessage.id);
      } else {
        result = createCommunication(previewState.message, 'SEND');
      }
      if (result.ok) closeForm();
    } else {
      result = sendCommunication(previewState.message.id);
    }

    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPreviewState(null);
  }

  function handleConfirmDialog() {
    if (!pendingConfirm) return;
    const result =
      pendingConfirm.type === 'delete'
        ? deleteCommunication(pendingConfirm.message.id)
        : cancelScheduledCommunication(pendingConfirm.message.id);

    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok && editingMessage?.id === pendingConfirm.message.id) closeForm();
    if (result.ok && detailMessageId === pendingConfirm.message.id) {
      setDetailMessageId(null);
    }
    setPendingConfirm(null);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
                Simulated Delivery Only
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                No External Email / SMS / WhatsApp
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Communications Centre
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Compose, preview, schedule, and simulate member broadcasts. Simulated in-app messages appear immediately in the Member Notification Centre without exposing private contact details.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Create Message
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" aria-label="Communications summary">
        {[
          { label: 'Total Messages', value: stats.total, detail: 'All demo records', icon: MessageSquare, cls: 'bg-brand-light-green text-brand-green' },
          { label: 'Drafts', value: stats.draft, detail: 'Editable & deletable', icon: FileText, cls: 'bg-brand-neutral text-brand-text' },
          { label: 'Sent (Simulated)', value: stats.sent, detail: 'Read-only status', icon: CheckCircle2, cls: 'bg-brand-light-green text-brand-green' },
          { label: 'Scheduled', value: stats.scheduled, detail: 'Cancellable queue', icon: CalendarClock, cls: 'bg-brand-pale-yellow text-brand-black' },
          { label: 'Failed (Simulated)', value: stats.failed, detail: 'Mock failure states', icon: XCircle, cls: 'bg-red-50 text-red-700' },
        ].map(({ label, value, detail, icon: Icon, cls }) => (
          <article key={label} className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${cls}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-muted">
                Sim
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
            className="shrink-0 rounded-lg p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div ref={formAnchorRef} className="scroll-mt-24">
        {formMode && (
          <AdminCommunicationForm
            key={formMode === 'edit' && editingMessage ? editingMessage.id : 'new-communication'}
            initialMessage={formMode === 'edit' ? editingMessage : null}
            defaultChannel={adminSettings.defaultChannel || 'IN_APP'}
            adminMembers={adminMembers}
            onSaveDraft={handleSaveDraft}
            onSchedule={handleSchedule}
            onPreview={handlePreviewFromForm}
            onPreviewSend={handlePreviewSendFromForm}
            onCancel={closeForm}
          />
        )}
      </div>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="comm-filters-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="comm-filters-heading" className="text-base font-bold text-brand-text">
              Communications History
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredMessages.length}</strong> of{' '}
              <strong className="text-brand-text">{stats.total}</strong> demo messages
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="comm-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search messages
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="comm-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Subject, body, channel, audience..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comm-filter-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Status
            </label>
            <select
              id="comm-filter-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All statuses</option>
              <option value={COMMUNICATION_STATUSES.DRAFT}>Draft</option>
              <option value={COMMUNICATION_STATUSES.SCHEDULED}>Scheduled</option>
              <option value={COMMUNICATION_STATUSES.SENT}>Sent (sim)</option>
              <option value={COMMUNICATION_STATUSES.FAILED}>Failed (sim)</option>
            </select>
          </div>

          <div>
            <label htmlFor="comm-filter-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category
            </label>
            <select
              id="comm-filter-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All categories</option>
              {COMMUNICATION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredMessages.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-10 text-center">
            <MessageSquare className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-brand-text">No matching communications</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Try clearing active filters or compose a new simulated message.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-5 hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4 font-semibold">Subject</th>
                    <th className="pb-3 pr-4 font-semibold">Audience &amp; Channel</th>
                    <th className="pb-3 pr-4 font-semibold">Dates</th>
                    <th className="pb-3 pr-4 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredMessages.map((msg) => (
                    <tr key={msg.id} className="align-top hover:bg-brand-neutral/60">
                      <td className={`${cellPad} pr-4`}>
                        <div className="max-w-sm">
                          <p className="font-bold text-brand-text">{msg.title}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold text-brand-muted">
                              {msg.category}
                            </span>
                            <AnnouncementPriorityBadge priority={msg.priority} />
                          </div>
                        </div>
                      </td>
                      <td className={`${cellPad} pr-4 text-xs text-brand-muted`}>
                        <p className="font-semibold text-brand-text">
                          {getAudienceLabel(msg.audience, msg.audienceGroup)}
                        </p>
                        <p className="mt-1">{getChannelLabel(msg.channel)}</p>
                      </td>
                      <td className={`${cellPad} pr-4 text-xs text-brand-muted whitespace-nowrap`}>
                        <p>Created: {formatCommDate(msg.createdAt)}</p>
                        {msg.scheduledFor && (
                          <p className="mt-1 font-semibold text-brand-black">
                            Scheduled: {formatCommDate(msg.scheduledFor)}
                          </p>
                        )}
                        {msg.sentAt && (
                          <p className="mt-1 text-brand-dark-green">
                            Sent (sim): {formatCommDate(msg.sentAt)}
                          </p>
                        )}
                      </td>
                      <td className={`${cellPad} pr-4 whitespace-nowrap`}>
                        <CommStatusBadge status={msg.status} />
                        {msg.simulatedDelivery && (
                          <p className="mt-1.5 text-[11px] text-brand-muted">
                            {msg.simulatedDelivery.simulatedDelivered}/{msg.simulatedDelivery.targeted} sim ok
                          </p>
                        )}
                      </td>
                      <td className={`${cellPad} text-right whitespace-nowrap`}>
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openDetails(msg.id)}
                            className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            Details
                          </button>
                          {canEditCommunication(msg) && (
                            <button
                              type="button"
                              onClick={() => openEdit(msg)}
                              className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-2.5 py-1.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              Edit
                            </button>
                          )}
                          {canSendCommunication(msg) && (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewState({
                                  message: msg,
                                  confirmMode: true,
                                  source: 'row',
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-xl bg-brand-green px-2.5 py-1.5 text-xs font-bold text-white hover:bg-brand-dark-green"
                            >
                              <Send className="h-3.5 w-3.5" aria-hidden="true" />
                              Send (sim)
                            </button>
                          )}
                          {canCancelScheduledCommunication(msg) && (
                            <button
                              type="button"
                              onClick={() =>
                                setPendingConfirm({ type: 'cancel', message: msg })
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-2.5 py-1.5 text-xs font-bold text-brand-black hover:bg-brand-yellow"
                            >
                              Cancel schedule
                            </button>
                          )}
                          {canDeleteCommunication(msg) && (
                            <button
                              type="button"
                              onClick={() =>
                                setPendingConfirm({ type: 'delete', message: msg })
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-800 hover:bg-red-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-5 space-y-3 lg:hidden">
              {filteredMessages.map((msg) => (
                <li
                  key={msg.id}
                  className="rounded-2xl border border-brand-border bg-brand-neutral/40 p-4"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CommStatusBadge status={msg.status} />
                    <AnnouncementPriorityBadge priority={msg.priority} />
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-brand-muted ring-1 ring-brand-border">
                      {msg.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-brand-text">{msg.title}</h3>
                  <p className="mt-1 text-xs text-brand-muted">
                    {getAudienceLabel(msg.audience, msg.audienceGroup)} · {getChannelLabel(msg.channel)}
                  </p>
                  <p className="mt-1 text-[11px] text-brand-muted">
                    Created {formatCommDate(msg.createdAt)}
                    {msg.scheduledFor ? ` · Scheduled ${formatCommDate(msg.scheduledFor)}` : ''}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openDetails(msg.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Details
                    </button>
                    {canEditCommunication(msg) && (
                      <button
                        type="button"
                        onClick={() => openEdit(msg)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </button>
                    )}
                    {canSendCommunication(msg) && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewState({ message: msg, confirmMode: true, source: 'row' })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-green px-3 py-2 text-xs font-bold text-white"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        Send (sim)
                      </button>
                    )}
                    {canCancelScheduledCommunication(msg) && (
                      <button
                        type="button"
                        onClick={() => setPendingConfirm({ type: 'cancel', message: msg })}
                        className="inline-flex flex-1 items-center justify-center rounded-xl border border-brand-yellow bg-brand-pale-yellow px-3 py-2 text-xs font-bold text-brand-black"
                      >
                        Cancel schedule
                      </button>
                    )}
                    {canDeleteCommunication(msg) && (
                      <button
                        type="button"
                        onClick={() => setPendingConfirm({ type: 'delete', message: msg })}
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-800"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {detailMessage && (
        <section
          ref={detailRef}
          tabIndex={-1}
          aria-labelledby="comm-detail-heading"
          className="scroll-mt-24 rounded-3xl border border-brand-border bg-white p-5 shadow-card outline-none sm:p-7"
        >
          <div className="flex items-start justify-between gap-3 border-b border-brand-border pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CommStatusBadge status={detailMessage.status} />
                <AnnouncementPriorityBadge priority={detailMessage.priority} />
              </div>
              <h2 id="comm-detail-heading" className="mt-2 text-xl font-bold text-brand-text">
                {detailMessage.title}
              </h2>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPreviewState({
                    message: detailMessage,
                    confirmMode: false,
                    source: 'detail',
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Preview
              </button>
              <button
                type="button"
                onClick={() => setDetailMessageId(null)}
                aria-label="Close message details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-muted hover:border-brand-green hover:text-brand-green"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Audience</dt>
              <dd className="mt-1 font-semibold text-brand-text">
                {getAudienceLabel(detailMessage.audience, detailMessage.audienceGroup)}
              </dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Channel</dt>
              <dd className="mt-1 font-semibold text-brand-text">
                {getChannelLabel(detailMessage.channel)}
              </dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Category</dt>
              <dd className="mt-1 font-semibold text-brand-text">{detailMessage.category}</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Created</dt>
              <dd className="mt-1 font-semibold text-brand-text">
                {formatCommDate(detailMessage.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Scheduled For</dt>
              <dd className="mt-1 font-semibold text-brand-text">
                {detailMessage.scheduledFor ? formatCommDate(detailMessage.scheduledFor) : 'Not scheduled'}
              </dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-wider text-brand-muted">Sent (Simulated)</dt>
              <dd className="mt-1 font-semibold text-brand-text">
                {detailMessage.sentAt ? formatCommDate(detailMessage.sentAt) : 'Not sent'}
              </dd>
            </div>
          </dl>
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-brand-muted">
            {detailMessage.body}
          </p>
          {detailMessage.simulatedDelivery && (
            <div className="mt-4 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-xs text-brand-black">
              <p className="font-bold">Simulated Delivery Summary</p>
              <p className="mt-1">
                Targeted: {detailMessage.simulatedDelivery.targeted} · Simulated delivered:{' '}
                {detailMessage.simulatedDelivery.simulatedDelivered} · Simulated failed:{' '}
                {detailMessage.simulatedDelivery.simulatedFailed}
              </p>
              <p className="mt-1 opacity-85">{detailMessage.simulatedDelivery.note}</p>
            </div>
          )}
        </section>
      )}

      <CommunicationPreviewModal
        open={Boolean(previewState)}
        message={previewState?.message || null}
        recipientCount={
          previewState
            ? calculateAudienceCount(
                previewState.message.audience,
                previewState.message.audienceGroup,
                adminMembers,
              )
            : 0
        }
        audiencePreview={
          previewState
            ? getAudiencePreview(
                previewState.message.audience,
                previewState.message.audienceGroup,
                adminMembers,
              )
            : null
        }
        confirmMode={Boolean(previewState?.confirmMode)}
        onClose={() => setPreviewState(null)}
        onConfirmSend={handleConfirmSimulatedSend}
        onProceedToSend={
          previewState &&
          !previewState.confirmMode &&
          (previewState.source === 'form' ||
            canSendCommunication(
              communications.find((m) => m.id === previewState.message.id) ||
                previewState.message,
            ))
            ? () => setPreviewState((s) => (s ? { ...s, confirmMode: true } : s))
            : undefined
        }
      />

      <ContentConfirmModal
        open={Boolean(pendingConfirm)}
        title={
          pendingConfirm?.type === 'delete'
            ? 'Delete Draft Message?'
            : 'Cancel Scheduled Message?'
        }
        description={
          pendingConfirm?.type === 'delete'
            ? `Remove draft "${pendingConfirm?.message?.title}" from the simulated Communications Centre?`
            : `Cancel the scheduled dispatch for "${pendingConfirm?.message?.title}" and return it to Draft status?`
        }
        confirmLabel={
          pendingConfirm?.type === 'delete' ? 'Confirm Delete' : 'Cancel Schedule'
        }
        tone={pendingConfirm?.type === 'delete' ? 'danger' : 'warning'}
        onCancel={() => setPendingConfirm(null)}
        onConfirm={handleConfirmDialog}
      />
    </div>
  );
}

export default AdminCommunicationsPage;
