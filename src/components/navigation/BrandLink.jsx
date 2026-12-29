import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteConfig.js';
import CloudinaryImage from '../common/CloudinaryImage.jsx';
import { IMAGES } from '../../data/images.js';

function BrandLink({ inverse = false }) {
  const emblem = IMAGES.branding.emblem;
  const focusRing = inverse
    ? 'focus-visible:ring-brand-green/20'
    : 'focus-visible:ring-white/30';
  const nameColor = inverse ? 'text-brand-green' : 'text-white';
  const subtitleColor = inverse ? 'text-brand-muted' : 'text-white/70';

  return (
    <Link
      to="/"
      className={`flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-4 ${focusRing}`}
      aria-label={`${SITE_CONFIG.name} home`}
    >
      <CloudinaryImage
        secureUrl={emblem.secureUrl}
        alt={emblem.alt}
        width={emblem.width}
        height={emblem.height}
        priority
        className="h-12 w-12 rounded-xl object-contain"
        fallback={
          <span
            role="img"
            aria-label="GICOSA emblem unavailable"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-yellow font-black text-brand-green"
          >
            G
          </span>
        }
      />
      <span className="leading-none">
        <span className={`block text-sm font-black uppercase tracking-wider ${nameColor}`}>
          {SITE_CONFIG.name}
        </span>
        <span
          className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] ${subtitleColor}`}
        >
          Set 2013
        </span>
      </span>
    </Link>
  );
}

export default BrandLink;
