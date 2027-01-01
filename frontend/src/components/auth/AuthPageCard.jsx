import BrandLink from '../navigation/BrandLink.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function AuthPageCard({
  title,
  description,
  children,
  footer,
  className = 'max-w-lg',
  hideInactiveNotice = false,
  hideEyebrow = false,
}) {
  useDocumentTitle(title);

  return (
    <main className={`mx-auto w-full ${className}`}>
      <section
        aria-labelledby="auth-page-title"
        className="rounded-3xl border border-brand-border bg-white p-6 shadow-card md:p-10"
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <BrandLink inverse />
          <span className="hidden rounded-full bg-brand-light-green px-3 py-1.5 text-xs font-semibold text-brand-green sm:inline-flex">
            Member portal
          </span>
        </div>

        <header className={description ? 'mb-7' : 'mb-6'}>
          {!hideEyebrow && description && <p className="eyebrow-label">GICOSA · Set 2013</p>}
          <h1
            id="auth-page-title"
            className={`${description ? 'mt-3' : 'mt-2'} text-3xl font-bold tracking-tight text-brand-text md:text-4xl`}
          >
            {title}
          </h1>
          {description && <p className="mt-3 text-base leading-relaxed text-brand-muted">{description}</p>}
        </header>

        {!hideInactiveNotice && (
          <p className="mb-6 rounded-xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-3 text-sm leading-relaxed text-brand-text">
            Authentication is not active yet. Do not enter a password you use elsewhere;
            form details stay in this page and are not sent or saved.
          </p>
        )}

        {children}

        <footer className="mt-7 border-t border-brand-border pt-5 text-center text-sm text-brand-muted">
          {footer}
        </footer>
      </section>
    </main>
  );
}

export default AuthPageCard;
