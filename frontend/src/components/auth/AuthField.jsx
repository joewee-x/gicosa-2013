import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

function AuthField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  autoComplete,
  required = true,
  minLength,
  labelSuffix,
  placeholder,
  inputMode,
  pattern,
  options,
}) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && passwordVisible ? 'text' : type;
  const describedBy = [
    hint ? `${id}-hint` : null,
    error ? `${id}-error` : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-brand-text">
        {label}
        {labelSuffix ? (
          <span className="ml-1 font-normal text-brand-muted">{labelSuffix}</span>
        ) : null}
      </label>
      <div className="relative">
        {options ? (
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base text-brand-text outline-none transition focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
              error
                ? 'border-red-700 focus-visible:border-red-700'
                : 'border-brand-border focus-visible:border-brand-green'
            }`}
          >
            <option value="">Select...</option>
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            autoComplete={autoComplete}
            required={required}
            minLength={minLength}
            placeholder={placeholder}
            inputMode={inputMode}
            pattern={pattern}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base text-brand-text outline-none transition placeholder:text-brand-muted/70 focus-visible:ring-4 focus-visible:ring-brand-green/20 ${
              error
                ? 'border-red-700 focus-visible:border-red-700'
                : 'border-brand-border focus-visible:border-brand-green'
            } ${isPassword ? 'pr-14' : ''}`}
          />
        )}
        {isPassword && (
          <button
            type="button"
            aria-label={`${passwordVisible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            aria-controls={id}
            aria-pressed={passwordVisible}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="absolute inset-y-0 right-1 flex min-h-11 min-w-11 items-center justify-center rounded-lg text-brand-muted transition hover:bg-brand-light-green hover:text-brand-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
          >
            {passwordVisible ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-brand-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthField;
