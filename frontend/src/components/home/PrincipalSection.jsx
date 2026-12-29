import { Camera, Quote } from 'lucide-react';
import { HOME_CONTENT } from '../../data/home.js';

function PortraitPlaceholder({ role }) {
  return (
    <div className="flex aspect-4/5 items-center justify-center rounded-2xl border border-white/15 bg-white/5">
      <div className="text-center">
        <Camera className="mx-auto h-10 w-10 text-brand-yellow" aria-hidden="true" />
        <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/75">
          {role} picture
        </p>
      </div>
    </div>
  );
}

function PrincipalSection() {
  const principal = HOME_CONTENT.principal;

  return (
    <section className="section-space bg-surface-header text-white">
      <div className="site-container">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-yellow">
          {principal.eyebrow}
        </p>
        <h2 className="mt-5 type-section-title text-white">{principal.title}</h2>
        <p className="mt-3 text-lg font-medium text-white/75 md:text-xl">
          {principal.subtitle}
        </p>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
          <div>
            <PortraitPlaceholder role="Principal" />
            <p className="mt-4 text-lg font-bold">{principal.name}</p>
            <p className="text-sm text-white/75">{principal.role}</p>
          </div>

          <article className="rounded-2xl border border-white/10 bg-white/5 p-8 md:p-10">
            <Quote className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
            <p className="mt-5 text-lg leading-relaxed text-white/75 md:text-xl">
              {principal.speech}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default PrincipalSection;
