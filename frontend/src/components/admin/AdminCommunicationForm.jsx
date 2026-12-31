import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CalendarClock, Eye, Send, X } from 'lucide-react';
import {
  COMMUNICATION_AUDIENCES,
  COMMUNICATION_CATEGORIES,
  COMMUNICATION_CHANNELS,
  COMMUNICATION_PRIORITIES,
  COMMUNICATION_PRIORITY_OPTIONS,
} from '../../data/communications.js';
import {
  calculateAudienceCount,
  getAudienceSectors,
  validateCommunicationForm,
} from '../../utils/communicationHelpers.js';

function fieldClasses(hasError) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:ring-4 ${
    hasError
      ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200'
      : 'border-brand-border focus-visible:border-brand-green focus-visible:ring-brand-green/20'
  }`;
}

function AdminCommunicationForm({
  initialMessage = null,
  defaultChannel = 'IN_APP',
  adminMembers = [],
  onSaveDraft,
  onSchedule,
  onPreview,
  onPreviewSend,
  onCancel,
}) {
  const isEditing = Boolean(initialMessage);
  const sectors = getAudienceSectors(adminMembers);

  const buildInitial = () =>
    initialMessage
      ? {
          title: initialMessage.title || '',
          body: initialMessage.body || '',
          category: initialMessage.category || COMMUNICATION_CATEGORIES[0],
          priority: initialMessage.priority || COMMUNICATION_PRIORITIES.NORMAL,
          audience: initialMessage.audience || 'ALL_MEMBERS',
          audienceGroup: initialMessage.audienceGroup || '',
          channel: initialMessage.channel || defaultChannel,
          scheduledFor: initialMessage.scheduledFor || '',
        }
      : {
          title: '',
          body: '',
          category: COMMUNICATION_CATEGORIES[0],
          priority: COMMUNICATION_PRIORITIES.NORMAL,
          audience: 'ALL_MEMBERS',
          audienceGroup: sectors[0] || '',
          channel: defaultChannel,
          scheduledFor: '',
        };

  const [formData, setFormData] = useState(buildInitial);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    setFormData(buildInitial());
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage, defaultChannel]);

  const estimatedRecipients = calculateAudienceCount(
    formData.audience,
    formData.audienceGroup,
    adminMembers,
  );

  function handleChange(field, value) {
    setFormData((current) => {
      const next = { ...current, [field]: value };
      if (field === 'audience' && value === 'BY_SECTOR' && !next.audienceGroup) {
        next.audienceGroup = sectors[0] || '';
      }
      return next;
    });
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function validate(requireSchedule = false) {
    const nextErrors = validateCommunicationForm(formData, { requireSchedule, sectors });
    setErrors(nextErrors);
    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus();
      return false;
    }
    return true;
  }

  const errorEntries = Object.entries(errors);

  return (
    <section
      aria-labelledby="comm-form-heading"
      className="rounded-3xl border border-brand-green/30 bg-white p-5 shadow-card sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-green">
            {isEditing ? 'Edit Draft Message' : 'New Simulated Communication'}
          </p>
          <h2 id="comm-form-heading" className="mt-1 text-xl font-bold text-brand-text">
            {isEditing ? `Editing Draft: ${initialMessage.title}` : 'Compose Message'}
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Simulation only: no real emails, SMS, or WhatsApp messages are sent. Private member contact details are not exposed here.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close message form"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-muted hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>

      {errorEntries.length > 0 && (
        <div role="alert" className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Please review {errorEntries.length} validation{' '}
            {errorEntries.length === 1 ? 'issue' : 'issues'}:
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {errorEntries.map(([key, msg]) => (
              <li key={key}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault();
          if (validate(false)) onSaveDraft(formData);
        }}
        noValidate
        className="mt-6 space-y-5"
      >
        <div>
          <label htmlFor="comm-title" className="mb-1.5 block text-xs font-semibold text-brand-text">
            Message subject / title <span className="text-red-700">*</span>
          </label>
          <input
            id="comm-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'comm-title-error' : undefined}
            placeholder="e.g., Sample Welfare Check-In Notice (Demo)"
            className={fieldClasses(Boolean(errors.title))}
          />
          {errors.title && (
            <p id="comm-title-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.title}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="comm-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category <span className="text-red-700">*</span>
            </label>
            <select
              id="comm-category"
              name="category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className={fieldClasses(Boolean(errors.category))}
            >
              {COMMUNICATION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="comm-priority" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Priority <span className="text-red-700">*</span>
            </label>
            <select
              id="comm-priority"
              name="priority"
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              className={fieldClasses(Boolean(errors.priority))}
            >
              {COMMUNICATION_PRIORITY_OPTIONS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="comm-channel" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Delivery channel <span className="text-red-700">*</span>
            </label>
            <select
              id="comm-channel"
              name="channel"
              value={formData.channel}
              onChange={(e) => handleChange('channel', e.target.value)}
              className={fieldClasses(Boolean(errors.channel))}
            >
              {COMMUNICATION_CHANNELS.map((ch) => (
                <option key={ch.id} value={ch.id}>{ch.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="comm-audience" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Recipient audience <span className="text-red-700">*</span>
            </label>
            <select
              id="comm-audience"
              name="audience"
              value={formData.audience}
              onChange={(e) => handleChange('audience', e.target.value)}
              className={fieldClasses(Boolean(errors.audience))}
            >
              {COMMUNICATION_AUDIENCES.map((aud) => (
                <option key={aud.id} value={aud.id}>{aud.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {formData.audience === 'BY_SECTOR' ? (
            <div>
              <label htmlFor="comm-sector" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Target occupation sector <span className="text-red-700">*</span>
              </label>
              <select
                id="comm-sector"
                name="audienceGroup"
                value={formData.audienceGroup}
                onChange={(e) => handleChange('audienceGroup', e.target.value)}
                aria-invalid={Boolean(errors.audienceGroup)}
                className={fieldClasses(Boolean(errors.audienceGroup))}
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
              <p className="mt-1.5 text-[11px] font-semibold text-brand-dark-green">
                Estimated recipients: {estimatedRecipients} active demo records
              </p>
              <p className="mt-1 text-[11px] text-brand-muted">
                Targets active roster records in this sector; notifications are delivered to viewers whose profile matches the sector.
              </p>
              {errors.audienceGroup && (
                <p className="mt-1 text-xs font-medium text-red-700">{errors.audienceGroup}</p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-brand-green/20 bg-brand-light-green px-4 py-3 text-xs text-brand-dark-green">
              <p className="font-bold">Estimated recipients: {estimatedRecipients} demo records</p>
              <p className="mt-0.5 opacity-85">
                {COMMUNICATION_AUDIENCES.find((a) => a.id === formData.audience)?.description}
              </p>
            </div>
          )}

          <div>
            <label htmlFor="comm-schedule" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Schedule date &amp; time (optional for draft)
            </label>
            <input
              id="comm-schedule"
              name="scheduledFor"
              type="datetime-local"
              value={formData.scheduledFor}
              onChange={(e) => handleChange('scheduledFor', e.target.value)}
              aria-invalid={Boolean(errors.scheduledFor)}
              aria-describedby={errors.scheduledFor ? 'comm-schedule-error' : undefined}
              className={fieldClasses(Boolean(errors.scheduledFor))}
            />
            {errors.scheduledFor && (
              <p id="comm-schedule-error" className="mt-1 text-xs font-medium text-red-700">
                {errors.scheduledFor}
              </p>
            )}
          </div>
        </div>

        {formData.audience === 'BY_SECTOR' && (
          <div className="rounded-xl border border-brand-green/20 bg-brand-light-green px-4 py-2.5 text-xs font-semibold text-brand-dark-green">
            Estimated recipients in {formData.audienceGroup || 'selected sector'}: {estimatedRecipients} active demo records
          </div>
        )}

        <div>
          <label htmlFor="comm-body" className="mb-1.5 block text-xs font-semibold text-brand-text">
            Message body <span className="text-red-700">*</span>
          </label>
          <textarea
            id="comm-body"
            name="body"
            rows={5}
            value={formData.body}
            onChange={(e) => handleChange('body', e.target.value)}
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? 'comm-body-error' : undefined}
            placeholder="Write the demonstration message body..."
            className={fieldClasses(Boolean(errors.body))}
          />
          {errors.body && (
            <p id="comm-body-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.body}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-brand-border pt-5 sm:flex-row sm:flex-wrap sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl border border-brand-green bg-brand-light-green px-4 py-2.5 text-sm font-bold text-brand-dark-green hover:bg-brand-green/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            {isEditing ? 'Save Draft Changes' : 'Save as Draft'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (validate(true)) onSchedule(formData);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-yellow bg-brand-pale-yellow px-4 py-2.5 text-sm font-bold text-brand-black hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/50"
          >
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            Schedule (Simulate)
          </button>
          <button
            type="button"
            onClick={() => {
              if (validate(false)) onPreview?.(formData);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-bold text-brand-text hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => {
              if (validate(false)) onPreviewSend(formData);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            {isEditing ? <Send className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            Preview &amp; Send (Simulate)
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminCommunicationForm;
