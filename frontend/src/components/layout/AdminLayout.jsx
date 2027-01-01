import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  CalendarDays,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import BrandLink from '../navigation/BrandLink.jsx';
import { useMemberProfile } from '../member/MemberProfileContext.jsx';
import { canAccessSuperAdminManagement, getRoleMetadata } from '../../utils/roleAccess.js';
import { ADMIN_DEMO_NOTIFICATIONS } from '../../data/adminDashboard.js';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/members', label: 'Members', icon: Users, end: false },
  { to: '/admin/events', label: 'Events', icon: CalendarDays, end: false },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone, end: false },
  { to: '/admin/communications', label: 'Communications', icon: MessageSquare, end: false },
  { to: '/admin/reports', label: 'Reports & Insights', icon: BarChart3, end: false },
  { to: '/admin/settings', label: 'Settings', icon: Settings, end: false },
];

const ROUTE_TITLES = {
  '/admin': 'Admin Overview',
  '/admin/members': 'Members Management',
  '/admin/events': 'Events Management',
  '/admin/announcements': 'Announcements Management',
  '/admin/communications': 'Communications Centre',
  '/admin/reports': 'Reports & Insights',
  '/admin/settings': 'Admin Settings',
  '/admin/executives': 'Executive Management',
  '/admin/super-admin': 'Super Admin Management',
};

function initialsFor(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function AdminSidebarContent({ profile, roleMeta, showSuperAdmin, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-1">
        <BrandLink />
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
          Admin Portal
        </span>
      </div>

      <nav className="mt-7 flex-1 space-y-6 overflow-y-auto pr-1" aria-label="Administrator portal">
        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
            Administration
          </p>
          <ul className="mt-2 space-y-1">
            {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end, future }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40 ${
                      isActive
                        ? 'bg-brand-yellow text-brand-black shadow-sm'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    {label}
                  </span>
                  {future && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide opacity-60">
                      Soon
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {showSuperAdmin && (
          <div>
            <p className="px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow/90">
              Super Admin
            </p>
            <ul className="mt-2 space-y-1">
              <li>
                <NavLink
                  to="/admin/executives"
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40 ${
                      isActive
                        ? 'bg-brand-yellow text-brand-black shadow-sm'
                        : 'bg-white/5 text-white hover:bg-white/15'
                    }`
                  }
                >
                  <Users className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>Executive Management</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/super-admin"
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40 ${
                      isActive
                        ? 'bg-brand-yellow text-brand-black shadow-sm'
                        : 'bg-white/5 text-white hover:bg-white/15'
                    }`
                  }
                >
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>Super Admin Management</span>
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </nav>

      <div className="mt-5 space-y-3 border-t border-white/15 pt-4">
        <Link
          to="/dashboard"
          onClick={onNavigate}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Back to Member Dashboard
        </Link>

        <div className="rounded-2xl bg-black/20 p-3.5">
          <div className="flex items-center gap-3">
            {profile.photoPreview ? (
              <img
                src={profile.photoPreview}
                alt={`${profile.fullName} profile`}
                className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-white/25"
              />
            ) : (
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-xs font-bold text-brand-black"
                aria-hidden="true"
              >
                {initialsFor(profile.fullName)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{profile.fullName}</p>
              <p className="truncate text-[11px] text-white/65">{profile.email}</p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${roleMeta.darkBadgeClass}`}>
              {roleMeta.shortLabel}
            </span>
            <span className="text-[10px] text-white/55">Demo identity</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminLayout() {
  const { profile, currentRole } = useMemberProfile();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notifRef = useRef(null);
  const menuButtonRef = useRef(null);

  const roleMeta = getRoleMetadata(currentRole);
  const showSuperAdmin = canAccessSuperAdminManagement(currentRole);
  const pageTitle = location.pathname.startsWith('/admin/members/')
    ? 'Member Profile Review'
    : ROUTE_TITLES[location.pathname] || 'Administrator Portal';
  const unreadCount = ADMIN_DEMO_NOTIFICATIONS.filter((n) => n.unread).length;

  useEffect(() => {
    setMobileMenuOpen(false);
    setNotificationsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!notificationsOpen) return undefined;

    function handleOutsideClick(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [notificationsOpen]);

  return (
    <div className="min-h-screen bg-brand-neutral text-brand-text">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 bg-brand-dark-green px-5 py-6 text-white lg:block">
        <AdminSidebarContent
          profile={profile}
          roleMeta={roleMeta}
          showSuperAdmin={showSuperAdmin}
        />
      </aside>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Administrator navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-brand-dark-green px-5 py-6 text-white shadow-card-elevated">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close administrator menu"
              className="absolute right-4 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <AdminSidebarContent
              profile={profile}
              roleMeta={roleMeta}
              showSuperAdmin={showSuperAdmin}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-brand-border bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open administrator menu"
                aria-expanded={mobileMenuOpen}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold uppercase tracking-[0.18em] text-brand-green">
                  GICOSA Administration
                </p>
                <p className="truncate text-base font-bold text-brand-text sm:text-lg">
                  {pageTitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((open) => !open)}
                  aria-label={`Notifications preview (${unreadCount} unread sample items)`}
                  aria-expanded={notificationsOpen}
                  aria-controls="admin-notifications-popover"
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-white text-brand-muted transition hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                >
                  <Bell className="h-4.5 w-4.5" aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span
                      className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-green ring-2 ring-white"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {notificationsOpen && (
                  <div
                    id="admin-notifications-popover"
                    className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-brand-border bg-white p-4 shadow-card"
                    role="region"
                    aria-label="Administrator notifications preview"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-brand-text">Notifications</p>
                      <span className="rounded-full bg-brand-pale-yellow px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-text">
                        Sample Data
                      </span>
                    </div>
                    <ul className="mt-3 divide-y divide-brand-border">
                      {ADMIN_DEMO_NOTIFICATIONS.map((item) => (
                        <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                          <div className="flex items-start gap-2">
                            {item.unread && (
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-brand-text">{item.title}</p>
                              <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">{item.message}</p>
                              <p className="mt-1 text-[11px] text-brand-muted/80">{item.time}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-brand-border pt-3 text-[11px] font-bold">
                      <Link
                        to="/dashboard/notifications"
                        className="text-brand-green hover:underline"
                      >
                        Open Notification Centre
                      </Link>
                      <Link
                        to="/admin/communications"
                        className="text-brand-green hover:underline"
                      >
                        Communications Centre
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden items-center gap-2 rounded-xl border border-brand-border bg-brand-neutral px-3 py-1.5 md:flex">
                <span className="max-w-[140px] truncate text-xs font-semibold text-brand-text">
                  {profile.fullName}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${roleMeta.badgeClass}`}>
                  {roleMeta.shortLabel}
                </span>
              </div>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-green bg-brand-light-green px-3 py-2 text-xs font-bold text-brand-dark-green transition hover:bg-brand-green hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 sm:px-3.5 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Back to Member Dashboard</span>
                <span className="sm:hidden">Member</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
