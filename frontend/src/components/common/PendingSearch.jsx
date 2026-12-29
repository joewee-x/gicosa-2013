import { Search } from 'lucide-react';

function PendingSearch({ id, label, placeholder, dark = false }) {
  const messageId = `${id}-availability`;
  const labelColor = dark ? 'text-white' : 'text-brand-text';
  const fieldSurface = dark
    ? 'border-white/15 bg-white/5'
    : 'border-brand-border bg-brand-white';
  const iconColor = dark ? 'text-white/70' : 'text-brand-muted';
  const placeholderColor = dark
    ? 'placeholder:text-white/60'
    : 'placeholder:text-brand-muted';
  const messageColor = dark ? 'text-white/70' : 'text-brand-muted';

  return (
    <div className="w-full max-w-2xl">
      <label htmlFor={id} className={`type-caption mb-2 block ${labelColor}`}>
        {label}
      </label>
      <div className={`flex items-center gap-3 rounded-full border px-5 py-3.5 shadow-sm ${fieldSurface}`}>
        <Search className={`h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
        <input
          id={id}
          type="search"
          disabled
          aria-describedby={messageId}
          placeholder={placeholder}
          className={`min-w-0 flex-1 bg-transparent text-brand-text outline-none disabled:cursor-not-allowed ${placeholderColor}`}
        />
      </div>
      <p id={messageId} className={`mt-2 text-sm ${messageColor}`}>
        Search is unavailable until verified records are provided.
      </p>
    </div>
  );
}

export default PendingSearch;
