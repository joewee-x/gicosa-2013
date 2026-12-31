import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, UserRoundCheck } from 'lucide-react';
import AuthField from '../components/auth/AuthField.jsx';
import AuthPageCard from '../components/auth/AuthPageCard.jsx';

const INITIAL_VALUES = {
  fullName: '',
  nickname: '',
  whatsapp: '',
  email: '',
  city: '',
  stateCountry: '',
  password: '',
  confirmPassword: '',
  consent: false,
};

const ONBOARDING_SECTIONS = [
  'Personal information',
  'Hometown and LGA',
  'Career and occupation',
  'Education',
  'Skills and services',
  'Opportunities and support needs',
  'Directory visibility preferences',
];

function normalizeInternationalPhone(value) {
  return value.replace(/[()\s.-]/g, '');
}

function RegisterPage() {
  const formRef = useRef(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [stage, setStage] = useState('form');
  const [submittedName, setSubmittedName] = useState('');
  const [onboardingChoice, setOnboardingChoice] = useState('');

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (name === 'password') {
        delete next.confirmPassword;
      }
      return next;
    });
    setStatus('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const emailInput = formRef.current?.querySelector('[name="email"]');
    const phone = normalizeInternationalPhone(values.whatsapp.trim());

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = 'Enter your WhatsApp number.';
    } else if (
      !phone.startsWith('+') ||
      !/^\+[1-9]\d{6,14}$/.test(phone)
    ) {
      nextErrors.whatsapp = 'Enter a valid international number beginning with + and a country code.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.';
    } else if (emailInput?.validity.typeMismatch) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!values.city.trim()) {
      nextErrors.city = 'Enter your current city or town.';
    }
    if (!values.stateCountry.trim()) {
      nextErrors.stateCountry = 'Enter your current state or country.';
    }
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
      nextErrors.consent = 'Accept the communication and welfare notice to continue.';
    }

    setErrors(nextErrors);
    setStatus('');

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      formRef.current?.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    setSubmittedName(values.fullName.trim());
    setValues(INITIAL_VALUES);
    setStage('welcome');
  }

  if (stage === 'welcome') {
    return (
      <AuthPageCard
        className="max-w-2xl"
        title={`Welcome to GICOSA, ${submittedName}!`}
        description="Welcome to GICOSA, One Set, One Family!"
      >
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="flex items-start gap-4 rounded-2xl border border-brand-light-green bg-brand-light-green p-5">
            <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-brand-green" aria-hidden="true" />
            <div>
              <p className="font-bold text-brand-dark-green">Simulated registration complete</p>
              <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                No real account has been created. Your details were not sent or saved, and the
                password fields have been cleared. All new registrations receive the standard{' '}
                <strong className="text-brand-text">MEMBER</strong> role by default.
              </p>
            </div>
          </div>

          <div>
            <p className="text-base leading-relaxed text-brand-text">
              GICOSA helps Set 2013 members stay connected and build a supportive community.
              The platform is designed to help you:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                'Stay connected with fellow set members',
                'Maintain updated member profiles',
                'Discover fellow members',
                'Share professional skills and services',
                'Support one another through opportunities and mentorship',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-brand-text">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setStage('onboarding')}
            className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            Continue to profile preview
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setOnboardingChoice('skipped');
              setStage('onboarding-result');
            }}
            className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-brand-muted underline decoration-brand-border underline-offset-4 hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Skip optional profile setup
          </button>
        </div>
      </AuthPageCard>
    );
  }

  if (stage === 'onboarding') {
    return (
      <AuthPageCard
        className="max-w-2xl"
        title="Complete your member profile"
        description="A preview of the optional details you can add after registration."
        footer={<button type="button" onClick={() => setStage('welcome')} className="font-semibold text-brand-green underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">Back to welcome</button>}
      >
        <div className="space-y-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-brand-text">Profile setup preview</span>
              <span className="text-brand-muted">Step 1 of 7</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-brand-light-green" aria-label="Profile setup preview: 1 of 7 sections">
              <div className="h-full w-[14.2857%] rounded-full bg-brand-green" />
            </div>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {ONBOARDING_SECTIONS.map((section, index) => (
              <li
                key={section}
                className="flex items-center gap-3 rounded-xl border border-brand-border bg-white px-4 py-3 text-sm font-medium text-brand-text"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light-green text-xs font-bold text-brand-green">
                  {index + 1}
                </span>
                {section}
              </li>
            ))}
          </ol>

          <div className="rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-sm leading-relaxed text-brand-text">
            Directory visibility preferences are kept separate from registration consent.
            They will be configurable during profile completion.
          </div>

          <button
            type="button"
            onClick={() => {
              setOnboardingChoice('continued');
              setStage('onboarding-result');
            }}
            className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            Continue
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setOnboardingChoice('skipped');
              setStage('onboarding-result');
            }}
            className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-brand-muted underline decoration-brand-border underline-offset-4 hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Skip optional profile setup
          </button>
        </div>
      </AuthPageCard>
    );
  }

  if (stage === 'onboarding-result') {
    return (
      <AuthPageCard
        className="max-w-xl"
        title={onboardingChoice === 'continued' ? 'Profile setup selected' : 'Profile setup skipped'}
        description="This preview does not open or create a detailed profile."
      >
        <div className="space-y-5" role="status" aria-live="polite">
          <div className="rounded-2xl border border-brand-light-green bg-brand-light-green p-5">
            <div className="flex items-start gap-3">
              <UserRoundCheck className="h-6 w-6 shrink-0 text-brand-green" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-brand-text">
                {onboardingChoice === 'continued'
                  ? 'The full profile-completion experience will be available in Milestone 08.'
                  : 'You can continue with the simulated registration experience without entering profile details.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStage('welcome')}
            className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
          >
            Return to welcome
          </button>
          <Link
            to="/dashboard"
            className="btn btn-outline-green w-full justify-center rounded-xl py-3 text-sm"
          >
            Open demo dashboard
          </Link>
        </div>
      </AuthPageCard>
    );
  }

  return (
    <AuthPageCard
      className="max-w-2xl"
      title="Create an account"
      description="Join GICOSA Set 2013 and start your member profile."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-brand-green underline decoration-brand-green/40 underline-offset-4 hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            Log in
          </Link>
        </>
      }
    >
      <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5">
        {Object.keys(errors).length > 0 && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            Check the highlighted fields and try again.
          </p>
        )}

        <AuthField
          id="register-full-name"
          name="fullName"
          label="Full name"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
          autoComplete="name"
          labelSuffix="(required)"
        />

        <AuthField
          id="register-nickname"
          name="nickname"
          label="Nickname in school"
          value={values.nickname}
          onChange={handleChange}
          error={errors.nickname}
          autoComplete="nickname"
          required={false}
          labelSuffix="(optional)"
          hint={undefined}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <AuthField
            id="register-whatsapp"
            name="whatsapp"
            label="WhatsApp number"
            type="tel"
            value={values.whatsapp}
            onChange={handleChange}
            error={errors.whatsapp}
            hint="Use international format, for example +234 801 234 5678."
            autoComplete="tel"
            inputMode="tel"
            labelSuffix="(required)"
          />
          <AuthField
            id="register-email"
            name="email"
            label="Email address"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            labelSuffix="(required)"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <AuthField
            id="register-city"
            name="city"
            label="Current city/town"
            value={values.city}
            onChange={handleChange}
            error={errors.city}
            autoComplete="address-level2"
            labelSuffix="(required)"
          />
          <AuthField
            id="register-state-country"
            name="stateCountry"
            label="Current state/country"
            value={values.stateCountry}
            onChange={handleChange}
            error={errors.stateCountry}
            autoComplete="address-level1"
            labelSuffix="(required)"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <AuthField
            id="register-password"
            name="password"
            label="Password"
            type="password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            hint="Use at least 8 characters."
            autoComplete="new-password"
            minLength={8}
            labelSuffix="(required)"
          />
          <AuthField
            id="register-confirm-password"
            name="confirmPassword"
            label="Confirm password"
            type="password"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            autoComplete="new-password"
            labelSuffix="(required)"
          />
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
              Your details will be used only for set communication and welfare. We will not share
              your information outside the set without your permission.
            </span>
          </label>
          {errors.consent && (
            <p id="register-consent-error" className="mt-2 text-sm font-medium text-red-800">
              {errors.consent}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          Complete registration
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
