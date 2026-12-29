import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthField from '../components/auth/AuthField.jsx';
import AuthPageCard from '../components/auth/AuthPageCard.jsx';

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function RegisterPage() {
  const formRef = useRef(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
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

    if (!values.firstName.trim()) {
      nextErrors.firstName = 'Enter your first name.';
    }
    if (!values.lastName.trim()) {
      nextErrors.lastName = 'Enter your last name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.';
    } else if (emailInput?.validity.typeMismatch) {
      nextErrors.email = 'Enter a valid email address.';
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

    setErrors(nextErrors);
    setStatus('');

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      formRef.current?.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    setStatus('Registration is not connected. No account was created and your information was not saved.');
  }

  return (
    <AuthPageCard
      className="max-w-2xl"
      title="Create an account"
      description="Set up your GICOSA Set 2013 member portal details."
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
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            Check the highlighted fields and try again.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <AuthField
            id="register-first-name"
            name="firstName"
            label="First name"
            value={values.firstName}
            onChange={handleChange}
            error={errors.firstName}
            autoComplete="given-name"
          />
          <AuthField
            id="register-last-name"
            name="lastName"
            label="Last name"
            value={values.lastName}
            onChange={handleChange}
            error={errors.lastName}
            autoComplete="family-name"
          />
        </div>
        <AuthField
          id="register-email"
          name="email"
          label="Email address"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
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
        />

        <button
          type="submit"
          className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          Create account
        </button>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className="rounded-lg border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green"
          >
            {status}
          </p>
        )}
      </form>
    </AuthPageCard>
  );
}

export default RegisterPage;
