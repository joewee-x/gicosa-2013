import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig.js';
import emblem from '../../assets/images/gicosa.jpg';

function BrandLink({ inverse = false }) {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
      aria-label={`${SITE_CONFIG.name} home`}
    >
      <img
        className="h-12 w-12 rounded-xl object-contain"
        src={emblem}
        alt=""
      />
      <span className="leading-none">
        <span className="block text-sm font-black uppercase tracking-wider text-white">
          {SITE_CONFIG.name}
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-muted">
          Set 2013
        </span>
      </span>
    </Link>
  );
}

export default BrandLink;
