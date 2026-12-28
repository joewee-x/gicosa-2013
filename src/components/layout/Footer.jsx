import { NavLink } from 'react-router-dom';
import BrandLink from '../navigation/BrandLink.jsx';
import { FOOTER_NAVIGATION } from '../../data/navigation.js';
import { SITE_CONFIG } from '../../data/siteConfig.js';

function FooterLinkList({ title, links }) {
  return (
    <div>
      <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-white">
        {title}
      </h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              className="inline-block text-sm text-brand-silver/70 transition-all hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-auto bg-surface-navy text-white">
      <div className="site-container pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-1">
            <BrandLink />
            <h2 className="mt-6 max-w-xs text-2xl font-light leading-snug text-white">
              A shared legacy.
              <span className="block text-brand-red">United for the future.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-silver/70">
              {SITE_CONFIG.placeholderNotice}
            </p>
          </div>

          <FooterLinkList title="Platform" links={FOOTER_NAVIGATION.platform} />
          <FooterLinkList title="Community" links={FOOTER_NAVIGATION.community} />

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-white">
              Association
            </h2>
            <p className="text-sm leading-relaxed text-brand-silver/70">
              Association information and contact details will be added when supplied.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-brand-silver/60">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
