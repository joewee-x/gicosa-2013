import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthField from '../components/auth/AuthField.jsx';
import AuthPageCard from '../components/auth/AuthPageCard.jsx';

const INITIAL_VALUES = {
  email: '',
  password: '',
};

function LoginPage() {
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
      return next;
    });
    setStatus('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const emailInput = formRef.current?.querySelector('[name="email"]');

    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.';
    } else if (emailInput?.validity.typeMismatch) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!values.password) {
      nextErrors.password = 'Enter your password.';
    }

    setErrors(nextErrors);
    setStatus('');

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      formRef.current?.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    setStatus('Authentication is not connected. Your information was not sent or saved.');
  }

  return (
    <AuthPageCard
      className="max-w-md"
      title="Log in"
      description="Sign in to the GICOSA Set 2013 member portal."
      footer={
        <>
          New to GICOSA?{' '}
          <Link
            to="/register"
            className="font-semibold text-brand-green underline decoration-brand-green/40 underline-offset-4 hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            View registration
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

        <AuthField
          id="login-email"
          name="email"
          label="Email address"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <AuthField
          id="login-password"
          name="password"
          label="Password"
          type="password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
        />

        <p className="text-sm leading-relaxed text-brand-muted">
          <span className="font-semibold text-brand-text">Forgot password?</span>{' '}
          Password recovery will be available when authentication is connected.
        </p>

        <button
          type="submit"
          className="btn btn-primary w-full justify-center rounded-xl py-4 text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          Log in
        </button>

        {status && (
          <div role="status" aria-live="polite" className="space-y-3">
            <p className="rounded-lg border border-brand-light-green bg-brand-light-green px-4 py-3 text-sm font-medium text-brand-dark-green">
              {status}
            </p>
            <Link
              to="/dashboard"
              className="btn btn-primary w-full justify-center rounded-xl py-3 text-sm"
            >
              Open demo dashboard
            </Link>
          </div>
        )}
      </form>
    </AuthPageCard>
  );
}

export default LoginPage;
