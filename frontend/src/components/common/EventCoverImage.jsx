import { CalendarDays } from 'lucide-react';
import CloudinaryImage from './CloudinaryImage.jsx';
import { isValidImageUrl } from '../../utils/eventHelpers.js';

function EventCoverImage({
  src = '',
  alt = 'Event cover illustration',
  className = 'h-full w-full object-cover',
  wrapperClassName = 'aspect-[16/9] w-full overflow-hidden rounded-xl bg-brand-light-green',
  compact = false,
  fallbackLabel = 'GICOSA Demo Event',
}) {
  const trimmed = String(src || '').trim();
  const hasValidUrl = trimmed && isValidImageUrl(trimmed);
  const isEmblem = trimmed.includes('gicosa-logo');

  const fallback = (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-brand-dark-green to-brand-green p-3 text-center text-white"
      role="img"
      aria-label={alt}
    >
      <span
        className={`flex items-center justify-center rounded-xl bg-white/15 text-brand-yellow ${
          compact ? 'h-8 w-8' : 'h-12 w-12'
        }`}
      >
        <CalendarDays className={compact ? 'h-4 w-4' : 'h-6 w-6'} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-yellow">
          {fallbackLabel}
        </span>
      )}
    </div>
  );

  return (
    <div className={wrapperClassName}>
      {hasValidUrl ? (
        <CloudinaryImage
          key={trimmed}
          src={trimmed}
          alt={alt}
          className={
            isEmblem
              ? `${className.replace('object-cover', 'object-contain')} bg-brand-neutral p-3`
              : className
          }
          fallback={fallback}
        />
      ) : (
        fallback
      )}
    </div>
  );
}

export default EventCoverImage;
