import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  Save,
  ShieldCheck,
  X,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import ContentConfirmModal from '../../components/admin/ContentConfirmModal.jsx';
import { COMMUNICATION_CHANNELS } from '../../data/communications.js';
import { validateAdminSettings } from '../../utils/adminSettingsHelpers.js';

const TABS = [
  { id: 'general', label: 'General' },
  { id: 'platform', label: 'Platform Preferences' },
  { id: 'membership', label: 'Membership Settings' },
  { id: 'activity', label: 'Admin Activity' },
];

function fieldClasses(hasError) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:ring-4 ${
    hasError
      ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200'
      : 'border-brand-border focus-visible:border-brand-green focus-visible:ring-brand-green/20'
  }`;
}

function AdminSettingsPage() {
  useDocumentTitle('Admin Settings');
  const {
    adminSettings,
    adminActivity,
    updateAdminSettings,
    resetAdminSettings,
  } = useMemberProfile();

  const [activeTab, setActiveTab] = useState('general');
  const [draft, setDraft] = useState(adminSettings);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [activityFilter, setActivityFilter] = useState('ALL');
  const formRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    setDraft(adminSettings);
  }, [adminSettings]);

  const activityCategories = Array.from(
    new Set(adminActivity.map((item) => item.category)),
  ).sort();
  const filteredActivity =
    activityFilter === 'ALL'
      ? adminActivity
      : adminActivity.filter((item) => item.category === activityFilter);

  function handleTabKeyDown(event, index) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = TABS.length - 1;
    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  }

  function handleChange(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
    setFeedback(null);
  }

  function handleSave(event) {
    event.preventDefault();
    const nextErrors = validateAdminSettings(draft);
    setErrors(nextErrors);
    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      if (
        [
          'associationName',
          'associationAbbreviation',
          'associationSetLabel',
          'contactEmail',
          'website',
        ].includes(firstKey)
      ) {
        setActiveTab('general');
      } else if (firstKey === 'defaultChannel') {
        setActiveTab('platform');
      } else if (firstKey === 'defaultDirectoryVisibility') {
        setActiveTab('membership');
      }
      setFeedback({
        kind: 'error',
        message: 'Please fix the highlighted validation issues before saving.',
      });
      setTimeout(() => {
        formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus();
      }, 80);
      return;
    }

    const result = updateAdminSettings(draft);
    setErrors(result.ok ? {} : result.errors || {});
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
  }

  function handleConfirmReset() {
    const result = resetAdminSettings();
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setErrors({});
    setConfirmResetOpen(false);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Demonstration Settings (Not Persisted)
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Admin Settings
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Manage demonstration association metadata, default communication preferences, membership defaults, and review live administrative activity. Changes reset on full reload.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:border-red-300 hover:text-red-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset to Defaults
          </button>
        </div>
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
            className="shrink-0 rounded-lg p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Admin settings sections">
        {TABS.map((tab, index) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`settings-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`settings-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 sm:text-sm ${
                active
                  ? 'bg-brand-dark-green text-white'
                  : 'border border-brand-border bg-white text-brand-muted hover:border-brand-green hover:text-brand-green'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'activity' ? (
        <section
          id="settings-panel-activity"
          role="tabpanel"
          aria-labelledby="settings-tab-activity"
          className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-brand-green" aria-hidden="true" />
              <h2 id="settings-activity-heading" className="text-lg font-bold text-brand-text">
                Administrative Activity Log
              </h2>
            </div>
            <span className="rounded-full bg-brand-pale-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-black">
              Live Demo Feed
            </span>
          </div>
          <p className="mt-1 text-xs text-brand-muted">
            Shared with the Administrator Overview feed. Tracks simulated edits, broadcasts, CSV exports, settings updates, and role changes during this session.
          </p>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="activity-category-filter" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Filter by activity category
              </label>
              <select
                id="activity-category-filter"
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value)}
                className="rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-semibold text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                <option value="ALL">All categories</option>
                {activityCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <p className="text-xs text-brand-muted" aria-live="polite">
              Showing {filteredActivity.length} of {adminActivity.length} entries
            </p>
          </div>
          {filteredActivity.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed border-brand-border bg-brand-neutral p-6 text-center text-xs text-brand-muted">
              No activity entries recorded for this category in the current session.
            </p>
          ) : (
          <ul className="mt-5 space-y-3">
            {filteredActivity.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1 rounded-xl border border-brand-border bg-brand-neutral/40 p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-brand-green ring-1 ring-brand-green/20">
                      {item.category}
                    </span>
                    <p className="text-sm font-bold text-brand-text">{item.title}</p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-brand-muted">
                  {item.timestamp}
                </span>
              </li>
            ))}
          </ul>
          )}
        </section>
      ) : (
        <form
          ref={formRef}
          id={`settings-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`settings-tab-${activeTab}`}
          onSubmit={handleSave}
          noValidate
          className="space-y-6 rounded-2xl border border-brand-border bg-white p-5 sm:p-7"
        >
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-brand-text">General Association Settings</h2>
                <p className="mt-1 text-xs text-brand-muted">
                  Placeholder association metadata only. Replace with confirmed official GICOSA details when supplied.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="set-name" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Association name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="set-name"
                    name="associationName"
                    type="text"
                    value={draft.associationName}
                    onChange={(e) => handleChange('associationName', e.target.value)}
                    aria-invalid={Boolean(errors.associationName)}
                    className={fieldClasses(Boolean(errors.associationName))}
                  />
                  {errors.associationName && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.associationName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="set-abbr" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Abbreviation <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="set-abbr"
                    name="associationAbbreviation"
                    type="text"
                    value={draft.associationAbbreviation}
                    onChange={(e) => handleChange('associationAbbreviation', e.target.value)}
                    aria-invalid={Boolean(errors.associationAbbreviation)}
                    className={fieldClasses(Boolean(errors.associationAbbreviation))}
                  />
                  {errors.associationAbbreviation && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.associationAbbreviation}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="set-email" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Contact email (placeholder) <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="set-email"
                    name="contactEmail"
                    type="email"
                    value={draft.contactEmail}
                    onChange={(e) => handleChange('contactEmail', e.target.value)}
                    aria-invalid={Boolean(errors.contactEmail)}
                    className={fieldClasses(Boolean(errors.contactEmail))}
                  />
                  {errors.contactEmail && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.contactEmail}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="set-website" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Website URL (placeholder)
                  </label>
                  <input
                    id="set-website"
                    name="website"
                    type="url"
                    value={draft.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                    aria-invalid={Boolean(errors.website)}
                    className={fieldClasses(Boolean(errors.website))}
                  />
                  {errors.website && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.website}</p>
                  )}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="set-set-label" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Set / cohort label (placeholder)
                  </label>
                  <input
                    id="set-set-label"
                    name="associationSetLabel"
                    type="text"
                    value={draft.associationSetLabel}
                    onChange={(e) => handleChange('associationSetLabel', e.target.value)}
                    className={fieldClasses(false)}
                  />
                </div>
                <div>
                  <label htmlFor="set-location" className="mb-1.5 block text-xs font-semibold text-brand-text">
                    Location (placeholder)
                  </label>
                  <input
                    id="set-location"
                    name="location"
                    type="text"
                    value={draft.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className={fieldClasses(false)}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="set-desc" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Association description
                </label>
                <textarea
                  id="set-desc"
                  name="description"
                  rows={3}
                  value={draft.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className={fieldClasses(false)}
                />
              </div>
            </div>
          )}

          {activeTab === 'platform' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-brand-text">Platform Preferences</h2>
                <p className="mt-1 text-xs text-brand-muted">
                  Defaults applied inside the simulated Communications Centre. Channel notification toggles are platform default flags only and do not overwrite a member&apos;s saved preferences.
                </p>
              </div>
              <div className="max-w-md">
                <label htmlFor="set-channel" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Default communication channel
                </label>
                <select
                  id="set-channel"
                  name="defaultChannel"
                  value={draft.defaultChannel}
                  onChange={(e) => handleChange('defaultChannel', e.target.value)}
                  className={fieldClasses(Boolean(errors.defaultChannel))}
                >
                  {COMMUNICATION_CHANNELS.map((ch) => (
                    <option key={ch.id} value={ch.id}>{ch.label}</option>
                  ))}
                </select>
                {errors.defaultChannel && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.defaultChannel}</p>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { key: 'defaultNotifyInApp', label: 'Default in-app flag for new demo preferences' },
                  { key: 'defaultNotifyEmail', label: 'Default email flag (simulation only)' },
                  { key: 'defaultNotifyWhatsapp', label: 'Default WhatsApp flag (simulation only)' },
                  { key: 'defaultNotifySms', label: 'Default SMS flag (simulation only)' },
                  { key: 'compactTables', label: 'Use compact spacing in Communications table' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-brand-border p-3.5 text-sm font-medium text-brand-text hover:border-brand-green/40"
                  >
                    <input
                      type="checkbox"
                      name={item.key}
                      checked={Boolean(draft[item.key])}
                      onChange={(e) => handleChange(item.key, e.target.checked)}
                      className="h-4.5 w-4.5 shrink-0 accent-brand-green"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'membership' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-brand-text">Membership Settings</h2>
                <p className="mt-1 text-xs text-brand-muted">
                  Simulated onboarding and privacy defaults. Public registration always assigns the MEMBER role by default; role elevation remains restricted to SUPER_ADMIN.
                </p>
              </div>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4">
                  <input
                    type="checkbox"
                    name="registrationOpen"
                    checked={Boolean(draft.registrationOpen)}
                    onChange={(e) => handleChange('registrationOpen', e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-brand-green"
                  />
                  <span>
                    <span className="block text-sm font-bold text-brand-text">
                      Registration intake policy flag (demo)
                    </span>
                    <span className="mt-0.5 block text-xs text-brand-muted">
                      Informational policy flag only — the frontend /register page stays open for demo testing, assigns MEMBER by default, and never creates real accounts.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4">
                  <input
                    type="checkbox"
                    name="profileCompletionReminders"
                    checked={Boolean(draft.profileCompletionReminders)}
                    onChange={(e) => handleChange('profileCompletionReminders', e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-brand-green"
                  />
                  <span>
                    <span className="block text-sm font-bold text-brand-text">
                      Profile completion reminders (demo)
                    </span>
                    <span className="mt-0.5 block text-xs text-brand-muted">
                      Simulated policy flag for prompting members to populate missing fields.
                    </span>
                  </span>
                </label>
              </div>

              <div className="max-w-md">
                <label htmlFor="set-dir-vis" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Default member directory visibility
                </label>
                <select
                  id="set-dir-vis"
                  name="defaultDirectoryVisibility"
                  value={draft.defaultDirectoryVisibility}
                  onChange={(e) => handleChange('defaultDirectoryVisibility', e.target.value)}
                  className={fieldClasses(Boolean(errors.defaultDirectoryVisibility))}
                >
                  <option value="private">Private (hidden by default)</option>
                  <option value="basic">Basic directory (name, city, occupation)</option>
                  <option value="extended">Extended directory (skills &amp; services; no contact info)</option>
                </select>
                <p className="mt-1.5 text-[11px] text-brand-muted">
                  Policy default for future demo profiles only; existing member visibility choices are unchanged.
                </p>
                {errors.defaultDirectoryVisibility && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.defaultDirectoryVisibility}</p>
                )}
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-brand-yellow/80 bg-brand-pale-yellow p-4 text-xs leading-relaxed text-brand-black">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Privacy &amp; Role Safety:</strong> Private contact details (email, phone, WhatsApp, date of birth) are never exposed in directory projections regardless of this setting. Only <strong>SUPER_ADMIN</strong> may appoint or revoke ADMIN roles inside Super Admin Management.
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="rounded-xl border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral"
            >
              Reset to Defaults
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Save Settings (Demo)
            </button>
          </div>
        </form>
      )}

      <ContentConfirmModal
        open={confirmResetOpen}
        title="Reset Settings to Defaults?"
        description="Restore all demonstration general, platform, and membership settings back to their initial default values?"
        confirmLabel="Confirm Reset"
        tone="warning"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}

export default AdminSettingsPage;
