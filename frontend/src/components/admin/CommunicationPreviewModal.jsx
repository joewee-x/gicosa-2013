import { useEffect, useRef } from 'react';
import { AlertTriangle, Send, Users, X } from 'lucide-react';
import { AnnouncementPriorityBadge } from '../common/ContentBadges.jsx';
import {
  getAudienceLabel,
  getChannelLabel,
} from '../../utils/communicationHelpers.js';

function CommunicationPreviewModal({
  open,
  message,
  recipientCount,
  audiencePreview = null,
  confirmMode = false,
  onClose,
  onConfirmSend,
  onProceedToSend,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose?.();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [open, onClose]);

  if (!open || !message) return null;

  const paragraphs = String(message.body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comm-preview-title"
    >
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-green">
              {confirmMode ? 'Confirm Simulated Delivery' : 'Communication Preview'}
            </p>
            <h2 id="comm-preview-title" className="mt-1 text-xl font-bold text-brand-text">
              {message.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-muted hover:border-brand-green hover:text-brand-green"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-4 grid gap-3 rounded-2xl border border-brand-border bg-brand-neutral/60 p-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-bold uppercase tracking-wider text-brand-muted">Audience</dt>
            <dd className="mt-1 font-semibold text-brand-text">
              {getAudienceLabel(message.audience, message.audienceGroup)}
            </dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wider text-brand-muted">
              Estimated Recipients
            </dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-brand-dark-green">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {recipientCount} demo records
            </dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wider text-brand-muted">Delivery Channel</dt>
            <dd className="mt-1 font-semibold text-brand-text">
              {getChannelLabel(message.channel)}
            </dd>
          </div>
          <div>
            <dt className="font-bold uppercase tracking-wider text-brand-muted">Category &amp; Priority</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-white px-2 py-0.5 font-semibold text-brand-text ring-1 ring-brand-border">
                {message.category}
              </span>
              <AnnouncementPriorityBadge priority={message.priority} />
            </dd>
          </div>
        </dl>

        {audiencePreview && audiencePreview.sample.length > 0 && (
          <div className="mt-3 rounded-2xl border border-brand-border bg-white p-4">
            <p className="text-xs font-bold text-brand-text">
              Sample target recipients ({audiencePreview.sample.length} of {audiencePreview.total})
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-brand-muted">
              {audiencePreview.sample.map((person) => (
                <li key={person.id} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-brand-text">{person.fullName}</span>
                  <span>
                    {person.sector} · {person.location}
                  </span>
                </li>
              ))}
            </ul>
            {audiencePreview.remaining > 0 && (
              <p className="mt-2 text-[11px] font-medium text-brand-muted">
                + {audiencePreview.remaining} more demo records in this audience. Contact details (email, phone, WhatsApp) are never exposed here.
              </p>
            )}
          </div>
        )}

        <div className="mt-4 space-y-2.5 rounded-2xl border border-brand-border bg-white p-4 text-sm leading-relaxed text-brand-muted">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-brand-yellow/80 bg-brand-pale-yellow px-3.5 py-3 text-xs leading-relaxed text-brand-black">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <strong>Simulation only:</strong> Sending updates frontend state to SENT (simulated). No real email, SMS, or WhatsApp message is delivered.
            {message.channel === 'IN_APP'
              ? ' An in-app demonstration notification will appear inside the member Notification Centre.'
              : ''}
          </span>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral"
          >
            {confirmMode ? 'Cancel' : 'Close Preview'}
          </button>
          {confirmMode && (
            <button
              type="button"
              onClick={onConfirmSend}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Confirm Simulated Send
            </button>
          )}
          {!confirmMode && onProceedToSend && (
            <button
              type="button"
              onClick={onProceedToSend}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Continue to Simulated Send
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CommunicationPreviewModal;
