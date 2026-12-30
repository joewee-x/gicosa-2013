import {
  BriefcaseBusiness,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Handshake,
  Settings,
  Sparkles,
  UserRound,
  UsersRound,
  ContactRound,
} from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import BrandLink from '../navigation/BrandLink.jsx';

const DASHBOARD_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/profile', label: 'My profile', icon: UserRound, end: false },
  { to: '/dashboard/settings', label: 'Account settings', icon: Settings, end: true },
  { to: '/dashboard/skills', label: 'My skills', icon: Sparkles, end: false },
  { to: '/dashboard/services', label: 'Services offered', icon: BriefcaseBusiness, end: true },
  { to: '/dashboard/businesses', label: 'My business', icon: BriefcaseBusiness, end: true },
  { to: '/dashboard/opportunities', label: 'Opportunities needed', icon: Handshake, end: true },
  { to: '/dashboard/mentorship', label: 'Mentorship', icon: UsersRound, end: true },
  { to: '/dashboard/community', label: 'Community support', icon: HeartHandshake, end: true },
  { to: '/dashboard/directory', label: 'Member Directory', icon: ContactRound, end: true },
];

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-brand-neutral text-brand-text">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-brand-border bg-white px-5 py-6 lg:flex lg:flex-col">
        <BrandLink inverse />
        <nav className="mt-10 space-y-2" aria-label="Member dashboard">
          {DASHBOARD_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                  isActive
                    ? 'bg-brand-light-green text-brand-green'
                    : 'text-brand-muted hover:bg-brand-neutral hover:text-brand-green'
                }`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-brand-border bg-brand-neutral p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Demo member</p>
          <p className="mt-2 text-sm font-semibold">Adaeze Okafor</p>
          <p className="mt-1 text-xs text-brand-muted">Simulated membership</p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-brand-border bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <div className="lg:hidden">
              <BrandLink inverse />
            </div>
            <p className="hidden text-sm font-semibold text-brand-muted lg:block">Member portal</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-brand-border px-3 py-2 text-sm font-semibold text-brand-muted hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Exit demo</span>
            </Link>
          </div>
        </header>

        <nav className="border-b border-brand-border bg-white px-4 lg:hidden" aria-label="Member dashboard mobile">
          <div className="flex gap-2 overflow-x-auto py-2">
            {DASHBOARD_LINKS.map(({ to, label, icon: Icon, end }) => (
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
              </NavLink>
            ))}
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
