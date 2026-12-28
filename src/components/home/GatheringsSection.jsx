import { CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/home.js';

function GatheringsSection() {
  return (
    <section className="section-space-spacious bg-brand-neutral">
      <div className="site-container">
        <p className="eyebrow-label">{HOME_CONTENT.gatherings.eyebrow}</p>
        <h2 className="mt-5 type-section-title text-brand-text">
          {HOME_CONTENT.gatherings.title}
        </h2>

        <article className="mt-10 grid gap-6 rounded-2xl border border-brand-border bg-brand-white p-6 md:grid-cols-[150px_1fr] md:p-8">
          <div className="grid aspect-square max-h-36 place-items-center rounded-2xl bg-brand-light-green text-brand-green">
            <CalendarDays className="h-10 w-10" aria-hidden="true" />
          </div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-green">
                Announcement pending
              </p>
              <h3 className="mt-2 text-2xl font-bold text-brand-text">
                {HOME_CONTENT.gatherings.placeholderTitle}
              </h3>
              <p className="mt-2 text-brand-muted">
                {HOME_CONTENT.gatherings.placeholderDescription}
              </p>
            </div>
            <Link
              to="/gallery"
              className="btn btn-brand-green shrink-0 px-6 py-4"
            >
              View Archives
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export default GatheringsSection;
