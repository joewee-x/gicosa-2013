import { ArrowRight, BriefcaseBusiness, GalleryHorizontal, Handshake, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_CONTENT } from '../../data/home.js';

const networkItems = [
  { label: 'Members', path: '/members', icon: Users },
  { label: 'Executives', path: '/executives', icon: Handshake },
  { label: 'Archives', path: '/gallery', icon: GalleryHorizontal },
  { label: 'Businesses', path: '/businesses', icon: BriefcaseBusiness },
];

function NetworkSection() {
  return (
    <section className="section-space-compact bg-brand-neutral">
      <div className="site-container">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow-label mb-5">{HOME_CONTENT.network.eyebrow}</p>
            <h2 className="type-section-title max-w-3xl text-brand-text">
              {HOME_CONTENT.network.title}
            </h2>
            <p className="mt-5 max-w-2xl type-body text-brand-muted">
              {HOME_CONTENT.network.description}
            </p>
          </div>
          <Link
            to="/members"
            className="btn btn-primary w-full px-6 py-4 sm:w-auto"
          >
            Explore Members
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {networkItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="group flex min-h-36 flex-col justify-between rounded-2xl border border-brand-border bg-brand-white p-5 transition-colors hover:border-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light-green text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-8 font-bold text-brand-text">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default NetworkSection;
