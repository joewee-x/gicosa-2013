import {
  Bell,
  BellRing,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  MapPin,
  Megaphone,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  ContactRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { calculateProfileCompletion } from '../utils/profileCompletion.js';
import { getRoleShortLabel } from '../utils/roleAccess.js';

const QUICK_ACCESS = [
  { title: 'My profile', description: 'View and edit member information', to: '/dashboard/profile', icon: UserRound },
  { title: 'Personal information', description: 'Name, contacts and birthday', to: '/dashboard/profile/personal', icon: UserRound },
  { title: 'Location', description: 'City, hometown and LGA', to: '/dashboard/profile/location', icon: MapPin },
  { title: 'Career and occupation', description: 'Employment and workplace', to: '/dashboard/profile/career', icon: BriefcaseBusiness },
  { title: 'Education', description: 'Institution and qualification', to: '/dashboard/profile/education', icon: GraduationCap },
  { title: 'My skills', description: 'Skills and professional experience', to: '/dashboard/skills', icon: Sparkles },
  { title: 'Services offered', description: 'Manage professional services', to: '/dashboard/services', icon: BriefcaseBusiness },
  { title: 'My business', description: 'Maintain demonstration business profiles', to: '/dashboard/businesses', icon: BriefcaseBusiness },
  { title: 'Opportunities needed', description: 'Support requests and opportunities', to: '/dashboard/opportunities', icon: UsersRound },
  { title: 'Mentorship', description: 'Offer or request mentorship', to: '/dashboard/mentorship', icon: UsersRound },
  { title: 'Community support', description: 'Contribute and support fellow members', to: '/dashboard/community', icon: UsersRound },
  { title: 'Member Directory', description: 'Discover visible demo member profiles', to: '/dashboard/directory', icon: ContactRound },
  { title: 'Events', description: 'Browse upcoming and past demo events', to: '/dashboard/events', icon: CalendarDays },
  { title: 'Announcements', description: 'Read published demo notices and updates', to: '/dashboard/announcements', icon: Megaphone },
  { title: 'Notifications', description: 'View unread alerts and updates', to: '/dashboard/notifications', icon: Bell },
  { title: 'Notification preferences', description: 'Manage simulated channels and categories', to: '/dashboard/settings/notifications', icon: BellRing },
  { title: 'Account settings', description: 'Security, notifications and privacy', to: '/dashboard/settings', icon: Settings },
];

function initialsFor(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function DashboardPage() {
  useDocumentTitle('Member Dashboard');
  const {
    profile, currentRole, skills, services, businesses, supportRequests, mentorship,
  } = useMemberProfile();
  const completion = calculateProfileCompletion(profile);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card">
        <div className="bg-brand-dark-green px-5 py-6 text-white sm:px-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {profile.photoPreview ? (
                <img
                  src={profile.photoPreview}
                  alt={`${profile.fullName} profile`}
                  className="h-16 w-16 rounded-full object-cover ring-4 ring-white/20"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow text-xl font-bold text-brand-black ring-4 ring-white/20">
                  {initialsFor(profile.fullName)}
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-brand-light-green">Welcome back</p>
                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{profile.fullName}</h1>
                {profile.nickname && (
                  <p className="mt-1 text-sm text-white/75">Known as {profile.nickname}</p>
                )}
              </div>
            </div>
            <Link
              to="/dashboard/profile"
              className="btn btn-secondary shrink-0 rounded-xl px-5 py-3 text-sm"
            >
              View my profile
            </Link>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80">
            This is your simulated GICOSA member portal. Keep your profile current so fellow set members and future platform features can understand how to connect with you.
          </p>
        </div>

        <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-brand-text">Profile completion</p>
                <p className="mt-1 text-sm text-brand-muted">Complete important information before optional details.</p>
              </div>
              <span className="text-2xl font-bold text-brand-green">{completion.percentage}%</span>
            </div>
            <div
              className="mt-4 h-3 overflow-hidden rounded-full bg-brand-light-green"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={completion.percentage}
            >
              <div className="h-full rounded-full bg-brand-green transition-[width]" style={{ width: `${completion.percentage}%` }} />
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              {completion.importantCompleted} of {completion.importantTotal} important fields populated
            </p>
          </div>
          <Link
            to="/dashboard/profile"
            className="btn btn-primary w-full rounded-xl px-5 py-3 text-sm lg:w-auto"
          >
            Complete profile
          </Link>
        </div>
      </section>

      <section aria-labelledby="quick-access-title">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="quick-access-title" className="text-xl font-bold">Quick access</h2>
          <p className="hidden text-sm text-brand-muted sm:block">Manage your member information</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {QUICK_ACCESS.map(({ title, description, to, icon: Icon, preview }) => (
            <Link
              key={title}
              to={to}
              className="group rounded-2xl border border-brand-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-green/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light-green text-brand-green">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {preview && (
                  <span className="rounded-full bg-brand-pale-yellow px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-text">
                    Preview
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-bold group-hover:text-brand-green">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Community profile summary">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { label: 'Skills', value: skills.length, detail: 'professional skills', to: '/dashboard/skills' },
            { label: 'Services', value: services.length, detail: 'services offered', to: '/dashboard/services' },
            { label: 'Businesses', value: businesses.length, detail: 'demonstration profiles', to: '/dashboard/businesses' },
            { label: 'Active requests', value: supportRequests.filter((request) => request.active).length, detail: 'opportunities needed', to: '/dashboard/opportunities' },
            { label: 'Mentorship', value: mentorship.offered ? 'Offering' : 'Not offering', detail: mentorship.needed ? 'Mentor also needed' : 'Demo availability', to: '/dashboard/mentorship' },
          ].map((item) => (
            <Link key={item.label} to={item.to} className="rounded-2xl border border-brand-border bg-white p-4 hover:border-brand-green/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{item.label}</p>
              <p className="mt-3 text-2xl font-bold text-brand-green">{item.value}</p>
              <p className="mt-1 text-xs text-brand-muted">{item.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3" aria-label="Membership overview">
        {[
          { label: 'Membership status', value: `Demo (${getRoleShortLabel(currentRole)})`, detail: 'Not a verified approval', icon: ShieldCheck },
          { label: 'Profile status', value: `${completion.percentage}% complete`, detail: 'Updated in this demo', icon: UserRound },
          { label: 'Directory option', value: profile.visibility === 'private' ? 'Private' : profile.visibility === 'extended' ? 'Extended' : 'Basic', detail: 'Simulated preference', icon: UsersRound },
        ].map(({ label, value, detail, icon: Icon }) => (
          <article key={label} className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{label}</p>
            </div>
            <p className="mt-4 text-lg font-bold">{value}</p>
            <p className="mt-1 text-sm text-brand-muted">{detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default DashboardPage;
