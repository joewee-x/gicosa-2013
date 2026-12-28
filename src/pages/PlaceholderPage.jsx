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
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <section className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="mb-6 border-b border-slate-200 pb-5">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            <RouteIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.tagline}</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 font-mono text-sm text-slate-600">
            {isNotFound ? 'Unmatched route' : `Route: ${path}`}
          </p>
        </header>

        <p className="mb-6 text-sm leading-relaxed text-slate-600">
          {description ?? SITE_CONFIG.placeholderNotice}
        </p>

        <nav aria-label="Configured routes">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Configured Routes
          </h2>
          <ul className="flex flex-wrap gap-2">
            {APP_ROUTES.map((route) => (
              <li key={route.path}>
                <NavLink
                  to={route.path}
                  end={route.path === '/'}
                  className={({ isActive }) =>
                    `inline-flex items-center rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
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
    </main>
  );
}

export default PlaceholderPage;
