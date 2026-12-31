import { useEffect, useRef } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ACCOUNT_STATUSES } from '../../data/adminMembers.js';

function MemberStatusConfirmModal({ member, nextStatus, onCancel, onConfirm }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!member) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [member, onCancel]);

  if (!member) return null;

  const isSuspending = nextStatus === ACCOUNT_STATUSES.SUSPENDED;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-confirm-title"
      aria-describedby="status-confirm-desc"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              isSuspending
                ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                : 'bg-brand-light-green text-brand-green ring-1 ring-brand-green/20'
            }`}
          >
            {isSuspending ? (
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2 id="status-confirm-title" className="text-lg font-bold text-brand-text">
              {isSuspending ? 'Suspend Demo Account?' : 'Reactivate Demo Account?'}
            </h2>
            <p id="status-confirm-desc" className="mt-1.5 text-sm leading-relaxed text-brand-muted">
              {isSuspending ? (
                <>
                  Mark <strong className="text-brand-text">{member.fullName}</strong> as{' '}
                  <strong className="text-red-700">Suspended</strong> in the simulated admin roster?
                  No member record will be deleted.
                </>
              ) : (
                <>
                  Restore <strong className="text-brand-text">{member.fullName}</strong> to{' '}
                  <strong className="text-brand-green">Active</strong> status in the simulated admin roster?
                </>
              )}
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl border border-brand-yellow/70 bg-brand-pale-yellow px-3.5 py-2.5 text-xs leading-relaxed text-brand-black">
          Simulated frontend action only. No real authentication blocking occurs, and status resets on full page reload.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2.5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 ${
              isSuspending
                ? 'bg-red-700 hover:bg-red-800 focus-visible:ring-red-200'
                : 'bg-brand-green hover:bg-brand-dark-green focus-visible:ring-brand-green/25'
            }`}
          >
            {isSuspending ? 'Confirm Suspension' : 'Confirm Reactivation'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MemberStatusConfirmModal;
