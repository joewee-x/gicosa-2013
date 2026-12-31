import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Eye,
  FlaskConical,
  Lock,
  RotateCcw,
  Search,
  UserCheck,
  UserMinus,
  Users,
  UserX,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import MemberStatusConfirmModal from '../../components/admin/MemberStatusConfirmModal.jsx';
import { ACCOUNT_STATUSES } from '../../data/adminMembers.js';
import { ROLES } from '../../data/roles.js';
import {
  computeAdminMemberStats,
  filterAdminMembers,
  getInitials,
  getMemberCompletionSummary,
  getMemberLocationOptions,
  getMemberSectorOptions,
} from '../../utils/adminMemberHelpers.js';

function statusPillClass(status) {
  return status === ACCOUNT_STATUSES.SUSPENDED
    ? 'border border-red-200 bg-red-50 text-red-800'
    : 'border border-brand-green/20 bg-brand-light-green text-brand-dark-green';
}

function AdminMembersPage() {
  useDocumentTitle('Member Management');
  const { adminMembers, setAdminMemberStatus } = useMemberProfile();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCompletion =
    searchParams.get('view') === 'incomplete' ? 'INCOMPLETE' : 'ALL';

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [completionFilter, setCompletionFilter] = useState(initialCompletion);
  const [locationFilter, setLocationFilter] = useState('ALL');
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [pendingStatusAction, setPendingStatusAction] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const previousViewParam = useRef(searchParams.get('view'));

  useEffect(() => {
    const view = searchParams.get('view');
    if (view === 'incomplete' && previousViewParam.current !== 'incomplete') {
      setCompletionFilter('INCOMPLETE');
    } else if (view !== 'incomplete' && previousViewParam.current === 'incomplete') {
      setCompletionFilter('ALL');
    }
    previousViewParam.current = view;
  }, [searchParams]);

  const stats = useMemo(() => computeAdminMemberStats(adminMembers), [adminMembers]);
  const locationOptions = useMemo(
    () => getMemberLocationOptions(adminMembers),
    [adminMembers],
  );
  const sectorOptions = useMemo(
    () => getMemberSectorOptions(adminMembers),
    [adminMembers],
  );

  const filteredMembers = useMemo(
    () =>
      filterAdminMembers(adminMembers, {
        search,
        status: statusFilter,
        completion: completionFilter,
        location: locationFilter,
        sector: sectorFilter,
      }),
    [adminMembers, search, statusFilter, completionFilter, locationFilter, sectorFilter],
  );

  const hasActiveFilters =
    search.trim() !== '' ||
    statusFilter !== 'ALL' ||
    completionFilter !== 'ALL' ||
    locationFilter !== 'ALL' ||
    sectorFilter !== 'ALL';

  function resetFilters() {
    setSearch('');
    setStatusFilter('ALL');
    setCompletionFilter('ALL');
    setLocationFilter('ALL');
    setSectorFilter('ALL');
    if (searchParams.has('view')) {
      searchParams.delete('view');
      setSearchParams(searchParams, { replace: true });
    }
  }

  function handleQuickIncompleteReview() {
    setCompletionFilter('INCOMPLETE');
    setSearchParams({ view: 'incomplete' }, { replace: true });
  }

  function handleConfirmStatus() {
    if (!pendingStatusAction) return;
    const result = setAdminMemberStatus(
      pendingStatusAction.member.id,
      pendingStatusAction.nextStatus,
    );
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPendingStatusAction(null);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
                {stats.total} Demo Records
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                Authorized Admin Demo
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Member Management
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Review fictional demonstration member records, inspect profile completion, perform simulated edits, and manage temporary account statuses.
            </p>
          </div>
          <button
            type="button"
            onClick={handleQuickIncompleteReview}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-4 py-3 text-sm font-bold text-brand-black transition hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Review Incomplete Profiles ({stats.incomplete})
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Member management statistics">
        {[
          {
            id: 'total',
            label: 'Total Members',
            value: stats.total,
            detail: 'Live demo dataset count',
            icon: Users,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'active',
            label: 'Active Members',
            value: stats.active,
            detail: `${stats.activePercent}% of demo roster`,
            icon: UserCheck,
            iconClass: 'bg-brand-light-green text-brand-green',
          },
          {
            id: 'incomplete',
            label: 'Incomplete Profiles',
            value: stats.incomplete,
            detail: `${stats.complete} complete profiles`,
            icon: AlertCircle,
            iconClass: 'bg-brand-pale-yellow text-brand-black',
          },
          {
            id: 'suspended',
            label: 'Suspended Members',
            value: stats.suspended,
            detail: 'Simulated status only',
            icon: UserX,
            iconClass: 'bg-red-50 text-red-700',
          },
        ].map(({ id, label, value, detail, icon: Icon, iconClass }) => (
          <article key={id} className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-muted">
                Live
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-brand-text">{value}</p>
            <h2 className="mt-1 text-sm font-semibold text-brand-text">{label}</h2>
            <p className="mt-1 text-xs text-brand-muted">{detail}</p>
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

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="member-filters-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="member-filters-heading" className="text-base font-bold text-brand-text">
              Search &amp; Filters
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted" aria-live="polite">
              Showing <strong className="text-brand-text">{filteredMembers.length}</strong> of{' '}
              <strong className="text-brand-text">{stats.total}</strong> fictional demo members
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2">
            <label htmlFor="admin-members-search" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Search members
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
              <input
                id="admin-members-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name, nickname, email, city, occupation, business..."
                className="w-full rounded-xl border border-brand-border bg-white py-2.5 pl-10 pr-3 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-members-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Account status
            </label>
            <select
              id="admin-members-status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All statuses</option>
              <option value={ACCOUNT_STATUSES.ACTIVE}>Active</option>
              <option value={ACCOUNT_STATUSES.SUSPENDED}>Suspended</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-members-completion" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Profile completion
            </label>
            <select
              id="admin-members-completion"
              value={completionFilter}
              onChange={(event) => {
                const value = event.target.value;
                setCompletionFilter(value);
                if (value !== 'INCOMPLETE' && searchParams.has('view')) {
                  searchParams.delete('view');
                  setSearchParams(searchParams, { replace: true });
                }
              }}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All profiles</option>
              <option value="COMPLETE">Complete</option>
              <option value="INCOMPLETE">Incomplete</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-members-location" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Location
            </label>
            <select
              id="admin-members-location"
              value={locationFilter}
              onChange={(event) => setLocationFilter(event.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All locations</option>
              <optgroup label="Cities">
                {locationOptions.cities.map((city) => (
                  <option key={`city-${city}`} value={city}>{city}</option>
                ))}
              </optgroup>
              <optgroup label="States">
                {locationOptions.states.map((state) => (
                  <option key={`state-${state}`} value={state}>{state}</option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label htmlFor="admin-members-sector" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Occupation sector
            </label>
            <select
              id="admin-members-sector"
              value={sectorFilter}
              onChange={(event) => setSectorFilter(event.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All sectors</option>
              {sectorOptions.map((sector) => (
                <option key={sector} value={sector}>{sector}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-label="Member records">
        {filteredMembers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand-border bg-brand-neutral p-10 text-center">
            <Users className="mx-auto h-8 w-8 text-brand-muted" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-brand-text">No matching members found</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Try adjusting your search query or clearing one or more active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                    <th className="pb-3 pr-4 font-semibold">Member</th>
                    <th className="pb-3 pr-4 font-semibold">Email (Admin)</th>
                    <th className="pb-3 pr-4 font-semibold">Location &amp; Occupation</th>
                    <th className="pb-3 pr-4 font-semibold">Registered</th>
                    <th className="pb-3 pr-4 font-semibold">Completion</th>
                    <th className="pb-3 pr-4 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filteredMembers.map((member) => {
                    const completion = getMemberCompletionSummary(member);
                    const isSuspended = member.accountStatus === ACCOUNT_STATUSES.SUSPENDED;
                    const isProtected = member.role === ROLES.SUPER_ADMIN;

                    return (
                      <tr key={member.id} className="hover:bg-brand-neutral/60">
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                            {member.photoPreview ? (
                              <img
                                src={member.photoPreview}
                                alt={`${member.fullName} profile`}
                                className="h-10 w-10 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light-green text-xs font-bold text-brand-green"
                                aria-hidden="true"
                              >
                                {getInitials(member.fullName)}
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-bold text-brand-text">{member.fullName}</p>
                              {member.nickname && (
                                <p className="text-xs text-brand-muted">“{member.nickname}”</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-xs text-brand-muted">{member.email}</td>
                        <td className="py-4 pr-4">
                          <p className="text-xs font-semibold text-brand-text">
                            {member.occupation || 'Not supplied'}
                          </p>
                          <p className="text-xs text-brand-muted">
                            {[member.city, member.stateCountry?.split(',')[0]].filter(Boolean).join(', ') || 'Location missing'}
                          </p>
                        </td>
                        <td className="py-4 pr-4 text-xs font-medium text-brand-muted whitespace-nowrap">
                          {member.registeredAt}
                        </td>
                        <td className="py-4 pr-4">
                          <div className="w-28">
                            <div className="flex items-center justify-between text-[11px] font-semibold">
                              <span className={completion.isComplete ? 'text-brand-dark-green' : 'text-brand-black'}>
                                {completion.statusLabel}
                              </span>
                              <span className="text-brand-muted">{completion.percentage}%</span>
                            </div>
                            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-brand-neutral">
                              <div
                                className={`h-full rounded-full ${completion.isComplete ? 'bg-brand-green' : 'bg-brand-yellow'}`}
                                style={{ width: `${completion.percentage}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-4 pr-4">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusPillClass(member.accountStatus)}`}>
                            {isSuspended ? 'Suspended' : 'Active'}
                          </span>
                        </td>
                        <td className="py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              to={`/admin/members/${member.id}`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-green bg-white px-3 py-1.5 text-xs font-bold text-brand-green transition hover:bg-brand-light-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              {completion.isComplete ? 'View' : 'Review'}
                            </Link>
                            {isProtected ? (
                              <span
                                className="inline-flex items-center gap-1 rounded-xl bg-brand-neutral px-2.5 py-1.5 text-[11px] font-semibold text-brand-muted"
                                title="Primary SUPER_ADMIN account cannot be suspended"
                              >
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                Protected
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingStatusAction({
                                    member,
                                    nextStatus: isSuspended
                                      ? ACCOUNT_STATUSES.ACTIVE
                                      : ACCOUNT_STATUSES.SUSPENDED,
                                  })
                                }
                                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 ${
                                  isSuspended
                                    ? 'bg-brand-green text-white hover:bg-brand-dark-green focus-visible:ring-brand-green/25'
                                    : 'border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 focus-visible:ring-red-200'
                                }`}
                              >
                                {isSuspended ? (
                                  <>
                                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                    Reactivate
                                  </>
                                ) : (
                                  <>
                                    <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                                    Suspend
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <ul className="space-y-3 lg:hidden">
              {filteredMembers.map((member) => {
                const completion = getMemberCompletionSummary(member);
                const isSuspended = member.accountStatus === ACCOUNT_STATUSES.SUSPENDED;
                const isProtected = member.role === ROLES.SUPER_ADMIN;

                return (
                  <li
                    key={member.id}
                    className="rounded-2xl border border-brand-border bg-brand-neutral/40 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light-green text-sm font-bold text-brand-green"
                          aria-hidden="true"
                        >
                          {getInitials(member.fullName)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-brand-text">{member.fullName}</p>
                          <p className="truncate text-xs text-brand-muted">{member.email}</p>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusPillClass(member.accountStatus)}`}>
                        {isSuspended ? 'Suspended' : 'Active'}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-brand-muted">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wide">Occupation</span>
                        <span className="font-medium text-brand-text">{member.occupation || 'Not supplied'}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wide">Location</span>
                        <span className="font-medium text-brand-text">
                          {[member.city, member.stateCountry?.split(',')[0]].filter(Boolean).join(', ') || 'Missing'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-brand-text">
                          Profile: {completion.statusLabel}
                        </span>
                        <span className="text-brand-muted">{completion.percentage}% · Joined {member.registeredAt}</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white">
                        <div
                          className={`h-full rounded-full ${completion.isComplete ? 'bg-brand-green' : 'bg-brand-yellow'}`}
                          style={{ width: `${completion.percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        to={`/admin/members/${member.id}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand-green bg-white px-3 py-2 text-xs font-bold text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        {completion.isComplete ? 'View details' : 'Review profile'}
                      </Link>
                      {isProtected ? (
                        <span className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-brand-muted ring-1 ring-brand-border">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          Protected
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setPendingStatusAction({
                              member,
                              nextStatus: isSuspended
                                ? ACCOUNT_STATUSES.ACTIVE
                                : ACCOUNT_STATUSES.SUSPENDED,
                            })
                          }
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-4 ${
                            isSuspended
                              ? 'bg-brand-green text-white focus-visible:ring-brand-green/25'
                              : 'border border-red-200 bg-red-50 text-red-800 focus-visible:ring-red-200'
                          }`}
                        >
                          {isSuspended ? (
                            <>
                              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              Reactivate
                            </>
                          ) : (
                            <>
                              <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                              Suspend
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <MemberStatusConfirmModal
        member={pendingStatusAction?.member || null}
        nextStatus={pendingStatusAction?.nextStatus || null}
        onCancel={() => setPendingStatusAction(null)}
        onConfirm={handleConfirmStatus}
      />
    </div>
  );
}

export default AdminMembersPage;
