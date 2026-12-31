import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENT_PRIORITIES,
  ANNOUNCEMENT_PRIORITY_OPTIONS,
  ANNOUNCEMENT_STATUSES,
} from '../../data/announcements.js';
import { validateAnnouncementForm } from '../../utils/announcementHelpers.js';

const EMPTY_FORM = {
  title: '',
  summary: '',
  content: '',
  category: ANNOUNCEMENT_CATEGORIES[0],
  priority: ANNOUNCEMENT_PRIORITIES.NORMAL,
  publishedAt: new Date().toISOString().slice(0, 10),
};

function fieldClasses(hasError) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:ring-4 ${
    hasError
      ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200'
      : 'border-brand-border focus-visible:border-brand-green focus-visible:ring-brand-green/20'
  }`;
}

function AdminAnnouncementForm({ initialAnnouncement = null, onSubmit, onCancel }) {
  const isEditing = Boolean(initialAnnouncement);
  const [formData, setFormData] = useState(() =>
    initialAnnouncement
      ? {
          title: initialAnnouncement.title || '',
          summary: initialAnnouncement.summary || '',
          content: initialAnnouncement.content || '',
          category: initialAnnouncement.category || ANNOUNCEMENT_CATEGORIES[0],
          priority: initialAnnouncement.priority || ANNOUNCEMENT_PRIORITIES.NORMAL,
          publishedAt: initialAnnouncement.publishedAt || '',
        }
      : { ...EMPTY_FORM },
  );
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    setFormData(
      initialAnnouncement
        ? {
            title: initialAnnouncement.title || '',
            summary: initialAnnouncement.summary || '',
            content: initialAnnouncement.content || '',
            category: initialAnnouncement.category || ANNOUNCEMENT_CATEGORIES[0],
            priority: initialAnnouncement.priority || ANNOUNCEMENT_PRIORITIES.NORMAL,
            publishedAt: initialAnnouncement.publishedAt || '',
          }
        : { ...EMPTY_FORM },
    );
    setErrors({});
  }, [initialAnnouncement]);

  function handleChange(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function submitWithStatus(targetStatus) {
    const requirePublicationDate = targetStatus === ANNOUNCEMENT_STATUSES.PUBLISHED;
    const nextErrors = validateAnnouncementForm(formData, { requirePublicationDate });
    setErrors(nextErrors);

    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      const target = formRef.current?.querySelector(`[name="${firstKey}"]`);
      target?.focus();
      return;
    }

    onSubmit(formData, targetStatus);
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    submitWithStatus(
      isEditing ? initialAnnouncement.status : ANNOUNCEMENT_STATUSES.DRAFT,
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <section
      aria-labelledby="announcement-form-heading"
      className="rounded-3xl border border-brand-green/30 bg-white p-5 shadow-card sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-green">
            {isEditing ? 'Edit Announcement' : 'New Demonstration Announcement'}
          </p>
          <h2 id="announcement-form-heading" className="mt-1 text-xl font-bold text-brand-text">
            {isEditing ? `Editing: ${initialAnnouncement.title}` : 'Create Announcement'}
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Draft and archived notices remain strictly administrator-only. Published announcements appear immediately on the member Announcements page.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close announcement form"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-muted hover:border-brand-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>

      {errorEntries.length > 0 && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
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

      <form ref={formRef} onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="ann-title" className="mb-1.5 block text-xs font-semibold text-brand-text">
            Announcement title <span className="text-red-700">*</span>
          </label>
          <input
            id="ann-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'ann-title-error' : undefined}
            placeholder="e.g., Sample Portal Notice (Demo)"
            className={fieldClasses(Boolean(errors.title))}
          />
          {errors.title && (
            <p id="ann-title-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.title}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="ann-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Category <span className="text-red-700">*</span>
            </label>
            <select
              id="ann-category"
              name="category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              aria-invalid={Boolean(errors.category)}
              className={fieldClasses(Boolean(errors.category))}
            >
              {ANNOUNCEMENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ann-priority" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Priority <span className="text-red-700">*</span>
            </label>
            <select
              id="ann-priority"
              name="priority"
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              aria-invalid={Boolean(errors.priority)}
              className={fieldClasses(Boolean(errors.priority))}
            >
              {ANNOUNCEMENT_PRIORITY_OPTIONS.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ann-date" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Publication date
            </label>
            <input
              id="ann-date"
              name="publishedAt"
              type="date"
              value={formData.publishedAt}
              onChange={(e) => handleChange('publishedAt', e.target.value)}
              aria-invalid={Boolean(errors.publishedAt)}
              aria-describedby={errors.publishedAt ? 'ann-date-error' : undefined}
              className={fieldClasses(Boolean(errors.publishedAt))}
            />
            {errors.publishedAt && (
              <p id="ann-date-error" className="mt-1 text-xs font-medium text-red-700">
                {errors.publishedAt}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="ann-summary" className="mb-1.5 block text-xs font-semibold text-brand-text">
            Short summary <span className="text-red-700">*</span>
          </label>
          <textarea
            id="ann-summary"
            name="summary"
            rows={2}
            value={formData.summary}
            onChange={(e) => handleChange('summary', e.target.value)}
            aria-invalid={Boolean(errors.summary)}
            aria-describedby={errors.summary ? 'ann-summary-error' : undefined}
            placeholder="Brief preview text shown on announcement cards..."
            className={fieldClasses(Boolean(errors.summary))}
          />
          {errors.summary && (
            <p id="ann-summary-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.summary}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ann-content" className="mb-1.5 block text-xs font-semibold text-brand-text">
            Full announcement content <span className="text-red-700">*</span>
          </label>
          <textarea
            id="ann-content"
            name="content"
            rows={6}
            value={formData.content}
            onChange={(e) => handleChange('content', e.target.value)}
            aria-invalid={Boolean(errors.content)}
            aria-describedby={errors.content ? 'ann-content-error' : undefined}
            placeholder="Write the full demonstration notice here. Blank lines separate paragraphs."
            className={fieldClasses(Boolean(errors.content))}
          />
          {errors.content && (
            <p id="ann-content-error" className="mt-1 text-xs font-medium text-red-700">
              {errors.content}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Cancel
          </button>

          {isEditing ? (
            <button
              type="submit"
              className="rounded-xl bg-brand-green px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
            >
              Save Changes
            </button>
          ) : (
            <>
              <button
                type="submit"
                className="rounded-xl border border-brand-green bg-brand-light-green px-5 py-2.5 text-sm font-bold text-brand-dark-green hover:bg-brand-green/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => submitWithStatus(ANNOUNCEMENT_STATUSES.PUBLISHED)}
                className="rounded-xl bg-brand-green px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
              >
                Publish Immediately
              </button>
            </>
          )}
        </div>
      </form>
    </section>
  );
}

export default AdminAnnouncementForm;
