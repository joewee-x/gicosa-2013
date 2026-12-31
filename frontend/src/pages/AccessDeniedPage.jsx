import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { getRoleMetadata } from '../utils/roleAccess.js';

function AccessDeniedPage({
  title = 'Access Restricted',
  description = 'Your current simulated role does not have permission to view this page.',
  requiredRoles = [],
  backTo = '/dashboard',
  backLabel = 'Back to Member Dashboard',
  embedded = false,
}) {
  useDocumentTitle('Access Restricted');
  const { currentRole } = useMemberProfile();
  const roleMeta = getRoleMetadata(currentRole);

  const card = (
    <section
      className={`mx-auto w-full max-w-xl rounded-3xl border border-brand-border bg-white p-7 text-center shadow-card sm:p-10`}
      aria-labelledby="access-denied-heading"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-700 ring-1 ring-red-200">
        <ShieldAlert className="h-8 w-8" aria-hidden="true" />
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-red-700">
        Access Denied
      </p>
      <h1 id="access-denied-heading" className="mt-2 text-2xl font-bold text-brand-text sm:text-3xl">
        {title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
        {description}
      </p>

      <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-brand-border bg-brand-neutral px-4 py-3 text-xs text-brand-muted">
        <span>Current role:</span>
        <span className={`rounded-full px-2.5 py-0.5 font-bold ${roleMeta.badgeClass}`}>
          {roleMeta.shortLabel}
        </span>
        {requiredRoles.length > 0 && (
          <>
            <span className="mx-1 text-brand-border">|</span>
            <span>Required:</span>
            <span className="font-bold text-brand-text">
              {requiredRoles.join(' or ')}
            </span>
          </>
        )}
      </div>

      <p className="mt-5 rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-xs leading-relaxed text-brand-text">
        Note: Frontend role checks are for demonstration only and are not real security.
        Permanent authorization will be enforced by the future GICOSA backend.
      </p>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to={backTo}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </Link>
        {backTo !== '/dashboard' && (
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Go to Member Dashboard
          </Link>
        )}
      </div>

      <p className="mt-6 text-xs text-brand-muted">
        To test another simulated role in this demo, use the Demo Role Preview control inside the Member Dashboard.
      </p>
    </section>
  );

  if (embedded) {
    return <div className="py-6 sm:py-10">{card}</div>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-neutral px-4 py-12">
      {card}
    </main>
  );
}

export default AccessDeniedPage;
