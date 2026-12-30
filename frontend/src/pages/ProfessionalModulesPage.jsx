import { useEffect, useRef, useState } from 'react';
import { BriefcaseBusiness, Plus, Trash2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';

const MODULES = {
  skills: {
    title: 'My skills',
    description: 'Present the professional skills you can offer the GICOSA community.',
    categories: ['Technology and IT', 'Engineering', 'Healthcare', 'Education', 'Agriculture', 'Business and Management', 'Finance and Accounting', 'Creative and Media', 'Construction', 'Legal Services', 'Marketing and Sales', 'Other'],
    empty: 'No skills have been added yet.',
    fields: [
      { name: 'name', label: 'Skill name', required: true },
      { name: 'category', label: 'Skill category', type: 'select', options: ['Technology and IT', 'Engineering', 'Healthcare', 'Education', 'Agriculture', 'Business and Management', 'Finance and Accounting', 'Creative and Media', 'Construction', 'Legal Services', 'Marketing and Sales', 'Other'], required: true },
      { name: 'experience', label: 'Proficiency or experience', type: 'textarea', required: true },
      { name: 'years', label: 'Years of experience', type: 'number', required: true },
    ],
  },
  services: {
    title: 'Services offered',
    description: 'Share professional services you currently provide.',
    categories: ['Technology and IT', 'Engineering', 'Healthcare', 'Education', 'Agriculture', 'Business and Management', 'Finance and Accounting', 'Creative and Media', 'Construction', 'Legal Services', 'Marketing and Sales', 'Other'],
    empty: 'No services have been listed yet.',
    fields: [
      { name: 'title', label: 'Service title', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Technology and IT', 'Engineering', 'Healthcare', 'Education', 'Agriculture', 'Business and Management', 'Finance and Accounting', 'Creative and Media', 'Construction', 'Legal Services', 'Marketing and Sales', 'Other'], required: true },
      { name: 'experience', label: 'Relevant experience', required: true },
      { name: 'availability', label: 'Availability', required: true },
      { name: 'contactMethod', label: 'Preferred contact method', type: 'select', options: ['WhatsApp', 'Email', 'Phone', 'In person'], required: true },
    ],
  },
  businesses: {
    title: 'My businesses',
    description: 'Maintain demonstration business profiles for future community discovery.',
    categories: ['Agriculture', 'Technology', 'Retail and Trading', 'Fashion and Beauty', 'Food and Hospitality', 'Education', 'Healthcare', 'Real Estate', 'Transportation', 'Professional Services', 'Manufacturing', 'Other'],
    empty: 'No demonstration businesses have been added yet.',
    fields: [
      { name: 'name', label: 'Business name', required: true },
      { name: 'category', label: 'Business category', type: 'select', options: ['Agriculture', 'Technology', 'Retail and Trading', 'Fashion and Beauty', 'Food and Hospitality', 'Education', 'Healthcare', 'Real Estate', 'Transportation', 'Professional Services', 'Manufacturing', 'Other'], required: true },
      { name: 'products', label: 'Products or services offered', type: 'textarea', required: true },
      { name: 'description', label: 'Business description', type: 'textarea', required: true },
      { name: 'location', label: 'Business location', required: true },
      { name: 'contactMethod', label: 'Preferred business contact method', type: 'select', options: ['WhatsApp', 'Email', 'Phone', 'In person'], required: true },
      { name: 'link', label: 'Website or social media link', type: 'url', optional: true },
    ],
  },
};

function createInitial(kind) {
  return Object.fromEntries(MODULES[kind].fields.map((field) => [field.name, '']));
}

function displayName(entry, kind) {
  if (kind === 'skills') return entry.name;
  if (kind === 'services') return entry.title;
  return entry.name;
}

function ProfessionalModulesPage({ kind: kindProp }) {
  const { module = 'skills' } = useParams();
  const kind = MODULES[kindProp] ? kindProp : MODULES[module] ? module : 'skills';
  const moduleConfig = MODULES[kind];
  useDocumentTitle(`${moduleConfig.title} | GICOSA`);
  const {
    skills, setSkills, services, setServices, businesses, setBusinesses,
  } = useMemberProfile();
  const collection = kind === 'skills' ? skills : kind === 'services' ? services : businesses;
  const setCollection = kind === 'skills' ? setSkills : kind === 'services' ? setServices : setBusinesses;
  const [draft, setDraft] = useState(() => createInitial(kind));
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    setDraft(createInitial(kind));
    setEditingId(null);
    setFormOpen(false);
    setErrors({});
    setStatus('');
  }, [kind]);

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus('');
  }

  function openCreate() {
    setDraft(createInitial(kind));
    setEditingId(null);
    setErrors({});
    setStatus('');
    setFormOpen(true);
  }

  function openEdit(entry) {
    setDraft({ ...createInitial(kind), ...entry });
    setEditingId(entry.id);
    setErrors({});
    setStatus('');
    setFormOpen(true);
  }

  function cancel() {
    setDraft(createInitial(kind));
    setEditingId(null);
    setErrors({});
    setStatus('Changes cancelled.');
  }

  function validate() {
    const nextErrors = {};
    moduleConfig.fields.forEach((field) => {
      if (field.required && !String(draft[field.name] || '').trim()) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
    });
    if (kind === 'skills' && draft.years !== '' && (!Number.isFinite(Number(draft.years)) || Number(draft.years) < 0)) {
      nextErrors.years = 'Enter zero or a positive number of years.';
    }
    if ((kind === 'services' || kind === 'businesses') && draft.link && !/^https?:\/\/.+/i.test(draft.link)) {
      nextErrors.link = 'Enter a full link beginning with http:// or https://.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return false;
    }
    return true;
  }

  function save(event) {
    event.preventDefault();
    if (!validate()) return;
    if (editingId) {
      setCollection((current) => current.map((entry) => entry.id === editingId ? { ...draft, id: editingId, demo: true } : entry));
      setStatus('Changes saved in this demo.');
    } else {
      setCollection((current) => [...current, { ...draft, id: `${kind}-demo-${Date.now()}`, demo: true }]);
      setStatus('New entry saved in this demo.');
    }
    setEditingId(null);
    setDraft(createInitial(kind));
    setFormOpen(false);
  }

  function remove(entry) {
    if (!window.confirm(`Remove ${displayName(entry, kind)}?`)) return;
    setCollection((current) => current.filter((item) => item.id !== entry.id));
    setStatus('Entry removed from this demo.');
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow-label">Professional community</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">{moduleConfig.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-brand-muted">{moduleConfig.description}</p>
        </div>
        <button type="button" onClick={openCreate} className="btn btn-primary rounded-xl px-5 py-3 text-sm">
          <Plus className="h-4 w-4" aria-hidden="true" /> Add new
        </button>
      </header>

      <div className="rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-sm text-brand-text">
        Demonstration records only. Professional information stays governed by your private/basic/extended directory preference and is not public until real directory services are approved.
      </div>

      {status && (
        <p role="status" className="rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">{status}</p>
      )}

      {formOpen && (
        <form ref={formRef} noValidate onSubmit={save} className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-bold">{editingId ? 'Edit entry' : 'Add entry'}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {moduleConfig.fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-brand-text">
                  {field.label} {field.optional ? <span className="font-normal text-brand-muted">(optional)</span> : <span className="font-normal text-brand-muted">(required)</span>}
                </label>
                {field.type === 'select' ? (
                  <select id={field.name} name={field.name} value={draft[field.name]} onChange={handleChange} aria-invalid={errors[field.name] ? 'true' : undefined} className={`w-full rounded-xl border bg-white px-4 py-3.5 outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${errors[field.name] ? 'border-red-700' : 'border-brand-border'}`}>
                    <option value="">Select...</option>
                    {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea id={field.name} name={field.name} value={draft[field.name]} onChange={handleChange} rows={4} aria-invalid={errors[field.name] ? 'true' : undefined} className={`w-full resize-y rounded-xl border px-4 py-3 outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${errors[field.name] ? 'border-red-700' : 'border-brand-border'}`} />
                ) : (
                  <input id={field.name} name={field.name} type={field.type || 'text'} min={field.type === 'number' ? 0 : undefined} value={draft[field.name]} onChange={handleChange} aria-invalid={errors[field.name] ? 'true' : undefined} className={`w-full rounded-xl border px-4 py-3.5 outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${errors[field.name] ? 'border-red-700' : 'border-brand-border'}`} />
                )}
                {errors[field.name] && <p className="mt-2 text-sm font-medium text-red-800">{errors[field.name]}</p>}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
            <button type="button" onClick={cancel} className="rounded-xl border border-brand-border px-5 py-3 text-sm font-bold text-brand-muted">Cancel</button>
            <button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">Save entry</button>
          </div>
        </form>
      )}

      {collection.length === 0 ? (
        <div className="rounded-2xl border border-brand-border bg-white px-5 py-10 text-center">
          <BriefcaseBusiness className="mx-auto h-8 w-8 text-brand-green" aria-hidden="true" />
          <p className="mt-3 font-bold">{moduleConfig.empty}</p>
          <button type="button" onClick={openCreate} className="mt-4 text-sm font-bold text-brand-green underline underline-offset-4">Add the first entry</button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {collection.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-brand-border bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold">{displayName(entry, kind)}</h2>
                    {entry.demo && <span className="rounded-full bg-brand-pale-yellow px-2 py-1 text-[10px] font-bold uppercase tracking-wider">Dummy data</span>}
                  </div>
                  <p className="mt-1 text-sm text-brand-muted">{entry.category || entry.description}</p>
                </div>
                <div className="flex gap-1">
                  <button type="button" onClick={() => openEdit(entry)} className="rounded-lg px-3 py-2 text-sm font-bold text-brand-green hover:bg-brand-light-green">Edit</button>
                  <button type="button" onClick={() => remove(entry)} aria-label={`Remove ${displayName(entry, kind)}`} className="rounded-lg p-2 text-brand-muted hover:bg-red-50 hover:text-red-700"><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                </div>
              </div>
              <dl className="mt-4 grid gap-2 text-sm">
                {moduleConfig.fields.filter((field) => ['experience', 'years', 'availability', 'contactMethod', 'location', 'products', 'link'].includes(field.name)).map((field) => entry[field.name] ? (
                  <div key={field.name} className="grid grid-cols-[130px_1fr] gap-3">
                    <dt className="text-brand-muted">{field.label}</dt>
                    <dd className="font-medium break-words">{entry[field.name]}</dd>
                  </div>
                ) : null)}
              </dl>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProfessionalModulesPage;
