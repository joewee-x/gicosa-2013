import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthField from '../components/auth/AuthField.jsx';
import AuthPageCard from '../components/auth/AuthPageCard.jsx';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { ROLES } from '../data/roles.js';

const INITIAL_VALUES = {
  fullName: '',
  nickname: '',
  whatsapp: '',
  alternativePhone: '',
  email: '',
  birthDay: '',
  birthMonth: '',
  maritalStatus: '',
  city: '',
  stateCountry: '',
  hometown: '',
  lga: '',
  occupation: '',
  workplace: '',
  employmentSector: '',
  businessDescription: '',
  password: '',
  confirmPassword: '',
  consent: false,
};

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const SECTORS = [
  'Government',
  'Private company',
  'Own business',
  'NGO',
  'Teaching',
  'Farming',
  'Student',
  'Job-seeking',
  'Other',
];

function normalizeInternationalPhone(value) {
  return value.replace(/[()\s.-]/g, '');
}

function isValidPhone(value) {
  const phone = normalizeInternationalPhone(value);
  return /^\+[1-9]\d{6,14}$/.test(phone);
}

function SectionHeading({ number, title }) {
  return (
    <div className="border-b border-brand-border pb-3">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-green">
        Section {number}
      </p>
      <h2 className="mt-1 text-lg font-bold text-brand-text">{title}</h2>
    </div>
  );
}

function RegisterPage() {
  const formRef = useRef(null);
  const navigate = useNavigate();
  const { setProfile, setDemoRole } = useMemberProfile();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (name === 'password') delete next.confirmPassword;
      if (name === 'employmentSector') delete next.businessDescription;
      return next;
    });
    setStatus('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const emailInput = formRef.current?.querySelector('[name="email"]');

    if (!values.fullName.trim()) nextErrors.fullName = 'Enter your full name.';
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = 'Enter your WhatsApp number.';
    } else if (!isValidPhone(values.whatsapp.trim())) {
      nextErrors.whatsapp = 'Enter a valid international number beginning with + and a country code.';
    }
    if (values.alternativePhone.trim() && !isValidPhone(values.alternativePhone.trim())) {
      nextErrors.alternativePhone = 'Enter a valid international phone number or leave this field blank.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.';
    } else if (emailInput?.validity.typeMismatch) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!values.city.trim()) nextErrors.city = 'Enter your current city or town.';
    if (!values.stateCountry.trim()) nextErrors.stateCountry = 'Enter your current state or country.';
    if (!values.occupation.trim()) nextErrors.occupation = 'Enter your current occupation.';
    if (!values.employmentSector) nextErrors.employmentSector = 'Select a sector.';
    if (!values.password) {
      nextErrors.password = 'Create a password.';
    } else if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.';
    } else if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Accept the terms and privacy notice to continue.';
    }

    setErrors(nextErrors);
    setStatus('');

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      formRef.current?.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    setProfile((current) => ({
      ...current,
      fullName: values.fullName.trim(),
      nickname: values.nickname.trim(),
      whatsapp: normalizeInternationalPhone(values.whatsapp.trim()),
      alternativePhone: values.alternativePhone.trim()
        ? normalizeInternationalPhone(values.alternativePhone.trim())
        : '',
      email: values.email.trim(),
      birthDay: values.birthDay,
      birthMonth: values.birthMonth,
      maritalStatus: values.maritalStatus,
      city: values.city.trim(),
      stateCountry: values.stateCountry.trim(),
      hometown: values.hometown.trim(),
      lga: values.lga.trim(),
      occupation: values.occupation.trim(),
      workplace: values.workplace.trim(),
      employmentSector: values.employmentSector,
      businessDescription: values.employmentSector === 'Own business'
        ? values.businessDescription.trim()
        : '',
    }));
    setDemoRole(ROLES.MEMBER);
    navigate('/dashboard/profile', { replace: true });
  }

  return (
    <AuthPageCard
      className="max-w-3xl"
      title="Create an Account"
      hideInactiveNotice
      hideEyebrow
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-brand-green underline decoration-brand-green/40 underline-offset-4 hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-7">
        {Object.keys(errors).length > 0 && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            Check the highlighted fields and try again.
          </p>
        )}

        <div className="rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-sm leading-relaxed text-brand-text">
          <span className="font-bold">Notice:</span>{' '}
          This platform is exclusively for members of GICOSA Set 013 (2013). If you are not a member of this set,
          your registration may be rejected and your account may be removed.
        </div>

        <section className="space-y-5" aria-labelledby="personal-details-heading">
          <div id="personal-details-heading">
            <SectionHeading number="A" title="Personal Details" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <AuthField id="register-full-name" name="fullName" label="Full name" value={values.fullName} onChange={handleChange} error={errors.fullName} autoComplete="name" labelSuffix="(required)" />
            <AuthField id="register-nickname" name="nickname" label="Nickname in school" value={values.nickname} onChange={handleChange} autoComplete="nickname" required={false} labelSuffix="(optional)" />
            <AuthField id="register-whatsapp" name="whatsapp" label="WhatsApp number" type="tel" value={values.whatsapp} onChange={handleChange} error={errors.whatsapp} hint="Use international format, for example +234 801 234 5678." autoComplete="tel" inputMode="tel" labelSuffix="(required)" />
            <AuthField id="register-alternative-phone" name="alternativePhone" label="Alternative phone number" type="tel" value={values.alternativePhone} onChange={handleChange} error={errors.alternativePhone} autoComplete="tel" inputMode="tel" required={false} labelSuffix="(optional)" />
            <AuthField id="register-email" name="email" label="Email address" type="email" value={values.email} onChange={handleChange} error={errors.email} autoComplete="email" labelSuffix="(required)" />
            <div className="grid grid-cols-2 gap-3">
              <AuthField id="register-birth-day" name="birthDay" label="Birth day" value={values.birthDay} onChange={handleChange} required={false} labelSuffix="(optional)" options={Array.from({ length: 31 }, (_, index) => String(index + 1))} />
              <AuthField id="register-birth-month" name="birthMonth" label="Birth month" value={values.birthMonth} onChange={handleChange} required={false} labelSuffix="(optional)" options={MONTHS} />
            </div>
            <AuthField id="register-marital-status" name="maritalStatus" label="Marital status" value={values.maritalStatus} onChange={handleChange} required={false} labelSuffix="(optional)" options={['Single', 'Married', 'Other']} />
          </div>
        </section>

        <section className="space-y-5" aria-labelledby="location-heading">
          <div id="location-heading">
            <SectionHeading number="B" title="Current Location" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <AuthField id="register-city" name="city" label="Current city/town" value={values.city} onChange={handleChange} error={errors.city} autoComplete="address-level2" labelSuffix="(required)" />
            <AuthField id="register-state-country" name="stateCountry" label="Current state/country" value={values.stateCountry} onChange={handleChange} error={errors.stateCountry} autoComplete="address-level1" labelSuffix="(required)" />
            <AuthField id="register-hometown" name="hometown" label="Hometown" value={values.hometown} onChange={handleChange} required={false} labelSuffix="(optional)" />
            <AuthField id="register-lga" name="lga" label="Local Government Area (LGA)" value={values.lga} onChange={handleChange} required={false} labelSuffix="(optional)" />
          </div>
        </section>

        <section className="space-y-5" aria-labelledby="occupation-heading">
          <div id="occupation-heading">
            <SectionHeading number="C" title="Occupation and Work" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <AuthField id="register-occupation" name="occupation" label="Current occupation" value={values.occupation} onChange={handleChange} error={errors.occupation} labelSuffix="(required)" />
            <AuthField id="register-workplace" name="workplace" label="Workplace/business name" value={values.workplace} onChange={handleChange} required={false} labelSuffix="(optional)" />
            <AuthField id="register-sector" name="employmentSector" label="Sector" value={values.employmentSector} onChange={handleChange} error={errors.employmentSector} labelSuffix="(required)" options={SECTORS} />
            {values.employmentSector === 'Own business' && (
              <div className="sm:col-span-2">
                <label htmlFor="register-business-description" className="mb-2 block text-sm font-semibold text-brand-text">
                  What do you sell or offer? <span className="font-normal text-brand-muted">(optional)</span>
                </label>
                <textarea
                  id="register-business-description"
                  name="businessDescription"
                  value={values.businessDescription}
                  onChange={handleChange}
                  rows={4}
                  className="w-full resize-y rounded-xl border border-brand-border px-4 py-3 text-base text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
                />
              </div>
            )}
          </div>
        </section>

        <section className="space-y-5" aria-labelledby="credentials-heading">
          <div id="credentials-heading">
            <SectionHeading number="Account" title="Credentials and Acceptance" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <AuthField id="register-password" name="password" label="Password" type="password" value={values.password} onChange={handleChange} error={errors.password} hint="Use at least 8 characters." autoComplete="new-password" minLength={8} labelSuffix="(required)" />
            <AuthField id="register-confirm-password" name="confirmPassword" label="Confirm password" type="password" value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} autoComplete="new-password" labelSuffix="(required)" />
          </div>
          <div>
            <label className="flex items-start gap-3 rounded-xl border border-brand-border p-4">
              <input
                id="register-consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={handleChange}
                required
                aria-invalid={errors.consent ? 'true' : undefined}
                aria-describedby={errors.consent ? 'register-consent-error' : 'register-consent-text'}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-brand-border accent-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
              />
              <span id="register-consent-text" className="text-sm leading-relaxed text-brand-text">
                <span className="font-semibold">Accept terms and privacy notice (required).</span>{' '}
                I understand that the directory privacy preference is separate and can be changed later.
              </span>
            </label>
            {errors.consent && (
              <p id="register-consent-error" className="mt-2 text-sm font-medium text-red-800">{errors.consent}</p>
            )}
          </div>
        </section>

        <button type="submit" className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25">
          Register
        </button>
        {status && (
          <p role="status" aria-live="polite" className="rounded-lg border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">
            {status}
          </p>
        )}
      </form>
    </AuthPageCard>
  );
}

export default RegisterPage;
