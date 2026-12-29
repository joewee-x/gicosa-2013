import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Route as RouteIcon } from 'lucide-react';
import { APP_ROUTES } from '../data/routes.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

function PlaceholderPage({ title, path, description, isNotFound = false }) {
  useEffect(() => {
    document.title = `${title} | ${SITE_CONFIG.name}`;
  }, [title]);

  return (
    <main className="min-h-screen bg-brand-neutral text-brand-text flex items-center justify-center py-12">
      <div className="site-container flex justify-center">
        <section className="w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-8 md:p-10 shadow-lg">
          <header className="mb-6 border-b border-gray-100 pb-5">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-light-green px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-green">
              <RouteIcon className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
              <span>{SITE_CONFIG.tagline}</span>
            </div>
            <h1 className="type-section-title text-brand-green">{title}</h1>
            <p className="mt-2 font-mono text-sm text-gray-500">
              {isNotFound ? 'Unmatched route' : `Route: ${path}`}
            </p>
          </header>

          <p className="type-body mb-6 text-gray-600">
            {description ?? SITE_CONFIG.placeholderNotice}
          </p>

          <nav aria-label="Configured routes">
            <h2 className="type-caption mb-3 text-gray-500">Configured Routes</h2>
            <ul className="flex flex-wrap gap-2">
              {APP_ROUTES.map((route) => (
                <li key={route.path}>
                  <NavLink
                    to={route.path}
                    end={route.path === '/'}
                    className={({ isActive }) =>
                      `inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-brand-green bg-brand-green text-white'
                          : 'border-brand-border bg-white text-brand-text hover:border-brand-green hover:text-brand-green'
                      }`
                    }
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </section>
      </div>
    </main>
  );
}

export default PlaceholderPage;
