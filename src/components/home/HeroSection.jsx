import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import CloudinaryImage from '../common/CloudinaryImage.jsx';
import { HOME_CONTENT } from '../../data/home.js';
import { IMAGES } from '../../data/images.js';

function HeroSection() {
  const emblem = IMAGES.branding.emblem;

  return (
    <section className="bg-brand-white">
      <div className="site-container grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow-label mb-5">{HOME_CONTENT.hero.eyebrow}</p>
          <h1 className="type-display text-3xl text-brand-text sm:text-4xl md:text-7xl">
            {HOME_CONTENT.hero.titleStart}
            <span className="block text-brand-green">
              {HOME_CONTENT.hero.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-brand-muted sm:text-xl md:text-2xl">
            {HOME_CONTENT.hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/about"
              className="btn btn-primary px-6 py-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              Learn About GICOSA
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/members"
              className="btn btn-secondary px-6 py-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Explore Members
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[512px]">
          <div className="aspect-4/5 overflow-hidden rounded-2xl border border-brand-border bg-brand-pale-yellow p-8 shadow-card sm:p-12">
            <div className="flex h-full items-center justify-center rounded-2xl bg-brand-white/70">
              <CloudinaryImage
                secureUrl={emblem.secureUrl}
                alt={emblem.alt}
                width={emblem.width}
                height={emblem.height}
                className="h-full w-full object-contain"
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
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
