import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Pencil, Plus, Trash2, UserRound, X } from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import { EXECUTIVE_POSITION_DATA, EXECUTIVE_PUBLICATION_STATUS } from '../../data/executives.js';
import { getEligibleExecutiveAdmins, findMemberForExecutive } from '../../utils/executiveHelpers.js';
import { canAccessSuperAdminManagement } from '../../utils/roleAccess.js';
import ProfileAvatar from '../../components/common/ProfileAvatar.jsx';

const EMPTY_FORM = {
  accountId: '',
  position: '',
  biography: '',
  executivePhoto: '',
  message: '',
  termStart: '',
  termEnd: '',
  displayOrder: '1',
  status: EXECUTIVE_PUBLICATION_STATUS.PUBLISHED,
};

function initialsFor(name) {
  return String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function AdminExecutivesPage() {
  useDocumentTitle('Executive Management');
  const {
    currentRole,
    adminUsers,
    adminMembers,
    executiveAppointments,
    archivedExecutives,
    appointExecutive,
    updateExecutive,
    removeExecutive,
  } = useMemberProfile();
  const canManage = canAccessSuperAdminManagement(currentRole);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const cancelRef = useRef(null);
  const triggerRef = useRef(null);

  const eligibleAdmins = useMemo(
    () => getEligibleExecutiveAdmins(adminUsers),
    [adminUsers],
  );

  const rows = useMemo(
    () =>
      executiveAppointments.map((appointment) => {
        const account = adminUsers.find((user) => user.id === appointment.accountId);
        const member = findMemberForExecutive(appointment.memberId, adminMembers);
        return {
          ...appointment,
          fullName: member?.fullName || account?.fullName || 'Unknown administrator',
          occupation: member?.occupation || '',
          photoPreview: appointment.executivePhoto ||
            member?.profileImage?.url ||
            member?.photoPreview ||
            '',
          accountStatus: member?.accountStatus || account?.accountStatus || 'ACTIVE',
        };
      }).sort((a, b) => (Number(a.displayOrder) || 999) - (Number(b.displayOrder) || 999)),
    [adminMembers, adminUsers, executiveAppointments],
  );

  useEffect(() => {
    if (!modalOpen && !pendingRemoval) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setModalOpen(false);
        setPendingRemoval(null);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, pendingRemoval]);

  function openCreate(event) {
    triggerRef.current = event.currentTarget;
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(row, event) {
    triggerRef.current = event.currentTarget;
    setEditingId(row.id);
    setForm({
      accountId: row.accountId,
      position: row.position,
      biography: row.biography || '',
      executivePhoto: row.executivePhoto || '',
      message: row.message || '',
      termStart: row.termStart || '',
      termEnd: row.termEnd || '',
      displayOrder: String(row.displayOrder || 1),
      status: row.status,
    });
    setErrors({});
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setPendingRemoval(null);
    triggerRef.current?.focus();
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const stats = useMemo(() => ({
    total: rows.length,
    published: rows.filter((row) => row.status === EXECUTIVE_PUBLICATION_STATUS.PUBLISHED).length,
    unpublished: rows.filter((row) => row.status === EXECUTIVE_PUBLICATION_STATUS.UNPUBLISHED).length,
  }), [rows]);

  if (!canManage) {
    return (
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h1 className="text-2xl font-bold">Executive Management</h1>
        <p className="mt-2 text-sm text-brand-muted">Only SUPER_ADMIN accounts may manage executive appointments.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-label">Super Admin Only</p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Executive Management</h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-muted">
              Appoint fictional ADMIN accounts to leadership positions and control public executive profiles. Account roles remain separate from executive positions.
            </p>
          </div>
          <button type="button" onClick={openCreate} className="btn btn-primary shrink-0 justify-center rounded-xl px-5 py-3 text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" /> Appoint Executive
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Executive overview">
        {[
          { label: 'Current Executives', value: stats.total, detail: 'Active appointments' },
          { label: 'Published Profiles', value: stats.published, detail: 'Visible publicly' },
          { label: 'Unpublished Profiles', value: stats.unpublished, detail: 'Admin-only drafts' },
        ].map((card) => (
          <article key={card.label} className="rounded-2xl border border-brand-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{card.label}</p>
            <p className="mt-3 text-3xl font-bold text-brand-green">{card.value}</p>
            <p className="mt-1 text-xs text-brand-muted">{card.detail}</p>
          </article>
        ))}
      </section>

      {feedback && (
        <div role={feedback.kind === 'error' ? 'alert' : 'status'} className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${feedback.kind === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-brand-green/25 bg-brand-light-green text-brand-dark-green'}`}>
          {feedback.kind === 'error' ? <AlertTriangle className="h-5 w-5 shrink-0" /> : <CheckCircle2 className="h-5 w-5 shrink-0" />}
          <span className="flex-1">{feedback.message}</span>
          <button type="button" onClick={() => setFeedback(null)} aria-label="Dismiss message" className="rounded-lg p-1"><X className="h-4 w-4" /></button>
        </div>
      )}

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="executive-directory-heading">
        <div>
          <h2 id="executive-directory-heading" className="text-lg font-bold">Executive Directory</h2>
          <p className="mt-1 text-sm text-brand-muted">Fictional demo appointments linked to existing member profiles.</p>
        </div>

        {rows.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-8 text-center">
            <UserRound className="mx-auto h-8 w-8 text-brand-green" />
            <p className="mt-3 font-bold">No executive appointments</p>
            <button type="button" onClick={openCreate} className="mt-4 rounded-xl border border-brand-green px-4 py-2 text-sm font-bold text-brand-green">Appoint an executive</button>
          </div>
        ) : (
          <>
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4">Executive</th>
                    <th className="pb-3 pr-4">Position</th>
                    <th className="pb-3 pr-4">Term</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {rows.map((row) => (
                    <tr key={row.id} className="hover:bg-brand-neutral/60">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <ProfileAvatar name={row.fullName} photoPreview={row.photoPreview} size="sm" className="h-10 w-10" />
                          <div><p className="font-bold">{row.fullName}</p><p className="text-xs text-brand-muted">{row.occupation || 'Occupation pending'}</p></div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 font-semibold">{row.position}</td>
                      <td className="py-4 pr-4 text-xs text-brand-muted">{row.termStart || 'Not set'} — {row.termEnd || 'Not set'}</td>
                      <td className="py-4 pr-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${row.status === 'PUBLISHED' ? 'bg-brand-light-green text-brand-dark-green' : 'bg-brand-pale-yellow text-brand-black'}`}>{row.status}</span></td>
                      <td className="py-4 text-right">
                        <button type="button" onClick={(event) => openEdit(row, event)} className="mr-2 inline-flex items-center gap-1 rounded-lg border border-brand-border px-3 py-2 text-xs font-bold hover:bg-brand-neutral"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                        <button type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setPendingRemoval(row); }} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" /> Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 grid gap-3 md:hidden">
              {rows.map((row) => (
                <article key={row.id} className="rounded-2xl border border-brand-border p-4">
                  <div className="flex items-start gap-3">
                    <ProfileAvatar name={row.fullName} photoPreview={row.photoPreview} size="md" className="h-12 w-12" />
                    <div className="min-w-0"><p className="font-bold">{row.fullName}</p><p className="text-sm text-brand-green">{row.position}</p><p className="mt-1 text-xs text-brand-muted">{row.status}</p></div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button type="button" onClick={(event) => openEdit(row, event)} className="flex-1 rounded-xl border border-brand-border px-3 py-2.5 text-sm font-bold">Edit</button>
                    <button type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setPendingRemoval(row); }} className="flex-1 rounded-xl border border-red-200 px-3 py-2.5 text-sm font-bold text-red-700">Remove</button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {archivedExecutives.length > 0 && (
        <p className="text-xs text-brand-muted">{archivedExecutives.length} removed executive appointment(s) retained as demo archive records.</p>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-brand-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}>
          <section role="dialog" aria-modal="true" aria-labelledby="executive-form-title" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-brand-border bg-white p-5 sm:rounded-3xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div><p className="eyebrow-label">Fictional demo profile</p><h2 id="executive-form-title" className="mt-1 text-xl font-bold">{editingId ? 'Edit Executive' : 'Appoint Executive'}</h2></div>
              <button ref={cancelRef} type="button" onClick={closeModal} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-xl text-brand-muted hover:bg-brand-neutral"><X className="h-5 w-5" /></button>
            </div>
            <form noValidate onSubmit={(event) => {
              event.preventDefault();
              const result = editingId
                ? updateExecutive(editingId, form)
                : appointExecutive(form);
              if (!result.ok) {
                setFeedback({ kind: 'error', message: result.message });
                setErrors({ form: result.message });
                return;
              }
              setFeedback({ kind: 'success', message: result.message });
              closeModal();
            }} className="mt-6 space-y-5">
              {errors.form && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{errors.form}</p>}
              {!editingId ? (
                <div>
                  <label htmlFor="executive-account" className="mb-2 block text-sm font-semibold">Existing ADMIN account</label>
                  <select id="executive-account" name="accountId" value={form.accountId} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3">
                    <option value="">Select an administrator...</option>
                    {eligibleAdmins.map((account) => <option key={account.id} value={account.id}>{account.fullName} — {account.email}</option>)}
                  </select>
                  {eligibleAdmins.length === 0 && <p className="mt-2 text-xs text-brand-muted">No eligible fictional ADMIN accounts are available.</p>}
                </div>
              ) : (
                <p className="rounded-xl border border-brand-border bg-brand-neutral px-4 py-3 text-sm text-brand-muted">Account identity is preserved; executive position and profile details can be changed separately.</p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="executive-position" className="mb-2 block text-sm font-semibold">Executive position</label>
                  <select id="executive-position" name="position" value={form.position} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3">
                    <option value="">Select a position...</option>
                    {EXECUTIVE_POSITION_DATA.map((position) => <option key={position.name} value={position.name}>{position.name}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="executive-order" className="mb-2 block text-sm font-semibold">Display order</label>
                  <input id="executive-order" name="displayOrder" type="number" min="1" value={form.displayOrder} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3" />
                </div>
                <div>
                  <label htmlFor="executive-term-start" className="mb-2 block text-sm font-semibold">Term start</label>
                  <input id="executive-term-start" name="termStart" type="date" value={form.termStart} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3" />
                </div>
                <div>
                  <label htmlFor="executive-term-end" className="mb-2 block text-sm font-semibold">Term end</label>
                  <input id="executive-term-end" name="termEnd" type="date" value={form.termEnd} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3" />
                </div>
              </div>
              <div>
                <label htmlFor="executive-photo" className="mb-2 block text-sm font-semibold">Official executive photo URL <span className="font-normal text-brand-muted">(optional)</span></label>
                <input id="executive-photo" name="executivePhoto" type="url" value={form.executivePhoto} onChange={handleChange} placeholder="https://..." className="w-full rounded-xl border border-brand-border px-4 py-3" />
                {form.executivePhoto && (
                  <button type="button" onClick={() => setForm((current) => ({ ...current, executivePhoto: '' }))} className="mt-2 rounded-lg border border-brand-border px-3 py-2 text-xs font-bold text-brand-muted">
                    Remove official portrait and use member photograph
                  </button>
                )}
              </div>
              <div>
                <label htmlFor="executive-biography" className="mb-2 block text-sm font-semibold">Short biography <span className="font-normal text-brand-muted">(optional)</span></label>
                <textarea id="executive-biography" name="biography" value={form.biography} onChange={handleChange} rows={3} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3" />
              </div>
              <div>
                <label htmlFor="executive-message" className="mb-2 block text-sm font-semibold">Executive message <span className="font-normal text-brand-muted">(optional)</span></label>
                <textarea id="executive-message" name="message" value={form.message} onChange={handleChange} rows={3} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3" />
              </div>
              <div>
                <label htmlFor="executive-status" className="mb-2 block text-sm font-semibold">Publication status</label>
                <select id="executive-status" name="status" value={form.status} onChange={handleChange} className="w-full rounded-xl border border-brand-border px-4 py-3">
                  <option value="PUBLISHED">Published</option>
                  <option value="UNPUBLISHED">Unpublished</option>
                </select>
              </div>
              <div className="flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeModal} className="rounded-xl border border-brand-border px-5 py-3 text-sm font-bold text-brand-muted">Cancel</button>
                <button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">{editingId ? 'Save Changes' : 'Appoint Executive'}</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {pendingRemoval && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/50 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}>
          <section role="dialog" aria-modal="true" aria-labelledby="remove-executive-title" className="w-full max-w-md rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated">
            <div className="flex items-start gap-3"><AlertTriangle className="h-6 w-6 shrink-0 text-red-700" /><div><h2 id="remove-executive-title" className="text-lg font-bold">Remove executive appointment?</h2><p className="mt-2 text-sm leading-relaxed text-brand-muted">This removes {pendingRemoval.fullName} from the current leadership listing. Their ADMIN role and member profile will be preserved.</p></div></div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button ref={cancelRef} type="button" onClick={closeModal} className="rounded-xl border border-brand-border px-4 py-3 text-sm font-bold">Cancel</button>
              <button type="button" onClick={() => { const result = removeExecutive(pendingRemoval.id); setFeedback({ kind: result.ok ? 'success' : 'error', message: result.message }); closeModal(); }} className="rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white">Remove Appointment</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default AdminExecutivesPage;
