import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Megaphone,
  MessageSquare,
  Settings,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import {
  ADMIN_DEMO_NOTIFICATIONS,
  ADMIN_QUICK_ACTIONS,
} from '../../data/adminDashboard.js';
import { ROLES } from '../../data/roles.js';
import { canAccessSuperAdminManagement, getRoleMetadata } from '../../utils/roleAccess.js';
import {
  computeAdminMemberStats,
  getMemberCompletionSummary,
} from '../../utils/adminMemberHelpers.js';
import { computeEventStats } from '../../utils/eventHelpers.js';
import { computeAnnouncementStats } from '../../utils/announcementHelpers.js';

const STAT_ICONS = {
  'total-members': Users,
  'active-members': UserCheck,
  'incomplete-profiles': AlertCircle,
  'new-registrations': UserPlus,
  'completed-profiles': CheckCircle2,
};

const QUICK_ACTION_ICONS = {
  'manage-executives': Users,
  'view-members': Users,
  'incomplete-profiles': ClipboardCheck,
  'manage-announcements': Megaphone,
  'manage-events': CalendarDays,
  'manage-communications': MessageSquare,
  'view-reports': BarChart3,
  'admin-settings': Settings,
};

const ACTIVITY_ICONS = {
  registration: UserPlus,
  profile: Users,
  announcement: Megaphone,
  event: CalendarDays,
  communication: MessageSquare,
  settings: Settings,
  report: BarChart3,
  review: ClipboardCheck,
  role: ShieldCheck,
  status: AlertCircle,
};

function statusBadgeClass(status) {
  if (status === 'Complete') {
    return 'bg-brand-light-green text-brand-dark-green border border-brand-green/20';
  }
  return 'bg-brand-pale-yellow text-brand-black border border-brand-yellow/80';
}

function AdminOverviewPage() {
  useDocumentTitle('Admin Dashboard Overview');
  const {
    profile,
    currentRole,
    adminUsers,
    adminMembers,
    adminActivity,
    events,
    announcements,
  } = useMemberProfile();
  const roleMeta = getRoleMetadata(currentRole);
  const showSuperAdmin = canAccessSuperAdminManagement(currentRole);

  const memberStats = computeAdminMemberStats(adminMembers);
  const eventStats = computeEventStats(events);
  const announcementStats = computeAnnouncementStats(announcements);
  const liveStats = [
    {
      id: 'total-members',
      label: 'Total Registered Members',
      value: memberStats.total,
      detail: 'Live fictional demo roster',
      accent: 'green',
    },
    {
      id: 'active-members',
      label: 'Active Members',
      value: memberStats.active,
      detail: `${memberStats.suspended} suspended (demo)`,
      accent: 'green',
    },
    {
      id: 'incomplete-profiles',
      label: 'Incomplete Profiles',
      value: memberStats.incomplete,
      detail: 'Needs profile follow-up',
      accent: 'yellow',
    },
    {
      id: 'new-registrations',
      label: 'New Registrations',
      value: memberStats.recentCount,
      detail: 'Past 30 days (demo)',
      accent: 'green',
    },
    {
      id: 'completed-profiles',
      label: 'Completed Profiles',
      value: memberStats.complete,
      detail: `${memberStats.completePercent}% of demo roster`,
      accent: 'green',
    },
  ];

  const completedPct = memberStats.completePercent;
  const incompletePct = 100 - completedPct;
  const activePct = memberStats.activePercent;

  const recentRegistrations = [...adminMembers]
    .sort((a, b) => b.registeredAt.localeCompare(a.registeredAt))
    .slice(0, 5)
    .map((member) => {
      const completion = getMemberCompletionSummary(member);
      return {
        id: member.id,
        fullName: member.fullName,
        location: [member.city, member.stateCountry?.split(',')[0]].filter(Boolean).join(', '),
        registeredAt: member.registeredAt,
        completionStatus: completion.statusLabel,
        completionPercent: completion.percentage,
      };
    });

  const roleCounts = {
    [ROLES.MEMBER]: adminUsers.filter((user) => user.role === ROLES.MEMBER).length,
    [ROLES.ADMIN]: adminUsers.filter((user) => user.role === ROLES.ADMIN).length,
    [ROLES.SUPER_ADMIN]: adminUsers.filter((user) => user.role === ROLES.SUPER_ADMIN).length,
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${roleMeta.badgeClass}`}>
                {roleMeta.shortLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                Sample Demonstration Data
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Administrator Overview
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Welcome, {profile.fullName}. All metrics, registrations, notifications, and activity entries shown here are fictional demonstration figures — not real GICOSA membership statistics.
            </p>
          </div>
          {showSuperAdmin && (
            <Link
              to="/admin/super-admin"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Super Admin Management
            </Link>
          )}
        </div>
      </section>

      <section aria-label="Sample membership statistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {liveStats.map((stat) => {
            const Icon = STAT_ICONS[stat.id] || Users;
            const iconBg =
              stat.accent === 'yellow'
                ? 'bg-brand-pale-yellow text-brand-black'
                : 'bg-brand-light-green text-brand-green';
            return (
              <article
                key={stat.id}
                className="rounded-2xl border border-brand-border bg-white p-5 transition hover:border-brand-green/35"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-brand-neutral px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-muted">
                    Demo
                  </span>
                </div>
                <p className="mt-4 text-3xl font-bold tracking-tight text-brand-text">
                  {stat.value}
                </p>
                <h2 className="mt-1 text-sm font-semibold text-brand-text">{stat.label}</h2>
                <p className="mt-1 text-xs text-brand-muted">{stat.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section
          className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
          aria-labelledby="membership-overview-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="membership-overview-heading" className="text-lg font-bold text-brand-text">
                Membership Overview
              </h2>
              <p className="mt-0.5 text-xs text-brand-muted">
                Visual summary based on {memberStats.total} fictional demo profiles
              </p>
            </div>
            <span className="rounded-full bg-brand-pale-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-black">
              Sample Breakdown
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold text-brand-text">Profile Completion Split</span>
                <span className="text-xs font-medium text-brand-muted">
                  {completedPct}% complete / {incompletePct}% incomplete
                </span>
              </div>
              <div
                className="mt-2.5 flex h-4 overflow-hidden rounded-full bg-brand-neutral"
                role="img"
                aria-label={`${completedPct} percent completed profiles and ${incompletePct} percent incomplete profiles`}
              >
                <div
                  className="bg-brand-green transition-[width]"
                  style={{ width: `${completedPct}%` }}
                />
                <div
                  className="bg-brand-yellow transition-[width]"
                  style={{ width: `${incompletePct}%` }}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-4 text-xs text-brand-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-green" aria-hidden="true" />
                  Completed ({memberStats.complete})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow" aria-hidden="true" />
                  Incomplete ({memberStats.incomplete})
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold text-brand-text">Active Accounts</span>
                <span className="font-bold text-brand-green">{activePct}%</span>
              </div>
              <div
                className="mt-2 h-3 overflow-hidden rounded-full bg-brand-light-green"
                role="progressbar"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={activePct}
                aria-label="Sample active members percentage"
              >
                <div
                  className="h-full rounded-full bg-brand-green"
                  style={{ width: `${activePct}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-brand-muted">
                {memberStats.active} active, {memberStats.suspended} suspended (fictional demo roster)
              </p>
            </div>

            <div className="border-t border-brand-border pt-4">
              <p className="text-sm font-semibold text-brand-text">
                Demo Role Distribution ({adminUsers.length} managed demo accounts)
              </p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-brand-border bg-brand-neutral p-3 text-center">
                  <p className="text-xl font-bold text-brand-text">{roleCounts[ROLES.MEMBER]}</p>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    Member
                  </p>
                </div>
                <div className="rounded-xl border border-brand-green/20 bg-brand-light-green p-3 text-center">
                  <p className="text-xl font-bold text-brand-dark-green">{roleCounts[ROLES.ADMIN]}</p>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-dark-green">
                    Admin
                  </p>
                </div>
                <div className="rounded-xl border border-brand-yellow bg-brand-pale-yellow p-3 text-center">
                  <p className="text-xl font-bold text-brand-black">{roleCounts[ROLES.SUPER_ADMIN]}</p>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-black">
                    Super Admin
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
          aria-labelledby="quick-actions-heading"
        >
          <h2 id="quick-actions-heading" className="text-lg font-bold text-brand-text">
            Quick Actions
          </h2>
          <p className="mt-0.5 text-xs text-brand-muted">
            Shortcuts to Member Management, Content, Communications, Reports, and Settings
          </p>
          <div className="mt-4 grid gap-3">
            {ADMIN_QUICK_ACTIONS.map((action) => {
              const Icon = QUICK_ACTION_ICONS[action.id] || ArrowRight;
              const isAvailable = action.status === 'Available';
              return (
                <Link
                  key={action.id}
                  to={action.to}
                  className="group flex items-start gap-3.5 rounded-xl border border-brand-border bg-white p-3.5 transition hover:border-brand-green/45 hover:bg-brand-light-green/35 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light-green text-brand-green">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-brand-text group-hover:text-brand-green">
                        {action.title}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          isAvailable
                            ? 'bg-brand-light-green text-brand-dark-green'
                            : 'bg-brand-neutral text-brand-muted'
                        }`}
                      >
                        {action.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                      {action.id === 'manage-events'
                        ? `${eventStats.published} published, ${eventStats.draft} draft, ${eventStats.completed} completed (demo)`
                        : action.id === 'manage-announcements'
                          ? `${announcementStats.published} published, ${announcementStats.draft} draft, ${announcementStats.archived} archived (demo)`
                          : action.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section
          className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
          aria-labelledby="recent-registrations-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="recent-registrations-heading" className="text-lg font-bold text-brand-text">
                Recent Registrations
              </h2>
              <p className="mt-0.5 text-xs text-brand-muted">
                Fictional demo members for layout preview
              </p>
            </div>
            <Link
              to="/admin/members"
              className="text-xs font-bold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              Manage members →
            </Link>
          </div>

          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-brand-border text-xs uppercase tracking-wider text-brand-muted">
                  <th className="pb-3 pr-4 font-semibold">Member</th>
                  <th className="pb-3 pr-4 font-semibold">Registration Date</th>
                  <th className="pb-3 font-semibold">Profile Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {recentRegistrations.map((member) => (
                  <tr key={member.id} className="hover:bg-brand-neutral/70">
                    <td className="py-3.5 pr-4">
                      <Link
                        to={`/admin/members/${member.id}`}
                        className="font-semibold text-brand-text hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                      >
                        {member.fullName}
                      </Link>
                      <p className="text-xs text-brand-muted">{member.location} · Demo</p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-medium text-brand-muted">
                      {member.registeredAt}
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusBadgeClass(member.completionStatus)}`}>
                          {member.completionStatus}
                        </span>
                        <span className="text-xs font-semibold text-brand-muted">
                          {member.completionPercent}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-3 md:hidden">
            {recentRegistrations.map((member) => (
              <li
                key={member.id}
                className="rounded-xl border border-brand-border bg-brand-neutral/50 p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/admin/members/${member.id}`}
                      className="text-sm font-bold text-brand-text hover:text-brand-green"
                    >
                      {member.fullName}
                    </Link>
                    <p className="text-xs text-brand-muted">{member.location} · Demo</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusBadgeClass(member.completionStatus)}`}>
                    {member.completionStatus}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs text-brand-muted">
                  <span>Registered {member.registeredAt}</span>
                  <span className="font-semibold text-brand-text">{member.completionPercent}%</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6">
          <section
            className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
            aria-labelledby="admin-activity-heading"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-brand-green" aria-hidden="true" />
                <h2 id="admin-activity-heading" className="text-lg font-bold text-brand-text">
                  Recent Activity
                </h2>
              </div>
              <span className="rounded-full bg-brand-pale-yellow px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-black">
                Demo Feed
              </span>
            </div>
            <ul className="mt-4 space-y-3">
              {adminActivity.slice(0, 6).map((item) => {
                const Icon = ACTIVITY_ICONS[item.category] || Activity;
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 rounded-xl border border-brand-border/80 bg-brand-neutral/40 p-3"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light-green text-brand-green">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-brand-text">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                        {item.description}
                      </p>
                      <p className="mt-1 text-[11px] text-brand-muted/80">{item.timestamp}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
            aria-labelledby="admin-notifications-heading"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="h-4.5 w-4.5 text-brand-green" aria-hidden="true" />
                <h2 id="admin-notifications-heading" className="text-lg font-bold text-brand-text">
                  Notifications Preview
                </h2>
              </div>
              <span className="text-[11px] font-semibold text-brand-muted">Mock items</span>
            </div>
            <ul className="mt-4 divide-y divide-brand-border">
              {ADMIN_DEMO_NOTIFICATIONS.map((item) => (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        item.unread ? 'bg-brand-green' : 'bg-brand-border'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-text">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">{item.message}</p>
                      <p className="mt-1 text-[11px] text-brand-muted/80">{item.time}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminOverviewPage;
