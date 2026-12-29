import CloudinaryImage from '../common/CloudinaryImage.jsx';
import { HOME_CONTENT } from '../../data/home.js';
import { IMAGES } from '../../data/images.js';

function FoundationSection() {
  const emblem = IMAGES.branding.emblem;

  return (
    <section className="section-space bg-brand-neutral">
      <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-white p-6 md:p-10">
          <div className="flex aspect-4/5 items-center justify-center rounded-2xl bg-brand-light-green">
            <CloudinaryImage
              secureUrl={emblem.secureUrl}
              alt={emblem.alt}
              width={emblem.width}
              height={emblem.height}
              className="h-[82%] w-[82%] object-contain"
              fallback={
                <span
                  role="img"
                  aria-label="GICOSA emblem unavailable"
                  className="text-sm font-semibold text-brand-muted"
                >
                  Emblem unavailable
                </span>
              }
            />
          </div>
        </div>

        <div>
          <p className="eyebrow-label mb-5">{HOME_CONTENT.foundation.eyebrow}</p>
          <h2 className="type-section-title text-brand-text">
            {HOME_CONTENT.foundation.titleStart}
            <em className="font-normal text-brand-muted">
              {HOME_CONTENT.foundation.titleLocation}
            </em>
            {HOME_CONTENT.foundation.titleEnd}
          </h2>
          <h3 className="mt-4 text-xl font-semibold text-brand-text">
            {HOME_CONTENT.foundation.sectionHeading}
          </h3>
          <p className="mt-3 type-body text-brand-muted">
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
