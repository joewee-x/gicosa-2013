import { ArrowLeft, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { ADMIN_PLACEHOLDER_SECTIONS } from '../../data/adminDashboard.js';

function AdminSectionPlaceholderPage({ sectionKey }) {
  const config = ADMIN_PLACEHOLDER_SECTIONS[sectionKey] || {
    title: 'Administration Section',
    eyebrow: 'Future Module',
    description: 'This administrator module is reserved for a future approved milestone.',
    plannedItems: [],
  };

  useDocumentTitle(config.title);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-dashed border-brand-border bg-white p-7 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-pale-yellow text-brand-black">
          <Construction className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
          {config.eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
          {config.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
          {config.description}
        </p>

        {config.plannedItems.length > 0 && (
          <div className="mt-6 rounded-2xl border border-brand-border bg-brand-neutral p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-text">
              Planned scope (not yet implemented)
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              {config.plannedItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Admin Overview
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Back to Member Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AdminSectionPlaceholderPage;
