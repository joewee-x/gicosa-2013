import { useEffect, useRef, useState } from 'react';
import { HeartHandshake, Plus, Trash2 } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';

const SUPPORT_CATEGORIES = [
  'Employment opportunities', 'Graduate trainee programmes', 'Internships',
  'Business partnerships', 'Customers and clients', 'Mentorship',
  'Professional connections', 'Career guidance', 'Business guidance', 'Other support',
];

const CONTRIBUTION_AREAS = [
  'Professional assistance', 'Business connections', 'Career guidance', 'Technical assistance',
  'Mentorship', 'Event support', 'Volunteering', 'Other contributions',
];

export function OpportunitiesPage() {
  useDocumentTitle('Opportunities Needed | GICOSA');
  const { supportRequests, setSupportRequests } = useMemberProfile();
  const [draft, setDraft] = useState({ category: '', need: '', active: true });
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  useEffect(() => setDraft({ category: '', need: '', active: true }), [formOpen]);

  function openCreate() {
    setDraft({ category: '', need: '', active: true });
    setEditingId(null);
    setErrors({});
    setStatus('');
    setFormOpen(true);
  }

  function openEdit(entry) {
    setDraft({ category: entry.category, need: entry.need, active: entry.active });
    setEditingId(entry.id);
    setErrors({});
    setStatus('');
    setFormOpen(true);
  }

  function change(event) {
    const { name, value, type, checked } = event.target;
    setDraft((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function save(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!draft.category) nextErrors.category = 'Select a support category.';
    if (!draft.need.trim()) nextErrors.need = 'Explain what support you need.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      formRef.current?.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }
    if (editingId) {
      setSupportRequests((current) => current.map((entry) => entry.id === editingId ? { ...draft, id: editingId, demo: true } : entry));
      setStatus('Support request updated in this demo.');
    } else {
      setSupportRequests((current) => [...current, { ...draft, id: `support-demo-${Date.now()}`, demo: true }]);
      setStatus('Support request added in this demo.');
    }
    setEditingId(null);
    setFormOpen(false);
  }

  function remove(entry) {
    if (!window.confirm('Remove this support request?')) return;
    setSupportRequests((current) => current.filter((item) => item.id !== entry.id));
    setStatus('Support request removed.');
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow-label">Community support</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Opportunities needed</h1>
          <p className="mt-2 max-w-2xl text-sm text-brand-muted">Record the support or opportunities you are looking for. These are not active job listings.</p>
        </div>
        <button type="button" onClick={openCreate} className="btn btn-primary rounded-xl px-5 py-3 text-sm"><Plus className="h-4 w-4" aria-hidden="true" /> Add request</button>
      </header>
      {status && <p role="status" className="rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">{status}</p>}
      {formOpen && (
        <form ref={formRef} noValidate onSubmit={save} className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold">{editingId ? 'Edit support request' : 'Add support request'}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="support-category" className="mb-2 block text-sm font-semibold">Category</label>
              <select id="support-category" name="category" value={draft.category} onChange={change} className={`w-full rounded-xl border px-4 py-3.5 ${errors.category ? 'border-red-700' : 'border-brand-border'}`}>
                <option value="">Select...</option>
                {SUPPORT_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
              {errors.category && <p className="mt-2 text-sm font-medium text-red-800">{errors.category}</p>}
            </div>
            <label className="flex items-center gap-3 rounded-xl border border-brand-border px-4 py-3.5 text-sm font-semibold">
              <input type="checkbox" name="active" checked={draft.active} onChange={change} className="h-5 w-5 accent-brand-green" />
              Request is active
            </label>
            <div className="sm:col-span-2">
              <label htmlFor="support-need" className="mb-2 block text-sm font-semibold">What do you need?</label>
              <textarea id="support-need" name="need" value={draft.need} onChange={change} rows={4} className={`w-full resize-y rounded-xl border px-4 py-3 ${errors.need ? 'border-red-700' : 'border-brand-border'}`} />
              {errors.need && <p className="mt-2 text-sm font-medium text-red-800">{errors.need}</p>}
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => { setFormOpen(false); setStatus('Changes cancelled.'); }} className="rounded-xl border border-brand-border px-5 py-3 text-sm font-bold text-brand-muted">Cancel</button>
            <button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">Save request</button>
          </div>
        </form>
      )}
      {supportRequests.length === 0 ? (
        <div className="rounded-2xl border border-brand-border bg-white px-5 py-10 text-center"><HeartHandshake className="mx-auto h-8 w-8 text-brand-green" /><p className="mt-3 font-bold">No support requests added.</p></div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {supportRequests.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-brand-border bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{entry.category}</h2><span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase ${entry.active ? 'bg-brand-light-green text-brand-green' : 'bg-brand-neutral text-brand-muted'}`}>{entry.active ? 'Active' : 'Inactive'}</span></div>
                  {entry.demo && <span className="mt-2 inline-block rounded-full bg-brand-pale-yellow px-2 py-1 text-[10px] font-bold uppercase">Dummy data</span>}
                </div>
                <div className="flex"><button type="button" onClick={() => openEdit(entry)} className="rounded-lg px-3 py-2 text-sm font-bold text-brand-green">Edit</button><button type="button" onClick={() => remove(entry)} aria-label="Remove support request" className="rounded-lg p-2 text-brand-muted"><Trash2 className="h-4 w-4" /></button></div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-brand-muted">{entry.need}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function MentorshipPage() {
  useDocumentTitle('Mentorship | GICOSA');
  const { mentorship, setMentorship } = useMemberProfile();
  const [draft, setDraft] = useState(mentorship);
  const [status, setStatus] = useState('');

  useEffect(() => setDraft(mentorship), [mentorship]);

  function change(event) {
    const { name, value, type, checked } = event.target;
    setDraft((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function save(event) {
    event.preventDefault();
    setMentorship(draft);
    setStatus('Mentorship preferences saved in this demo.');
  }

  return (
    <div className="space-y-6">
      <header><p className="eyebrow-label">Member support</p><h1 className="mt-2 text-3xl font-bold tracking-tight">Mentorship</h1><p className="mt-2 max-w-2xl text-sm text-brand-muted">Share what you can offer and what guidance you would appreciate. This is a preference preview, not mentor matching.</p></header>
      {status && <p role="status" className="rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">{status}</p>}
      <form onSubmit={save} className="grid gap-6 lg:grid-cols-2">
        {[
          { title: 'Mentorship offered', enabled: 'offered', areas: 'offerAreas', experience: 'offerExperience', description: 'offerDescription', enabledLabel: 'I am willing to mentor others' },
          { title: 'Mentorship needed', enabled: 'needed', areas: 'needAreas', experience: 'interests', description: 'needDescription', enabledLabel: 'I am looking for a mentor' },
        ].map((section) => (
          <section key={section.title} className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">{section.title}</h2>
            <label className="mt-4 flex items-center gap-3 rounded-xl border border-brand-border p-4 text-sm font-semibold">
              <input type="checkbox" name={section.enabled} checked={draft[section.enabled]} onChange={change} className="h-5 w-5 accent-brand-green" /> {section.enabledLabel}
            </label>
            <div className="mt-4 space-y-4">
              <div><label htmlFor={section.areas} className="mb-2 block text-sm font-semibold">{section.title.includes('offered') ? 'Areas I can mentor in' : 'Areas where I need guidance'}</label><textarea id={section.areas} name={section.areas} value={draft[section.areas]} onChange={change} rows={3} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3" /></div>
              <div><label htmlFor={section.experience} className="mb-2 block text-sm font-semibold">{section.title.includes('offered') ? 'Relevant experience' : 'Mentorship interests'}</label><textarea id={section.experience} name={section.experience} value={draft[section.experience]} onChange={change} rows={3} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3" /></div>
              <div><label htmlFor={section.description} className="mb-2 block text-sm font-semibold">Short description</label><textarea id={section.description} name={section.description} value={draft[section.description]} onChange={change} rows={4} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3" /></div>
            </div>
          </section>
        ))}
        <div className="lg:col-span-2 flex justify-end"><button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">Save mentorship preferences</button></div>
      </form>
    </div>
  );
}

export function CommunitySupportPage() {
  useDocumentTitle('Community Support | GICOSA');
  const { communitySupport, setCommunitySupport } = useMemberProfile();
  const [draft, setDraft] = useState({ area: '', description: '', availability: 'Available' });
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function openCreate() { setDraft({ area: '', description: '', availability: 'Available' }); setEditingId(null); setErrors({}); setStatus(''); setFormOpen(true); }
  function openEdit(entry) { setDraft({ area: entry.area, description: entry.description, availability: entry.availability }); setEditingId(entry.id); setErrors({}); setStatus(''); setFormOpen(true); }
  function change(event) { const { name, value } = event.target; setDraft((current) => ({ ...current, [name]: value })); }
  function save(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!draft.area) nextErrors.area = 'Select an area where you can help.';
    if (!draft.description.trim()) nextErrors.description = 'Describe your contribution.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (editingId) setCommunitySupport((current) => current.map((entry) => entry.id === editingId ? { ...draft, id: editingId, demo: true } : entry));
    else setCommunitySupport((current) => [...current, { ...draft, id: `community-demo-${Date.now()}`, demo: true }]);
    setStatus(editingId ? 'Contribution updated.' : 'Contribution added.');
    setEditingId(null); setFormOpen(false);
  }
  function remove(entry) {
    if (!window.confirm('Remove this community contribution?')) return;
    setCommunitySupport((current) => current.filter((item) => item.id !== entry.id));
    setStatus('Contribution removed.');
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="eyebrow-label">One Set, One Family</p><h1 className="mt-2 text-3xl font-bold tracking-tight">Community support</h1><p className="mt-2 max-w-2xl text-sm text-brand-muted">One Set, One Family — Growing Together Through Shared Opportunities.</p></div>
        <button type="button" onClick={openCreate} className="btn btn-primary rounded-xl px-5 py-3 text-sm"><Plus className="h-4 w-4" /> Add contribution</button>
      </header>
      {status && <p role="status" className="rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">{status}</p>}
      {formOpen && (
        <form onSubmit={save} className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold">{editingId ? 'Edit contribution' : 'Add contribution'}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="support-area" className="mb-2 block text-sm font-semibold">Area you can help</label><select id="support-area" name="area" value={draft.area} onChange={change} className={`w-full rounded-xl border px-4 py-3.5 ${errors.area ? 'border-red-700' : 'border-brand-border'}`}><option value="">Select...</option>{CONTRIBUTION_AREAS.map((area) => <option key={area}>{area}</option>)}</select>{errors.area && <p className="mt-2 text-sm text-red-800">{errors.area}</p>}</div>
            <div><label htmlFor="support-availability" className="mb-2 block text-sm font-semibold">Availability</label><select id="support-availability" name="availability" value={draft.availability} onChange={change} className="w-full rounded-xl border border-brand-border px-4 py-3.5"><option>Available</option><option>Occasionally available</option><option>Currently unavailable</option></select></div>
            <div className="sm:col-span-2"><label htmlFor="support-description" className="mb-2 block text-sm font-semibold">How can you contribute?</label><textarea id="support-description" name="description" value={draft.description} onChange={change} rows={4} className={`w-full resize-y rounded-xl border px-4 py-3 ${errors.description ? 'border-red-700' : 'border-brand-border'}`} />{errors.description && <p className="mt-2 text-sm text-red-800">{errors.description}</p>}</div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-brand-border px-5 py-3 text-sm font-bold">Cancel</button><button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">Save contribution</button></div>
        </form>
      )}
      {communitySupport.length === 0 ? <div className="rounded-2xl border border-brand-border bg-white px-5 py-10 text-center"><HeartHandshake className="mx-auto h-8 w-8 text-brand-green" /><p className="mt-3 font-bold">No community contributions listed.</p></div> : (
        <div className="grid gap-4 lg:grid-cols-2">{communitySupport.map((entry) => <article key={entry.id} className="rounded-2xl border border-brand-border bg-white p-5"><div className="flex items-start justify-between"><div><h2 className="font-bold">{entry.area}</h2><span className="mt-2 inline-block rounded-full bg-brand-light-green px-2 py-1 text-[10px] font-bold text-brand-green">{entry.availability}</span></div><div className="flex"><button type="button" onClick={() => openEdit(entry)} className="px-3 py-2 text-sm font-bold text-brand-green">Edit</button><button type="button" onClick={() => remove(entry)} aria-label="Remove contribution" className="p-2 text-brand-muted"><Trash2 className="h-4 w-4" /></button></div></div><p className="mt-4 text-sm leading-relaxed text-brand-muted">{entry.description}</p></article>)}</div>
      )}
    </div>
  );
}
