import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, ChevronRight, ImagePlus, Trash2, X } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { calculateProfileCompletion, getSectionCompletion } from '../utils/profileCompletion.js';
import { PROFILE_SECTION_OPTIONS as SECTION_OPTIONS } from '../data/memberProfile.js';
import ProfileAvatar from '../components/common/ProfileAvatar.jsx';
import {
  createProfileImagePreview,
  readImageDimensions,
  revokeProfileImagePreview,
  simulateProfileImageUpload,
  validateProfileImageFile,
} from '../utils/profileImageUpload.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function initialsFor(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  optional = false,
  error,
  hint,
  autoComplete,
  options,
  inputMode,
}) {
  const sharedProps = {
    id,
    name: id,
    value,
    onChange,
    required,
    autoComplete,
    inputMode,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    className: `w-full rounded-xl border bg-white px-4 py-3.5 text-base text-brand-text outline-none transition placeholder:text-brand-muted/70 focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
      error
        ? 'border-red-700 focus-visible:border-red-700'
        : 'border-brand-border focus-visible:border-brand-green'
    }`,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-brand-text">
        {label}{' '}
        {required && <span className="font-normal text-brand-muted">(required)</span>}
        {optional && <span className="font-normal text-brand-muted">(optional)</span>}
      </label>
      {options ? (
        <select {...sharedProps}>
          <option value="">Select...</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input type={type} {...sharedProps} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-brand-muted">{hint}</p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-800">{error}</p>
      )}
    </div>
  );
}

function MemberProfilePage() {
  useDocumentTitle('My Profile | GICOSA');
  const { section = 'personal' } = useParams();
  const { profile, setProfile, updateProfileImage } = useMemberProfile();
  const [draft, setDraft] = useState(profile);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [pendingProfileFile, setPendingProfileFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploadingProfileImage, setUploadingProfileImage] = useState(false);
  const [removePhotoModalOpen, setRemovePhotoModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  const activeSection = SECTION_OPTIONS.some((item) => item.id === section) ? section : 'personal';
  const completion = calculateProfileCompletion(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  useEffect(() => () => {
    revokeProfileImagePreview(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    setDraft(profile);
    setErrors({});
    setStatus('');
  }, [activeSection]);

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus('');
  }

  function validateSection() {
    const nextErrors = {};
    if (activeSection === 'personal') {
      if (!draft.fullName.trim()) nextErrors.fullName = 'Enter your full name.';
      if (!draft.whatsapp.trim()) nextErrors.whatsapp = 'Enter your WhatsApp number.';
      else if (!/^\+[1-9]\d{6,14}$/.test(draft.whatsapp.replace(/[()\s.-]/g, ''))) {
        nextErrors.whatsapp = 'Enter a valid international WhatsApp number beginning with +.';
      }
      if (!draft.email.trim()) nextErrors.email = 'Enter your email address.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) nextErrors.email = 'Enter a valid email address.';
      if (draft.alternativePhone.trim() && !/^\+[1-9]\d{6,14}$/.test(draft.alternativePhone.replace(/[()\s.-]/g, ''))) {
        nextErrors.alternativePhone = 'Enter a valid international phone number or leave this field blank.';
      }
    }
    if (activeSection === 'location') {
      if (!draft.city.trim()) nextErrors.city = 'Enter your current city or town.';
      if (!draft.stateCountry.trim()) nextErrors.stateCountry = 'Enter your current state or country.';
    }
    if (activeSection === 'career') {
      if (!draft.occupation.trim()) nextErrors.occupation = 'Enter your current occupation.';
      if (!draft.employmentSector) nextErrors.employmentSector = 'Select an employment sector.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSave(event) {
    event.preventDefault();
    if (!validateSection()) return;
    setProfile((current) => ({
      ...current,
      ...draft,
      visibility: draft.directoryPreference === 'private'
        ? 'private'
        : 'basic',
    }));
    setStatus('Changes saved in this demo.');
  }

  function handleCancel() {
    revokeProfileImagePreview(previewUrl);
    setPreviewUrl('');
    setPendingProfileFile(null);
    setDraft(profile);
    setErrors({});
    setStatus('Changes cancelled.');
  }

  async function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const validationError = validateProfileImageFile(file);
    if (validationError) {
      setErrors((current) => ({ ...current, photoPreview: validationError }));
      event.target.value = '';
      return;
    }
    try {
      await readImageDimensions(file);
      revokeProfileImagePreview(previewUrl);
      const nextPreviewUrl = createProfileImagePreview(file);
      setPreviewUrl(nextPreviewUrl);
      setPendingProfileFile(file);
      setErrors((current) => ({ ...current, photoPreview: undefined }));
      setStatus('Preview ready. Save the photograph to update the shared profile.');
    } catch (error) {
      setErrors((current) => ({
        ...current,
        photoPreview: error.message || 'The selected file could not be read as an image.',
      }));
      event.target.value = '';
    }
  }

  function removePhoto() {
    setRemovePhotoModalOpen(true);
  }

  function cancelPhotoSelection() {
    revokeProfileImagePreview(previewUrl);
    setPreviewUrl('');
    setPendingProfileFile(null);
    setStatus('Image selection cancelled. The saved photograph was preserved.');
  }

  async function saveProfileImage() {
    if (!pendingProfileFile) return;
    setUploadingProfileImage(true);
    try {
      const profileImage = await simulateProfileImageUpload(pendingProfileFile);
      updateProfileImage(profileImage);
      setDraft((current) => ({
        ...current,
        photoPreview: profileImage.url,
        profileImage,
      }));
      revokeProfileImagePreview(previewUrl);
      setPreviewUrl('');
      setPendingProfileFile(null);
      setStatus('Profile photograph saved in this frontend demo. No Cloudinary upload occurred.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      setErrors((current) => ({
        ...current,
        photoPreview: error.message || 'The image could not be prepared.',
      }));
    } finally {
      setUploadingProfileImage(false);
    }
  }

  function confirmRemovePhoto() {
    revokeProfileImagePreview(previewUrl);
    setPreviewUrl('');
    setPendingProfileFile(null);
    updateProfileImage(null);
    setDraft((current) => ({
      ...current,
      photoPreview: '',
      profileImage: { url: '', publicId: '', updatedAt: new Date().toISOString() },
    }));
    setRemovePhotoModalOpen(false);
    setStatus('Profile photograph removed from the frontend demo.');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  const sectionCompletion = getSectionCompletion(profile, activeSection);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow-label">Member profile</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Manage your profile</h1>
        </div>
        <div className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 sm:w-64">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">Overall progress</span>
            <span className="font-bold text-brand-green">{completion.percentage}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-light-green">
            <div className="h-full rounded-full bg-brand-green" style={{ width: `${completion.percentage}%` }} />
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="hidden h-fit rounded-2xl border border-brand-border bg-white p-3 lg:block" aria-label="Profile sections">
          {SECTION_OPTIONS.map((item) => {
            const itemCompletion = getSectionCompletion(profile, item.id);
            return (
              <Link
                key={item.id}
                to={`/dashboard/profile/${item.id}`}
                className={`mb-1 flex items-center justify-between rounded-xl px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
                  activeSection === item.id ? 'bg-brand-light-green' : 'hover:bg-brand-neutral'
                }`}
              >
                <span>
                  <span className={`block text-sm font-bold ${activeSection === item.id ? 'text-brand-green' : 'text-brand-text'}`}>{item.label}</span>
                  <span className="mt-1 block text-xs text-brand-muted">{itemCompletion.percentage}% complete</span>
                </span>
                <ChevronRight className="h-4 w-4 text-brand-muted" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <form onSubmit={handleSave} noValidate className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
          <div className="mb-6 flex flex-col gap-3 border-b border-brand-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">{SECTION_OPTIONS.find((item) => item.id === activeSection)?.label}</h2>
              <p className="mt-1 text-sm text-brand-muted">{SECTION_OPTIONS.find((item) => item.id === activeSection)?.description}</p>
            </div>
            <span className="w-fit rounded-full bg-brand-light-green px-3 py-1.5 text-xs font-bold text-brand-green">
              {sectionCompletion.percentage}% complete
            </span>
          </div>

          {activeSection === 'personal' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-4 rounded-2xl border border-brand-border p-4 sm:flex-row sm:items-center">
                <ProfileAvatar
                  name={draft.fullName}
                  photoPreview={previewUrl || draft.profileImage?.url || draft.photoPreview}
                  size="lg"
                  imageClassName="ring-2 ring-brand-light-green"
                  alt="Selected profile preview"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">Profile photo</p>
                  <p className="mt-1 text-sm text-brand-muted">JPEG, PNG or WebP. Maximum 5 MB. Preview is local; saving is a frontend demo only.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="btn btn-outline-green rounded-xl px-4 py-2.5 text-sm">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      {previewUrl || draft.profileImage?.url || draft.photoPreview ? 'Replace photo' : 'Choose photo'}
                    </button>
                    {pendingProfileFile && (
                      <>
                        <button type="button" onClick={saveProfileImage} disabled={uploadingProfileImage} className="btn btn-primary rounded-xl px-4 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60">
                          {uploadingProfileImage ? 'Saving preview...' : 'Save photograph'}
                        </button>
                        <button type="button" onClick={cancelPhotoSelection} disabled={uploadingProfileImage} className="rounded-xl border border-brand-border px-4 py-2.5 text-sm font-semibold text-brand-muted">
                          Cancel selection
                        </button>
                      </>
                    )}
                    {!pendingProfileFile && (draft.profileImage?.url || draft.photoPreview) && (
                      <button type="button" onClick={removePhoto} className="inline-flex items-center gap-2 rounded-xl border border-brand-border px-4 py-2.5 text-sm font-semibold text-brand-muted hover:text-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
                        <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                      </button>
                    )}
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoChange} className="sr-only" aria-label="Choose profile photo" />
                  {errors.photoPreview && <p className="mt-2 text-sm font-medium text-red-800">{errors.photoPreview}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full name" value={draft.fullName} onChange={handleChange} required autoComplete="name" error={errors.fullName} />
                <Field id="nickname" label="Nickname in school" value={draft.nickname} onChange={handleChange} optional autoComplete="nickname" />
                <Field id="whatsapp" label="WhatsApp number" value={draft.whatsapp} onChange={handleChange} required type="tel" autoComplete="tel" inputMode="tel" error={errors.whatsapp} />
                <Field id="alternativePhone" label="Alternative phone number" value={draft.alternativePhone} onChange={handleChange} optional type="tel" autoComplete="tel" inputMode="tel" error={errors.alternativePhone} />
                <Field id="email" label="Email address" value={draft.email} onChange={handleChange} required type="email" autoComplete="email" error={errors.email} />
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <Field id="birthDay" label="Birth day" value={draft.birthDay} onChange={handleChange} optional options={Array.from({ length: 31 }, (_, index) => String(index + 1))} />
                <Field id="birthMonth" label="Birth month" value={draft.birthMonth} onChange={handleChange} optional options={MONTHS} />
                <Field id="maritalStatus" label="Marital status" value={draft.maritalStatus} onChange={handleChange} optional options={['Single', 'Married', 'Other', 'Prefer not to say']} />
              </div>
            </div>
          )}

          {activeSection === 'location' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="city" label="Current city/town" value={draft.city} onChange={handleChange} required autoComplete="address-level2" error={errors.city} />
              <Field id="stateCountry" label="Current state/country" value={draft.stateCountry} onChange={handleChange} required autoComplete="address-level1" error={errors.stateCountry} />
              <Field id="hometown" label="Hometown" value={draft.hometown} onChange={handleChange} optional />
              <Field id="lga" label="Local Government Area (LGA)" value={draft.lga} onChange={handleChange} optional />
            </div>
          )}

          {activeSection === 'career' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="occupation" label="Current occupation" value={draft.occupation} onChange={handleChange} required error={errors.occupation} />
              <Field id="workplace" label="Workplace or business name" value={draft.workplace} onChange={handleChange} optional />
              <Field id="employmentSector" label="Employment sector" value={draft.employmentSector} onChange={handleChange} required options={['Government', 'Private company', 'Own business', 'NGO', 'Teaching', 'Farming', 'Student', 'Job-seeking', 'Other']} error={errors.employmentSector} />
              {draft.employmentSector === 'Own business' && (
                <div className="sm:col-span-2">
                  <label htmlFor="businessDescription" className="mb-2 block text-sm font-semibold text-brand-text">What do you sell or offer? <span className="font-normal text-brand-muted">(optional)</span></label>
                  <textarea id="businessDescription" name="businessDescription" value={draft.businessDescription} onChange={handleChange} rows={4} aria-invalid={errors.businessDescription ? 'true' : undefined} aria-describedby={errors.businessDescription ? 'businessDescription-error' : undefined} className={`w-full resize-y rounded-xl border px-4 py-3 text-base outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${errors.businessDescription ? 'border-red-700' : 'border-brand-border focus-visible:border-brand-green'}`} />
                  {errors.businessDescription && <p id="businessDescription-error" className="mt-2 text-sm font-medium text-red-800">{errors.businessDescription}</p>}
                </div>
              )}
            </div>
          )}

          {activeSection === 'education' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="institution" label="Institution attended or currently attending" value={draft.institution} onChange={handleChange} optional />
              <Field id="course" label="Course studied or currently studying" value={draft.course} onChange={handleChange} optional />
              <Field id="qualification" label="Qualification" value={draft.qualification} onChange={handleChange} optional options={['OND', 'NCE', 'HND', 'BSc', 'BA', 'MSc', 'Other', 'In progress']} />
            </div>
          )}

          {activeSection === 'support' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="supportOffer" className="mb-2 block text-sm font-semibold text-brand-text">
                  What skill or service can you offer fellow set mates? <span className="font-normal text-brand-muted">(optional)</span>
                </label>
                <textarea id="supportOffer" name="supportOffer" value={draft.supportOffer} onChange={handleChange} rows={4} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3 text-base outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="opportunityNeeded" className="mb-2 block text-sm font-semibold text-brand-text">
                  What opportunity or help are you currently looking for? <span className="font-normal text-brand-muted">(optional)</span>
                </label>
                <textarea id="opportunityNeeded" name="opportunityNeeded" value={draft.opportunityNeeded} onChange={handleChange} rows={4} className="w-full resize-y rounded-xl border border-brand-border px-4 py-3 text-base outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20" />
              </div>
            </div>
          )}

          {activeSection === 'privacy' && (
            <fieldset className="space-y-3">
              <legend className="mb-2 text-sm font-bold text-brand-text">Directory visibility preference</legend>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4">
                <input type="radio" name="directoryPreference" value="directory" checked={draft.directoryPreference === 'directory'} onChange={handleChange} className="mt-1 h-4 w-4 accent-brand-green" />
                <span className="text-sm leading-relaxed">Yes, include my name, location and occupation in the Set 013 directory.</span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-border p-4">
                <input type="radio" name="directoryPreference" value="private" checked={draft.directoryPreference === 'private'} onChange={handleChange} className="mt-1 h-4 w-4 accent-brand-green" />
                <span className="text-sm leading-relaxed">No, keep my details with the executives only.</span>
              </label>
              <p className="rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-sm leading-relaxed text-brand-text">
                Directory visibility is separate from acceptance of the platform privacy notice and terms. Private contact details, phone numbers, email addresses and date of birth are never included in the public directory projection.
              </p>
            </fieldset>
          )}

          {status && (
            <p role="status" className="mt-6 rounded-xl border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">
              {status}
            </p>
          )}

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
            <button type="button" onClick={handleCancel} className="rounded-xl border border-brand-border px-5 py-3 text-sm font-bold text-brand-muted hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary rounded-xl px-5 py-3 text-sm">
              <Check className="h-4 w-4" aria-hidden="true" /> Save changes
            </button>
          </div>
        </form>
      </div>

      {removePhotoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => event.target === event.currentTarget && setRemovePhotoModalOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-profile-photo-title"
            className="w-full max-w-md rounded-3xl border border-brand-border bg-white p-6 shadow-card-elevated"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 shrink-0 text-red-700" aria-hidden="true" />
              <div>
                <h2 id="remove-profile-photo-title" className="text-lg font-bold">Remove profile photograph?</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  This removes the photograph from this frontend demo and restores the default avatar. No Cloudinary asset is deleted from the browser.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setRemovePhotoModalOpen(false)} className="rounded-xl border border-brand-border px-4 py-3 text-sm font-bold">
                Cancel
              </button>
              <button type="button" onClick={confirmRemovePhoto} className="rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white">
                Remove Photograph
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default MemberProfilePage;
