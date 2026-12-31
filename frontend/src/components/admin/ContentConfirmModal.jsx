import { useEffect, useRef } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const TONE_STYLES = {
  danger: {
    iconWrap: 'bg-red-50 text-red-700 ring-1 ring-red-200',
    button: 'bg-red-700 hover:bg-red-800 focus-visible:ring-red-200',
    Icon: AlertTriangle,
  },
  warning: {
    iconWrap: 'bg-brand-pale-yellow text-brand-black ring-1 ring-brand-yellow',
    button: 'bg-brand-black hover:bg-brand-text focus-visible:ring-brand-yellow/60',
    Icon: AlertTriangle,
  },
  primary: {
    iconWrap: 'bg-brand-light-green text-brand-green ring-1 ring-brand-green/20',
    button: 'bg-brand-green hover:bg-brand-dark-green focus-visible:ring-brand-green/25',
    Icon: CheckCircle2,
  },
  neutral: {
    iconWrap: 'bg-brand-neutral text-brand-text ring-1 ring-brand-border',
    button: 'bg-brand-dark-green hover:bg-brand-green focus-visible:ring-brand-green/25',
    Icon: Info,
  },
};

function ContentConfirmModal({
  open,
  title,
  description,
  notice = 'Simulated frontend action only. Changes update shared React state immediately and reset on full page reload.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'primary',
  onCancel,
  onConfirm,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCancel?.();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onCancel]);

  if (!open) return null;

  const { iconWrap, button, Icon } = TONE_STYLES[tone] || TONE_STYLES.primary;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="content-confirm-title"
      aria-describedby="content-confirm-desc"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated">
        <div className="flex items-start gap-3">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconWrap}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="content-confirm-title" className="text-lg font-bold text-brand-text">
              {title}
            </h2>
            <p id="content-confirm-desc" className="mt-1.5 text-sm leading-relaxed text-brand-muted">
              {description}
            </p>
          </div>
        </div>

        {notice && (
          <p className="mt-4 rounded-xl border border-brand-yellow/70 bg-brand-pale-yellow px-3.5 py-2.5 text-xs leading-relaxed text-brand-black">
            {notice}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2.5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 ${button}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContentConfirmModal;
