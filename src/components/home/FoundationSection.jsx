import emblem from '../../assets/images/gicosa.jpg';
import { HOME_CONTENT } from '../../data/home.js';

function FoundationSection() {
  return (
    <section className="section-space bg-brand-neutral">
      <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-white p-6 md:p-10">
          <div className="flex aspect-4/5 items-center justify-center rounded-2xl bg-brand-light-green">
            <img
              src={emblem}
              alt="GICOSA institutional emblem"
              className="h-[82%] w-[82%] object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <p className="eyebrow-label mb-5">{HOME_CONTENT.foundation.eyebrow}</p>
          <h2 className="type-section-title text-brand-text">
            {HOME_CONTENT.foundation.title}
          </h2>
          <p className="mt-6 type-body text-brand-muted">
            {HOME_CONTENT.foundation.description}
          </p>
          <p className="mt-4 type-body text-brand-muted">
            {HOME_CONTENT.foundation.placeholder}
          </p>
        </div>
      </div>
    </section>
  );
}

export default FoundationSection;
