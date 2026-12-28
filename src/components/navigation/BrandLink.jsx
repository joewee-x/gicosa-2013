import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig.js';

function BrandLink({ inverse = false }) {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
      aria-label={`${SITE_CONFIG.name} home`}
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-xl border text-sm font-black ${
          inverse
            ? 'border-brand-silver/20 bg-brand-ivory text-brand-blue'
            : 'border-white/10 bg-white text-brand-blue'
        }`}
        aria-hidden="true"
      >
        AP
      </span>
      <span className="leading-none">
        <span className="block text-sm font-black uppercase tracking-wider text-white">
          {SITE_CONFIG.name}
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-silver">
          Association Portal
        </span>
      </span>
    </Link>
  );
}

export default BrandLink;
