import { ShieldCheck } from 'lucide-react';
import emblem from '../../assets/images/gicosa.jpg';
import { HOME_CONTENT } from '../../data/home.js';

function LegacySection() {
  return (
    <section className="section-space bg-surface-header text-white">
      <div className="site-container">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-yellow">
            {HOME_CONTENT.leadership.eyebrow}
          </p>
          <h2 className="mt-5 type-section-title text-white">
            {HOME_CONTENT.leadership.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-white/75">
            {HOME_CONTENT.leadership.description}
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-[320px_1fr]">
          <div className="rounded-2xl border border-white/10 bg-brand-pale-yellow p-8">
            <img
              src={emblem}
              alt="Official COCIN Comprehensive College, Gindiri emblem"
              className="mx-auto aspect-square w-full max-w-[240px] object-contain"
              loading="lazy"
            />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <ShieldCheck className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold">Official institutional identity</h3>
            <p className="mt-3 leading-relaxed text-white/75">
              Additional leadership profiles and approved legacy information can be introduced when supplied.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LegacySection;
