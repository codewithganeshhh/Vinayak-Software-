import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { ArrowRight } from './icons.jsx';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const transparent = pathname === '/' && !scrolled && !open;

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${transparent ? ' is-transparent' : ''}`}
    >
      <div className="container header-inner">
        <Logo onNavigate={() => setOpen(false)} light={transparent} />

        <nav className="main-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/contact" className="btn btn-primary btn-header">
          Get a Quote
          <ArrowRight className="icon icon-sm" />
        </NavLink>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={`menu-bar${open ? ' is-open-top' : ''}`} />
          <span className={`menu-bar${open ? ' is-open-middle' : ''}`} />
          <span className={`menu-bar${open ? ' is-open-bottom' : ''}`} />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `mobile-link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
              <ArrowRight className="icon icon-sm" />
            </NavLink>
          ))}
        </nav>
        <NavLink to="/contact" className="btn btn-primary btn-block">
          Get a Quote
          <ArrowRight className="icon icon-sm" />
        </NavLink>
        <p className="mobile-menu-note">
          Websites &amp; business software · Jamshedpur, India
        </p>
      </div>
    </header>
  );
}
