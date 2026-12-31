import { useRef, useState } from 'react';
import { AlertTriangle, Save, ShieldAlert, X } from 'lucide-react';
import { EDITABLE_ADMIN_MEMBER_FIELDS } from '../../data/adminMembers.js';
import { validateAdminMemberForm } from '../../utils/adminMemberHelpers.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MARITAL_STATUS_OPTIONS = ['Single', 'Married', 'Divorced', 'Widowed', 'Prefer not to say'];

const VISIBILITY_OPTIONS = [
  { value: 'private', label: 'Private' },
  { value: 'basic', label: 'Basic directory' },
  { value: 'extended', label: 'Extended directory' },
];

function FormField({
  id,
  name,
  label,
  value,
  onChange,
  error,
  required = false,
  type = 'text',
  options,
  textarea = false,
  placeholder,
}) {
  const inputClass = `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition placeholder:text-brand-muted/65 focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
    error
      ? 'border-red-700 focus-visible:border-red-700'
      : 'border-brand-border focus-visible:border-brand-green'
  }`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-brand-text">
        {label}{' '}
        {required ? (
          <span className="font-normal text-red-700">*</span>
        ) : (
          <span className="font-normal text-brand-muted">(optional)</span>
        )}
      </label>
      {options ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        >
          <option value="">Select...</option>
          {options.map((opt) =>
            typeof opt === 'string' ? (
              <option key={opt} value={opt}>{opt}</option>
            ) : (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ),
          )}
        </select>
      ) : textarea ? (
        <textarea
          id={id}
          name={name}
          rows={3}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

function buildInitialValues(member) {
  const initial = {};
  EDITABLE_ADMIN_MEMBER_FIELDS.forEach((field) => {
    initial[field] = member[field] ?? '';
  });
  return initial;
}

function AdminMemberEditForm({ member, onSave, onCancel }) {
  const formRef = useRef(null);
  const [values, setValues] = useState(() => buildInitialValues(member));
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateAdminMemberForm(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    onSave(values);
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-brand-green/35 bg-white p-5 sm:p-7"
      aria-labelledby="admin-edit-member-heading"
    >
      <div className="flex flex-col gap-3 border-b border-brand-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-yellow bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Administrator Editing Mode
          </div>
          <h2 id="admin-edit-member-heading" className="mt-2.5 text-xl font-bold text-brand-text">
            Edit member record: {member.fullName}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-brand-muted">
            Explicit administrative action. Changes update temporary frontend state only and are not permanently saved.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel editing"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-lg border border-brand-border text-brand-muted hover:bg-brand-neutral hover:text-brand-text focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 sm:self-start"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          <span>Please fix the highlighted required fields before saving.</span>
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
          A. Personal Information
        </legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FormField id="edit-fullName" name="fullName" label="Full name" value={values.fullName} onChange={handleChange} error={errors.fullName} required />
          <FormField id="edit-nickname" name="nickname" label="School nickname" value={values.nickname} onChange={handleChange} />
          <FormField id="edit-maritalStatus" name="maritalStatus" label="Marital status" value={values.maritalStatus} onChange={handleChange} options={MARITAL_STATUS_OPTIONS} />
          <FormField id="edit-birthDay" name="birthDay" label="Birth day" value={values.birthDay} onChange={handleChange} placeholder="e.g. 14" />
          <FormField id="edit-birthMonth" name="birthMonth" label="Birth month" value={values.birthMonth} onChange={handleChange} options={MONTHS} />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-brand-border pt-5">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
          B. Contact Information (Admin-Authorized)
        </legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FormField id="edit-email" name="email" label="Email address" type="email" value={values.email} onChange={handleChange} error={errors.email} required />
          <FormField id="edit-whatsapp" name="whatsapp" label="WhatsApp number" type="tel" value={values.whatsapp} onChange={handleChange} error={errors.whatsapp} required placeholder="+234 801 234 5678" />
          <FormField id="edit-alternativePhone" name="alternativePhone" label="Alternative phone" type="tel" value={values.alternativePhone} onChange={handleChange} />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-brand-border pt-5">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
          C. Location
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="edit-city" name="city" label="Current city/town" value={values.city} onChange={handleChange} error={errors.city} required />
          <FormField id="edit-stateCountry" name="stateCountry" label="Current state/country" value={values.stateCountry} onChange={handleChange} error={errors.stateCountry} required />
          <FormField id="edit-hometown" name="hometown" label="Hometown" value={values.hometown} onChange={handleChange} />
          <FormField id="edit-lga" name="lga" label="Local Government Area" value={values.lga} onChange={handleChange} />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-brand-border pt-5">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
          D. Career &amp; Business
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="edit-occupation" name="occupation" label="Occupation" value={values.occupation} onChange={handleChange} error={errors.occupation} required />
          <FormField id="edit-employmentSector" name="employmentSector" label="Employment sector" value={values.employmentSector} onChange={handleChange} error={errors.employmentSector} required />
          <FormField id="edit-workplace" name="workplace" label="Workplace" value={values.workplace} onChange={handleChange} />
          <FormField id="edit-businessName" name="businessName" label="Business name" value={values.businessName} onChange={handleChange} />
        </div>
        <FormField id="edit-businessDescription" name="businessDescription" label="Business description" value={values.businessDescription} onChange={handleChange} textarea />
      </fieldset>

      <fieldset className="space-y-4 border-t border-brand-border pt-5">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
          E. Education &amp; Visibility
        </legend>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FormField id="edit-institution" name="institution" label="Institution" value={values.institution} onChange={handleChange} />
          <FormField id="edit-course" name="course" label="Course" value={values.course} onChange={handleChange} />
          <FormField id="edit-qualification" name="qualification" label="Qualification" value={values.qualification} onChange={handleChange} />
          <FormField id="edit-visibility" name="visibility" label="Directory visibility" value={values.visibility} onChange={handleChange} options={VISIBILITY_OPTIONS} />
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-brand-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Changes
        </button>
      </div>
    </form>
  );
}

export default AdminMemberEditForm;
