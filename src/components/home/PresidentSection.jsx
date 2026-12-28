import { Camera, Quote } from 'lucide-react';
import { HOME_CONTENT } from '../../data/home.js';

function PresidentSection() {
  const president = HOME_CONTENT.president;

  return (
    <section className="section-space bg-brand-neutral">
      <div className="site-container">
        <p className="eyebrow-label">{president.eyebrow}</p>
        <h2 className="mt-5 type-section-title text-brand-text">{president.title}</h2>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
          <div>
            <div className="flex aspect-4/5 items-center justify-center rounded-2xl border border-brand-border bg-brand-white">
              <div className="text-center">
                <Camera className="mx-auto h-10 w-10 text-brand-green" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-brand-muted">
                  President picture
                </p>
              </div>
            </div>
            <p className="mt-4 text-lg font-bold text-brand-text">{president.name}</p>
            <p className="text-sm text-brand-muted">{president.role}</p>
          </div>

          <article className="rounded-2xl border border-brand-border bg-brand-white p-8 shadow-card md:p-10">
            <Quote className="h-8 w-8 text-brand-green" aria-hidden="true" />
            <p className="mt-5 text-lg leading-relaxed text-brand-muted md:text-xl">
              {president.description}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default PresidentSection;
