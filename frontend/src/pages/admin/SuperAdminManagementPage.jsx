import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Search,
  ShieldCheck,
  UserMinus,
  UserPlus,
  X,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import { ROLES } from '../../data/roles.js';
import {
  canPromoteToAdmin,
  canRevokeAdmin,
  getRoleMetadata,
} from '../../utils/roleAccess.js';

function SuperAdminManagementPage() {
  useDocumentTitle('Super Admin Management');
  const {
    currentRole,
    adminUsers,
    promoteMemberToAdmin,
    revokeAdminRole,
  } = useMemberProfile();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [pendingAction, setPendingAction] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const modalCancelRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const counts = useMemo(() => {
    return {
      total: adminUsers.length,
      superAdmins: adminUsers.filter((u) => u.role === ROLES.SUPER_ADMIN).length,
      admins: adminUsers.filter((u) => u.role === ROLES.ADMIN).length,
      members: adminUsers.filter((u) => u.role === ROLES.MEMBER).length,
    };
  }, [adminUsers]);

  const filteredUsers = useMemo(() => {
    const term = searchQuery.trim().toLocaleLowerCase();
    return adminUsers.filter((user) => {
      if (roleFilter !== 'ALL' && user.role !== roleFilter) {
        return false;
      }
      if (!term) return true;
      return [user.fullName, user.email, user.location, user.role].some((field) =>
        field?.toLocaleLowerCase().includes(term),
      );
    });
  }, [adminUsers, searchQuery, roleFilter]);

  useEffect(() => {
    if (!pendingAction) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCancelRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setPendingAction(null);
        lastTriggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pendingAction]);

  function openConfirmation(type, user, event) {
    lastTriggerRef.current = event.currentTarget;
    setFeedback(null);
    setPendingAction({ type, user });
  }

  function closeModal() {
    setPendingAction(null);
    lastTriggerRef.current?.focus();
  }

  function confirmAction() {
    if (!pendingAction) return;
    const { type, user } = pendingAction;
    const result =
      type === 'promote'
        ? promoteMemberToAdmin(user.id)
        : revokeAdminRole(user.id);

    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPendingAction(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-yellow bg-brand-pale-yellow px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-black">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Super Admin Only
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
          Super Admin Management
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-muted">
          Appoint eligible fictional demo members to the <strong className="text-brand-text">ADMIN</strong> role or revoke existing ordinary <strong className="text-brand-text">ADMIN</strong> appointments. The primary <strong className="text-brand-text">SUPER_ADMIN</strong> account is protected and cannot be modified, demoted, or replaced.
        </p>

        <div
          role="note"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-sm text-brand-black"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-black" aria-hidden="true" />
          <p className="font-medium leading-relaxed">
            Role changes in this demonstration are temporary. Permanent administrator management will be handled securely by the GICOSA backend.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Demo role summary counts">
        {[
          { label: 'Total Demo Accounts', value: counts.total, style: 'border-brand-border bg-white text-brand-text' },
          { label: 'Protected Super Admin', value: counts.superAdmins, style: 'border-brand-yellow bg-brand-pale-yellow text-brand-black' },
          { label: 'Appointed Admins', value: counts.admins, style: 'border-brand-green/25 bg-brand-light-green text-brand-dark-green' },
          { label: 'Eligible Members', value: counts.members, style: 'border-brand-border bg-white text-brand-text' },
        ].map((card) => (
          <article key={card.label} className={`rounded-2xl border p-4 sm:p-5 ${card.style}`}>
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">{card.label}</p>
            <p className="mt-2 text-3xl font-bold">{card.value}</p>
          </article>
        ))}
      </section>

      {feedback && (
        <div
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium ${
            feedback.kind === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-brand-green/25 bg-brand-light-green text-brand-dark-green'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.kind === 'error' ? (
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="shrink-0 rounded-lg p-1 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="demo-users-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="demo-users-heading" className="text-lg font-bold text-brand-text">
              Demo User Accounts
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted">
              Fictional records only — do not represent actual GICOSA members or executives.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="w-full sm:w-64">
              <label htmlFor="super-admin-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Search demo accounts
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
                <input
                  id="super-admin-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Name, email, or city..."
                  className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/70 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
                />
              </div>
            </div>

            <div className="w-full sm:w-44">
              <label htmlFor="super-admin-role-filter" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Filter by role
              </label>
              <select
                id="super-admin-role-filter"
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
                className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                <option value="ALL">All roles</option>
                <option value={ROLES.SUPER_ADMIN}>SUPER_ADMIN</option>
                <option value={ROLES.ADMIN}>ADMIN</option>
                <option value={ROLES.MEMBER}>MEMBER</option>
              </select>
            </div>
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-8 text-center">
            <p className="text-sm font-semibold text-brand-text">No demo accounts match your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setRoleFilter('ALL');
              }}
              className="mt-3 rounded-xl border border-brand-green px-4 py-2 text-xs font-bold text-brand-green hover:bg-brand-light-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4 font-semibold">User</th>
                    <th className="pb-3 pr-4 font-semibold">Current Role</th>
                    <th className="pb-3 pr-4 font-semibold">Joined</th>
                    <th className="pb-3 pr-4 font-semibold">Profile</th>
                    <th className="pb-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredUsers.map((user) => {
                    const roleMeta = getRoleMetadata(user.role);
                    const promotable = canPromoteToAdmin(currentRole, user);
                    const revocable = canRevokeAdmin(currentRole, user);

                    return (
                      <tr key={user.id} className="hover:bg-brand-neutral/60">
                        <td className="py-4 pr-4">
                          <p className="font-semibold text-brand-text">{user.fullName}</p>
                          <p className="text-xs text-brand-muted">{user.email}</p>
                        </td>
                        <td className="py-4 pr-4">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${roleMeta.badgeClass}`}>
                            {roleMeta.shortLabel}
                          </span>
                        </td>
                        <td className="py-4 pr-4 text-xs font-medium text-brand-muted">
                          {user.joinedAt}
                        </td>
                        <td className="py-4 pr-4 text-xs text-brand-muted">
                          {user.profileStatus}
                        </td>
                        <td className="py-4 text-right">
                          {user.isProtectedSuperAdmin ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-neutral px-3 py-1.5 text-xs font-semibold text-brand-muted">
                              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                              Protected role
                            </span>
                          ) : promotable ? (
                            <button
                              type="button"
                              onClick={(event) => openConfirmation('promote', user, event)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
                            >
                              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                              Promote to Admin
                            </button>
                          ) : revocable ? (
                            <button
                              type="button"
                              onClick={(event) => openConfirmation('revoke', user, event)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-800 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
                            >
                              <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                              Revoke Admin
                            </button>
                          ) : (
                            <span className="text-xs text-brand-muted">No action available</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <ul className="mt-5 space-y-3 md:hidden">
              {filteredUsers.map((user) => {
                const roleMeta = getRoleMetadata(user.role);
                const promotable = canPromoteToAdmin(currentRole, user);
                const revocable = canRevokeAdmin(currentRole, user);

                return (
                  <li key={user.id} className="rounded-xl border border-brand-border bg-brand-neutral/40 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-brand-text">{user.fullName}</p>
                        <p className="truncate text-xs text-brand-muted">{user.email}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${roleMeta.badgeClass}`}>
                        {roleMeta.shortLabel}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-brand-muted">
                      Joined {user.joinedAt} · Profile: {user.profileStatus}
                    </p>
                    <div className="mt-3">
                      {user.isProtectedSuperAdmin ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-muted ring-1 ring-brand-border">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          Protected role
                        </span>
                      ) : promotable ? (
                        <button
                          type="button"
                          onClick={(event) => openConfirmation('promote', user, event)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-green px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
                        >
                          <UserPlus className="h-4 w-4" aria-hidden="true" />
                          Promote to Admin
                        </button>
                      ) : revocable ? (
                        <button
                          type="button"
                          onClick={(event) => openConfirmation('revoke', user, event)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-800 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
                        >
                          <UserMinus className="h-4 w-4" aria-hidden="true" />
                          Revoke Admin
                        </button>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="role-policy-heading">
        <h2 id="role-policy-heading" className="text-base font-bold text-brand-text">
          Permanent GICOSA Role Governance Policy
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-brand-muted">
          <li>• Public registration always assigns <strong className="text-brand-text">MEMBER</strong> by default.</li>
          <li>• The initial <strong className="text-brand-text">SUPER_ADMIN</strong> will be initialized by an idempotent backend seed script reading credentials from secure environment variables.</li>
          <li>• Only <strong className="text-brand-text">SUPER_ADMIN</strong> may appoint or revoke <strong className="text-brand-text">ADMIN</strong> roles.</li>
          <li>• Ordinary <strong className="text-brand-text">ADMIN</strong> users cannot access this page, promote themselves, or alter any <strong className="text-brand-text">SUPER_ADMIN</strong> account.</li>
        </ul>
      </section>

      {pendingAction && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-confirm-title"
          aria-describedby="role-confirm-description"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated">
            <h2 id="role-confirm-title" className="text-xl font-bold text-brand-text">
              {pendingAction.type === 'promote'
                ? 'Confirm Admin Promotion'
                : 'Confirm Admin Revocation'}
            </h2>
            <p id="role-confirm-description" className="mt-2 text-sm leading-relaxed text-brand-muted">
              {pendingAction.type === 'promote' ? (
                <>
                  Promote <strong className="text-brand-text">{pendingAction.user.fullName}</strong> from{' '}
                  <strong className="text-brand-text">MEMBER</strong> to{' '}
                  <strong className="text-brand-green">ADMIN</strong> in this frontend demonstration?
                </>
              ) : (
                <>
                  Revoke the <strong className="text-brand-text">ADMIN</strong> role from{' '}
                  <strong className="text-brand-text">{pendingAction.user.fullName}</strong> and return them to{' '}
                  <strong className="text-brand-text">MEMBER</strong> in this frontend demonstration?
                </>
              )}
            </p>
            <p className="mt-4 rounded-xl border border-brand-yellow/70 bg-brand-pale-yellow px-3.5 py-2.5 text-xs leading-relaxed text-brand-black">
              This change is temporary and stored only in React state. Reloading the page resets all demo roles.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                ref={modalCancelRef}
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmAction}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 ${
                  pendingAction.type === 'promote'
                    ? 'bg-brand-green hover:bg-brand-dark-green focus-visible:ring-brand-green/25'
                    : 'bg-red-700 hover:bg-red-800 focus-visible:ring-red-200'
                }`}
              >
                {pendingAction.type === 'promote' ? 'Confirm Promotion' : 'Confirm Revocation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SuperAdminManagementPage;
