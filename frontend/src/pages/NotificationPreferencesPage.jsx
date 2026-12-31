import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  Save,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import {
  NOTIFICATION_PREFERENCE_CATEGORIES,
  NOTIFICATION_PREFERENCE_CHANNELS,
} from '../data/notifications.js';

function NotificationPreferencesPage() {
  useDocumentTitle('Notification Preferences');
  const { notificationPreferences, updateNotificationPreferences } =
    useMemberProfile();

  const [draft, setDraft] = useState(notificationPreferences);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setDraft(notificationPreferences);
  }, [notificationPreferences]);

  function toggleChannel(id) {
    setDraft((current) => ({
      ...current,
      channels: {
        ...current.channels,
        [id]: !current.channels[id],
      },
    }));
    setFeedback('');
  }

  function toggleCategory(id) {
    setDraft((current) => ({
      ...current,
      categories: {
        ...current.categories,
        [id]: !current.categories[id],
      },
    }));
    setFeedback('');
  }

  function handleSave(event) {
    event.preventDefault();
    const result = updateNotificationPreferences(draft);
    if (result.ok) setFeedback(result.message);
  }

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard/settings"
        className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Account settings
      </Link>

      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
          <FlaskConical className="h-3 w-3" aria-hidden="true" />
          Frontend Demonstration Only
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
          Notification Preferences
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
          Configure how you would prefer to receive GICOSA updates. These settings are stored in temporary React state and do not control any real email, WhatsApp, SMS, or push notification service.
        </p>
      </section>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start justify-between gap-3 rounded-2xl border border-brand-green/25 bg-brand-light-green px-4 py-3.5 text-sm font-medium text-brand-dark-green"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback('')}
            aria-label="Dismiss message"
            className="shrink-0 rounded-lg p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="pref-channels-heading">
          <h2 id="pref-channels-heading" className="text-lg font-bold text-brand-text">
            Delivery Channels
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Choose simulated delivery channels. No external messaging services are connected.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {NOTIFICATION_PREFERENCE_CHANNELS.map((ch) => (
              <label
                key={ch.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4 transition hover:border-brand-green/40"
              >
                <input
                  type="checkbox"
                  name={`channel-${ch.id}`}
                  checked={Boolean(draft.channels[ch.id])}
                  onChange={() => toggleChannel(ch.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                />
                <span>
                  <span className="block text-sm font-bold text-brand-text">{ch.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-brand-muted">
                    {ch.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="pref-categories-heading">
          <h2 id="pref-categories-heading" className="text-lg font-bold text-brand-text">
            Notification Categories
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Select which demonstration update categories matter most to you.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {NOTIFICATION_PREFERENCE_CATEGORIES.map((cat) => (
              <label
                key={cat.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4 transition hover:border-brand-green/40"
              >
                <input
                  type="checkbox"
                  name={`category-${cat.id}`}
                  checked={Boolean(draft.categories[cat.id])}
                  onChange={() => toggleCategory(cat.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
                />
                <span>
                  <span className="block text-sm font-bold text-brand-text">{cat.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-brand-muted">
                    {cat.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/dashboard/notifications"
            className="inline-flex items-center justify-center rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-text hover:bg-brand-neutral"
          >
            View Notifications
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save Preferences (Demo)
          </button>
        </div>
      </form>
    </div>
  );
}

export default NotificationPreferencesPage;
