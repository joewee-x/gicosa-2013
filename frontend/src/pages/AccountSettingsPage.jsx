import { useRef, useState } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';

const PRIVACY_OPTIONS = [
  {
    id: 'private',
    title: 'Private',
    description: 'Only designated set executives can access relevant profile information within the simulated platform.',
  },
  {
    id: 'basic',
    title: 'Basic directory',
    description: 'Allow the name, current location and occupation to appear in a future member directory.',
  },
  {
    id: 'extended',
    title: 'Extended directory',
    description: 'Allow additional professional information, skills and services to appear. Contact information remains private.',
  },
];

function PasswordField({ id, label, value, onChange, error, visible, onToggle, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-brand-text">{label}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-14 text-base outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${error ? 'border-red-700' : 'border-brand-border focus-visible:border-brand-green'}`}
        />
        <button
          type="button"
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-pressed={visible}
          onClick={onToggle}
          className="absolute inset-y-0 right-1 flex h-11 w-11 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-light-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          {visible ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-800">{error}</p>}
    </div>
  );
}

function AccountSettingsPage() {
  useDocumentTitle('Account Settings | GICOSA');
  const { profile, setProfile, notifications, setNotifications } = useMemberProfile();
  const formRef = useRef(null);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordStatus, setPasswordStatus] = useState('');
  const [visibility, setVisibility] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  const [privacyStatus, setPrivacyStatus] = useState('');

  function handlePasswordChange(event) {
    const { name, value } = event.target;
    setPasswords((current) => ({ ...current, [name]: value }));
    setPasswordErrors((current) => ({ ...current, [name]: undefined }));
    setPasswordStatus('');
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!passwords.currentPassword) nextErrors.currentPassword = 'Enter the current password for this demo.';
    if (!passwords.newPassword) nextErrors.newPassword = 'Enter a new password.';
    else if (passwords.newPassword.length < 8) nextErrors.newPassword = 'Use at least 8 characters.';
    if (!passwords.confirmPassword) nextErrors.confirmPassword = 'Confirm the new password.';
    else if (passwords.confirmPassword !== passwords.newPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPasswordStatus('Demo password change successful. No credential was changed or stored.');
  }

  function choosePrivacy(option) {
    setProfile((current) => ({ ...current, visibility: option }));
    setPrivacyStatus('Directory visibility preference updated for this demo.');
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow-label">Account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Account settings</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-muted">
          These controls are demonstrations until backend authentication is implemented.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3" aria-label="Account summary">
        <article className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center gap-2 text-brand-green"><Mail className="h-5 w-5" aria-hidden="true" /><p className="text-xs font-bold uppercase tracking-wider">Email</p></div>
          <p className="mt-3 break-all font-bold">{profile.email}</p>
        </article>
        <article className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center gap-2 text-brand-green"><ShieldCheck className="h-5 w-5" aria-hidden="true" /><p className="text-xs font-bold uppercase tracking-wider">Membership</p></div>
          <p className="mt-3 font-bold">Demo member</p>
          <p className="mt-1 text-sm text-brand-muted">Not an official approval</p>
        </article>
        <article className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center gap-2 text-brand-green"><LockKeyhole className="h-5 w-5" aria-hidden="true" /><p className="text-xs font-bold uppercase tracking-wider">Security</p></div>
          <p className="mt-3 font-bold">Frontend demo</p>
          <p className="mt-1 text-sm text-brand-muted">No credentials stored</p>
        </article>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7" aria-labelledby="password-heading">
          <h2 id="password-heading" className="text-xl font-bold">Change password</h2>
          <p className="mt-2 text-sm text-brand-muted">A demo-only interface. Passwords are never changed or persisted.</p>
          <form ref={formRef} noValidate onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
            <PasswordField
              id="currentPassword"
              label="Current password"
              value={passwords.currentPassword}
              onChange={handlePasswordChange}
              error={passwordErrors.currentPassword}
              visible={visibility.currentPassword}
              onToggle={() => setVisibility((current) => ({ ...current, currentPassword: !current.currentPassword }))}
              autoComplete="current-password"
            />
            <PasswordField
              id="newPassword"
              label="New password"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              error={passwordErrors.newPassword}
              visible={visibility.newPassword}
              onToggle={() => setVisibility((current) => ({ ...current, newPassword: !current.newPassword }))}
              autoComplete="new-password"
            />
            <PasswordField
              id="confirmPassword"
              label="Confirm new password"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              error={passwordErrors.confirmPassword}
              visible={visibility.confirmPassword}
              onToggle={() => setVisibility((current) => ({ ...current, confirmPassword: !current.confirmPassword }))}
              autoComplete="new-password"
            />
            {passwordStatus && (
              <p role="status" className="rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">
                {passwordStatus}
              </p>
            )}
            <button type="submit" className="btn btn-primary w-full rounded-xl px-5 py-3 text-sm">
              Update demo password
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7" aria-labelledby="notifications-heading">
          <h2 id="notifications-heading" className="text-xl font-bold">Notification preferences</h2>
          <p className="mt-2 text-sm text-brand-muted">Basic frontend preferences for the simulated member portal.</p>
          <div className="mt-5 space-y-3">
            {[
              { id: 'opportunities', label: 'Opportunities and mentorship', description: 'Demo alerts for opportunities and support.' },
              { id: 'communityUpdates', label: 'Community updates', description: 'Demo alerts for set news and announcements.' },
            ].map((item) => (
              <label key={item.id} className="flex items-start gap-3 rounded-xl border border-brand-border p-4">
                <input
                  type="checkbox"
                  checked={notifications[item.id]}
                  onChange={(event) => setNotifications((current) => ({ ...current, [item.id]: event.target.checked }))}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                />
                <span>
                  <span className="block text-sm font-bold">{item.label}</span>
                  <span className="mt-1 block text-sm text-brand-muted">{item.description}</span>
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7" aria-labelledby="privacy-heading">
        <div>
          <h2 id="privacy-heading" className="text-xl font-bold">Directory visibility preferences</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-muted">
            These settings are simulated until backend implementation. Email, phone numbers and date of birth remain private by default.
          </p>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {PRIVACY_OPTIONS.map((option) => {
            const selected = profile.visibility === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => choosePrivacy(option.id)}
                aria-pressed={selected}
                className={`rounded-2xl border p-5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                  selected ? 'border-brand-green bg-brand-light-green' : 'border-brand-border bg-white hover:border-brand-green/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold">{option.title}</p>
                  <span className={`h-4 w-4 rounded-full border-2 ${selected ? 'border-brand-green bg-brand-green ring-4 ring-white' : 'border-brand-border bg-white'}`} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">{option.description}</p>
              </button>
            );
          })}
        </div>
        {privacyStatus && (
          <p role="status" className="mt-5 rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">
            {privacyStatus}
          </p>
        )}
      </section>
    </div>
  );
}

export default AccountSettingsPage;
