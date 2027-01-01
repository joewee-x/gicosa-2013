import {
  Bell,
  BellRing,
  BriefcaseBusiness,
  ChevronDown,
  CalendarDays,
  ContactRound,
  Handshake,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Menu,
  Megaphone,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import BrandLink from '../navigation/BrandLink.jsx';
import DemoRoleSwitcher from '../auth/DemoRoleSwitcher.jsx';
import { useMemberProfile } from '../member/MemberProfileContext.jsx';
import { canAccessAdminPortal, getRoleMetadata } from '../../utils/roleAccess.js';
import { countUnreadNotifications, getViewerSectors } from '../../utils/communicationHelpers.js';
import { PROFILE_SECTION_OPTIONS } from '../../data/memberProfile.js';
import { getSectionCompletion } from '../../utils/profileCompletion.js';

const PRIMARY_DASHBOARD_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/directory', label: 'Member Directory', icon: ContactRound, end: true },
  { to: '/dashboard/skills', label: 'My Skills', icon: Sparkles, end: true },
  { to: '/dashboard/businesses', label: 'My Business', icon: BriefcaseBusiness, end: true },
  { to: '/dashboard/services', label: 'Services Offered', icon: BriefcaseBusiness, end: true },
  { to: '/dashboard/events', label: 'Events', icon: CalendarDays, end: false },
];

const SECONDARY_DASHBOARD_LINKS = [
  { to: '/dashboard/profile', label: 'My profile', icon: UserRound, end: false },
  { to: '/dashboard/settings', label: 'Account settings', icon: Settings, end: true },
  { to: '/dashboard/settings/notifications', label: 'Notification Preferences', icon: BellRing, end: true },
  { to: '/dashboard/opportunities', label: 'Opportunities needed', icon: Handshake, end: true },
  { to: '/dashboard/mentorship', label: 'Mentorship', icon: UsersRound, end: true },
  { to: '/dashboard/community', label: 'Community support', icon: HeartHandshake, end: true },
  { to: '/dashboard/announcements', label: 'Announcements', icon: Megaphone, end: false },
  { to: '/dashboard/notifications', label: 'Notifications', icon: Bell, end: true, badge: 'unread' },
];

function ProfileSectionMobileMenu({ profile }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const sectionParam = location.pathname.startsWith('/dashboard/profile/')
    ? location.pathname.split('/dashboard/profile/')[1].split('/')[0]
    : 'personal';
  const activeSection = PROFILE_SECTION_OPTIONS.some((item) => item.id === sectionParam)
    ? sectionParam
    : 'personal';
  const activeOption = PROFILE_SECTION_OPTIONS.find((item) => item.id === activeSection);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <div className="px-4 py-3 lg:hidden">
      <button
        type="button"
        aria-label={`Profile section menu. Current section: ${activeOption.label}`}
        aria-expanded={open}
        aria-controls="profile-section-mobile-menu"
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-brand-border bg-white px-4 py-3 text-left shadow-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        <span className="flex min-w-0 items-center gap-3">
          <Menu className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted">Profile section</span>
            <span className="mt-0.5 block truncate text-sm font-bold text-brand-text">{activeOption.label}</span>
          </span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-brand-green transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <nav
          id="profile-section-mobile-menu"
          className="mt-2 rounded-2xl border border-brand-border bg-white p-2 shadow-card"
          aria-label="Profile sections"
        >
          {PROFILE_SECTION_OPTIONS.map((item) => {
            const itemCompletion = getSectionCompletion(profile, item.id);
            const selected = item.id === activeSection;
            return (
              <Link
                key={item.id}
                to={`/dashboard/profile/${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={selected ? 'page' : undefined}
                className={`mb-1 flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                  selected ? 'bg-brand-light-green' : 'hover:bg-brand-neutral'
                }`}
              >
                <span>
                  <span className={`block text-sm font-bold ${selected ? 'text-brand-green' : 'text-brand-text'}`}>
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs text-brand-muted">{itemCompletion.percentage}% complete</span>
                </span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}

function DashboardLayout() {
  const { profile, currentRole, memberNotifications, adminMembers } = useMemberProfile();
  const location = useLocation();
  const isProfileRoute = location.pathname === '/dashboard/profile' ||
    location.pathname.startsWith('/dashboard/profile/');
  const showAdminLink = canAccessAdminPortal(currentRole);
  const roleMeta = getRoleMetadata(currentRole);
  const unreadCount = countUnreadNotifications(
    memberNotifications,
    currentRole,
    profile,
    getViewerSectors(profile, adminMembers),
  );

  return (
    <div className="min-h-screen bg-brand-neutral text-brand-text">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 overflow-y-auto border-r border-brand-border bg-white px-5 py-6 lg:flex lg:flex-col">
        <BrandLink inverse />
        <nav className="mt-8 space-y-1.5" aria-label="Member dashboard">
          {PRIMARY_DASHBOARD_LINKS.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                  isActive
                    ? 'bg-brand-light-green text-brand-green'
                    : 'text-brand-muted hover:bg-brand-neutral hover:text-brand-green'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {label}
              </span>
              {badge === 'unread' && unreadCount > 0 && (
                <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-brand-green px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          ))}

          <div className="mt-5 border-t border-brand-border pt-4" role="group" aria-labelledby="dashboard-tools-heading">
            <p
              id="dashboard-tools-heading"
              className="mb-2 px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-muted"
            >
              Member tools
            </p>
            {SECONDARY_DASHBOARD_LINKS.map(({ to, label, icon: Icon, end, badge }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `mt-1 flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                    isActive
                      ? 'bg-brand-light-green text-brand-green'
                      : 'text-brand-muted hover:bg-brand-neutral hover:text-brand-green'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {label}
                </span>
                {badge === 'unread' && unreadCount > 0 && (
                  <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-brand-green px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          {showAdminLink && (
            <div className="mt-6 border-t border-brand-border pt-5" role="group" aria-labelledby="sidebar-admin-heading">
              <p
                id="sidebar-admin-heading"
                className="px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-muted"
              >
                Administration
              </p>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `mt-2 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                    isActive
                      ? 'bg-brand-dark-green text-white'
                      : 'border border-brand-green/25 bg-brand-light-green text-brand-dark-green hover:bg-brand-green hover:text-white'
                  }`
                }
              >
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                Admin Dashboard
              </NavLink>
            </div>
          )}
        </nav>

        <div className="mt-auto space-y-3 pt-6">
          <DemoRoleSwitcher idPrefix="sidebar-demo-role" />

          <div className="rounded-2xl border border-brand-border bg-brand-neutral p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-green">
                Demo account
              </p>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${roleMeta.badgeClass}`}>
                {roleMeta.shortLabel}
              </span>
            </div>
            <p className="mt-2 truncate text-sm font-semibold">{profile.fullName}</p>
            <p className="mt-0.5 truncate text-xs text-brand-muted">Simulated membership</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-brand-border bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="lg:hidden">
              <BrandLink inverse />
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <p className="text-sm font-semibold text-brand-muted">Member portal</p>
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${roleMeta.badgeClass}`}>
                {roleMeta.shortLabel}
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="lg:hidden">
                <DemoRoleSwitcher compact idPrefix="header-demo-role" />
              </div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border px-3 py-2 text-sm font-semibold text-brand-muted hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Exit demo</span>
              </Link>
            </div>
          </div>
        </header>

        {isProfileRoute ? (
          <div className="sticky top-[64px] z-20 border-b border-brand-border bg-white lg:hidden">
            <ProfileSectionMobileMenu profile={profile} />
          </div>
        ) : (
          <nav className="sticky top-[64px] z-20 border-b border-brand-border bg-white px-4 lg:hidden" aria-label="Member dashboard mobile">
            <div className="flex gap-2 overflow-x-auto py-2">
              {PRIMARY_DASHBOARD_LINKS.map(({ to, label, icon: Icon, end, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                      isActive ? 'bg-brand-light-green text-brand-green' : 'text-brand-muted'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                  {badge === 'unread' && unreadCount > 0 && (
                    <span className="rounded-full bg-brand-green px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </NavLink>
              ))}

              {showAdminLink && (
                <NavLink
                  to="/admin"
                  className="flex shrink-0 items-center gap-2 rounded-full border border-brand-green/30 bg-brand-dark-green px-3 py-2 text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                >
                  <ShieldCheck className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                  Admin Dashboard
                </NavLink>
              )}
            </div>
          </nav>
        )}

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
