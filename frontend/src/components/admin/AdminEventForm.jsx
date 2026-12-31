import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import {
  EVENT_CATEGORIES,
  EVENT_DEMO_IMAGE_PRESETS,
  EVENT_STATUSES,
} from '../../data/events.js';
import { validateEventForm } from '../../utils/eventHelpers.js';
import EventCoverImage from '../common/EventCoverImage.jsx';

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  category: EVENT_CATEGORIES[0],
  startDateTime: '',
  endDateTime: '',
  venue: '',
  location: '',
  organizer: '',
  coverImage: '',
  featured: false,
};

function fieldClasses(hasError) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:ring-4 ${
    hasError
      ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200'
      : 'border-brand-border focus-visible:border-brand-green focus-visible:ring-brand-green/20'
  }`;
}

function AdminEventForm({ initialEvent = null, onSubmit, onCancel }) {
  const isEditing = Boolean(initialEvent);
  const [formData, setFormData] = useState(() =>
    initialEvent
      ? {
          title: initialEvent.title || '',
          shortDescription: initialEvent.shortDescription || '',
          fullDescription: initialEvent.fullDescription || '',
          category: initialEvent.category || EVENT_CATEGORIES[0],
          startDateTime: initialEvent.startDateTime || '',
          endDateTime: initialEvent.endDateTime || '',
          venue: initialEvent.venue || '',
          location: initialEvent.location || '',
          organizer: initialEvent.organizer || '',
          coverImage: initialEvent.coverImage || '',
          featured: Boolean(initialEvent.featured),
        }
      : { ...EMPTY_FORM },
  );
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    setFormData(
      initialEvent
        ? {
            title: initialEvent.title || '',
            shortDescription: initialEvent.shortDescription || '',
            fullDescription: initialEvent.fullDescription || '',
            category: initialEvent.category || EVENT_CATEGORIES[0],
            startDateTime: initialEvent.startDateTime || '',
            endDateTime: initialEvent.endDateTime || '',
            venue: initialEvent.venue || '',
            location: initialEvent.location || '',
            organizer: initialEvent.organizer || '',
            coverImage: initialEvent.coverImage || '',
            featured: Boolean(initialEvent.featured),
          }
        : { ...EMPTY_FORM },
    );
    setErrors({});
  }, [initialEvent]);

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
    const nextErrors = validateEventForm(formData);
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
    submitWithStatus(isEditing ? initialEvent.status : EVENT_STATUSES.DRAFT);
  }

  const errorEntries = Object.entries(errors);
  const matchedPreset = EVENT_DEMO_IMAGE_PRESETS.find(
    (preset) => preset.url === formData.coverImage,
  );

  return (
    <section
      aria-labelledby="event-form-heading"
      className="rounded-3xl border border-brand-green/30 bg-white p-5 shadow-card sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-green">
            {isEditing ? 'Edit Event' : 'New Demonstration Event'}
          </p>
          <h2 id="event-form-heading" className="mt-1 text-xl font-bold text-brand-text">
            {isEditing ? `Editing: ${initialEvent.title}` : 'Create Event'}
          </h2>
          <p className="mt-1 text-xs text-brand-muted">
            Save as a draft (administrator-only) or publish immediately so it appears on the public Events page (/events), the homepage Upcoming section, and the member portal. Existing seed records are fictional Demo Data entries and stay clearly labelled wherever they appear.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close event form"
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

      <form ref={formRef} onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-6">
        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-4">
            <div>
              <label htmlFor="event-title" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Event title <span className="text-red-700">*</span>
              </label>
              <input
                id="event-title"
                name="title"
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'event-title-error' : undefined}
                placeholder="e.g., Sample Community Meetup (Demo)"
                className={fieldClasses(Boolean(errors.title))}
              />
              {errors.title && (
                <p id="event-title-error" className="mt-1 text-xs font-medium text-red-700">
                  {errors.title}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="event-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Category <span className="text-red-700">*</span>
                </label>
                <select
                  id="event-category"
                  name="category"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={errors.category ? 'event-category-error' : undefined}
                  className={fieldClasses(Boolean(errors.category))}
                >
                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p id="event-category-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="event-organizer" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Organizer <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-organizer"
                  name="organizer"
                  type="text"
                  value={formData.organizer}
                  onChange={(e) => handleChange('organizer', e.target.value)}
                  aria-invalid={Boolean(errors.organizer)}
                  aria-describedby={errors.organizer ? 'event-organizer-error' : undefined}
                  placeholder="e.g., Demo Committee (Placeholder)"
                  className={fieldClasses(Boolean(errors.organizer))}
                />
                {errors.organizer && (
                  <p id="event-organizer-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.organizer}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="event-short-desc" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Short description <span className="text-red-700">*</span>
              </label>
              <textarea
                id="event-short-desc"
                name="shortDescription"
                rows={2}
                value={formData.shortDescription}
                onChange={(e) => handleChange('shortDescription', e.target.value)}
                aria-invalid={Boolean(errors.shortDescription)}
                aria-describedby={errors.shortDescription ? 'event-short-desc-error' : undefined}
                placeholder="Brief summary displayed on event cards..."
                className={fieldClasses(Boolean(errors.shortDescription))}
              />
              {errors.shortDescription && (
                <p id="event-short-desc-error" className="mt-1 text-xs font-medium text-red-700">
                  {errors.shortDescription}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="event-full-desc" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Full description <span className="text-red-700">*</span>
              </label>
              <textarea
                id="event-full-desc"
                name="fullDescription"
                rows={5}
                value={formData.fullDescription}
                onChange={(e) => handleChange('fullDescription', e.target.value)}
                aria-invalid={Boolean(errors.fullDescription)}
                aria-describedby={errors.fullDescription ? 'event-full-desc-error' : undefined}
                placeholder="Complete demonstration event details, agenda notes, and instructions..."
                className={fieldClasses(Boolean(errors.fullDescription))}
              />
              {errors.fullDescription && (
                <p id="event-full-desc-error" className="mt-1 text-xs font-medium text-red-700">
                  {errors.fullDescription}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="event-start" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Start date &amp; time <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-start"
                  name="startDateTime"
                  type="datetime-local"
                  value={formData.startDateTime}
                  onChange={(e) => handleChange('startDateTime', e.target.value)}
                  aria-invalid={Boolean(errors.startDateTime)}
                  aria-describedby={errors.startDateTime ? 'event-start-error' : undefined}
                  className={fieldClasses(Boolean(errors.startDateTime))}
                />
                {errors.startDateTime && (
                  <p id="event-start-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.startDateTime}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="event-end" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  End date &amp; time <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-end"
                  name="endDateTime"
                  type="datetime-local"
                  value={formData.endDateTime}
                  onChange={(e) => handleChange('endDateTime', e.target.value)}
                  aria-invalid={Boolean(errors.endDateTime)}
                  aria-describedby={errors.endDateTime ? 'event-end-error' : undefined}
                  className={fieldClasses(Boolean(errors.endDateTime))}
                />
                {errors.endDateTime && (
                  <p id="event-end-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.endDateTime}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="event-venue" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Venue <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-venue"
                  name="venue"
                  type="text"
                  value={formData.venue}
                  onChange={(e) => handleChange('venue', e.target.value)}
                  aria-invalid={Boolean(errors.venue)}
                  aria-describedby={errors.venue ? 'event-venue-error' : undefined}
                  placeholder="e.g., Example Hall or Online Demo"
                  className={fieldClasses(Boolean(errors.venue))}
                />
                {errors.venue && (
                  <p id="event-venue-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.venue}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="event-location" className="mb-1.5 block text-xs font-semibold text-brand-text">
                  Location <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  aria-describedby={errors.location ? 'event-location-error' : undefined}
                  placeholder="e.g., Jos, Plateau State"
                  className={fieldClasses(Boolean(errors.location))}
                />
                {errors.location && (
                  <p id="event-location-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.location}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-brand-border bg-brand-neutral/60 p-4">
            <div>
              <h3 className="text-sm font-bold text-brand-text">Cover Image (Cloudinary / URL)</h3>
              <p className="mt-1 text-xs text-brand-muted">
                Select an existing verified demo asset or paste an image URL. No files are uploaded and no secrets are used.
              </p>
            </div>

            <EventCoverImage
              src={formData.coverImage}
              alt={formData.title || 'Event cover preview'}
              wrapperClassName="aspect-[16/9] w-full overflow-hidden rounded-xl border border-brand-border bg-white"
            />

            <div>
              <label htmlFor="event-image-preset" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Existing demonstration image
              </label>
              <select
                id="event-image-preset"
                value={matchedPreset ? matchedPreset.id : 'custom'}
                onChange={(e) => {
                  const chosen = EVENT_DEMO_IMAGE_PRESETS.find(
                    (preset) => preset.id === e.target.value,
                  );
                  if (chosen) handleChange('coverImage', chosen.url);
                }}
                className={fieldClasses(false)}
              >
                {EVENT_DEMO_IMAGE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
                {!matchedPreset && formData.coverImage && (
                  <option value="custom">Custom URL</option>
                )}
              </select>
            </div>

            <div>
              <label htmlFor="event-cover-url" className="mb-1.5 block text-xs font-semibold text-brand-text">
                Or custom image URL (optional)
              </label>
              <input
                id="event-cover-url"
                name="coverImage"
                type="url"
                value={formData.coverImage}
                onChange={(e) => handleChange('coverImage', e.target.value)}
                aria-invalid={Boolean(errors.coverImage)}
                aria-describedby={errors.coverImage ? 'event-cover-url-error' : undefined}
                placeholder="https://res.cloudinary.com/..."
                className={fieldClasses(Boolean(errors.coverImage))}
              />
              {errors.coverImage && (
                <p id="event-cover-url-error" className="mt-1 text-xs font-medium text-red-700">
                  {errors.coverImage}
                </p>
              )}
            </div>

            <div className="border-t border-brand-border pt-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={(e) => handleChange('featured', e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-brand-border text-brand-green focus:ring-brand-green/30"
                />
                <span>
                  <span className="block text-sm font-semibold text-brand-text">
                    Mark as Featured Event
                  </span>
                  <span className="block text-xs text-brand-muted">
                    Marks this event as Featured on public, homepage, and member event cards once it is published and visible outside the administrator portal.
                  </span>
                </span>
              </label>
            </div>
          </div>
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
                onClick={() => submitWithStatus(EVENT_STATUSES.PUBLISHED)}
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

export default AdminEventForm;
