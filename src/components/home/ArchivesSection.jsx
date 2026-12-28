import { ArrowRight, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/home.js';

function ArchivesSection() {
  return (
    <section className="section-space-spacious bg-brand-dark-green text-white">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">
              {HOME_CONTENT.archives.eyebrow}
            </p>
            <h2 className="mt-5 type-section-title max-w-3xl text-white">
              {HOME_CONTENT.archives.title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-white/75">
              {HOME_CONTENT.archives.description}
            </p>
          </div>
          <Link
            to="/gallery"
            className="btn btn-pill shrink-0 border border-brand-yellow/40 bg-brand-yellow text-brand-black px-5 py-3"
          >
            Open Archives
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex aspect-square items-center justify-center rounded-2xl border border-white/10 bg-white/5"
              aria-label={`Archive placeholder ${item}`}
            >
              <Images className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArchivesSection;
