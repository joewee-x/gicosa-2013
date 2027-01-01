import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandLink from './BrandLink.jsx';
import { PRIMARY_NAVIGATION } from '../../data/navigation.js';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap px-1 py-2 text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-surface-header ${
      isActive ? 'text-brand-yellow' : 'text-white/90 hover:text-brand-yellow'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[96px] transition-all duration-300 ${
        isScrolled ? 'glass-nav' : 'border-b border-white/5 bg-surface-header'
      }`}
    >
      <div className="site-container max-w-[1280px] px-4 flex h-full items-center justify-between md:px-16">
        <BrandLink />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3 xl:gap-5 xl:flex"
        >
          {PRIMARY_NAVIGATION.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={navLinkClass}
              aria-label={item.label}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <NavLink
            to="/register"
            className="btn btn-pill border border-brand-yellow/50 bg-brand-yellow text-brand-black shadow-nav-yellow"
          >
            Registration
          </NavLink>
          <NavLink
            to="/login"
            className="btn btn-pill bg-brand-green text-white shadow-nav-green hover:bg-brand-dark-green"
          >
            Login
          </NavLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white transition-colors hover:border-brand-yellow/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/40 xl:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`absolute inset-x-0 top-[96px] border-t border-white/10 bg-surface-header px-4 pb-6 pt-4 shadow-2xl transition-[opacity,transform] duration-300 xl:hidden ${
          isMenuOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-[1280px]">
          <ul className="grid max-h-[calc(100vh-122px)] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.03] p-2">
            {PRIMARY_NAVIGATION.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center rounded-xl px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                      isActive ? 'bg-brand-yellow text-brand-black' : 'text-white/90 hover:bg-white/10'
                    }`
                  }
                  tabIndex={isMenuOpen ? 0 : -1}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <NavLink
              to="/register"
              className="btn btn-pill border border-brand-yellow/50 bg-brand-yellow text-brand-black"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Registration
            </NavLink>
            <NavLink
              to="/login"
              className="btn btn-pill bg-brand-green text-white"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Login
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
