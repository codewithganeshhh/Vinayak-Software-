import { Link } from 'react-router-dom';
import siteConfig from '../siteConfig.js';
import { LogoMark } from './Logo.jsx';
import { ArrowUpRight } from './icons.jsx';

const pages = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' },
];

const services = [
  'Business websites',
  'Web applications',
  'Dashboards & internal tools',
  'Care & maintenance',
];

export default function Footer() {
  const { email, phone, whatsapp, social } = siteConfig;
  const socialLinks = [
    { label: 'GitHub', href: social.github },
    { label: 'LinkedIn', href: social.linkedin },
    { label: 'Instagram', href: social.instagram },
  ].filter((item) => item.href);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <LogoMark size={40} />
              <span>
                Vinayak <span className="logo-text-light">Software</span>
              </span>
            </div>
            <p>{siteConfig.tagline}</p>
            <p className="footer-base">Based in {siteConfig.base}. Working with clients anywhere.</p>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3>Pages</h3>
            <ul>
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Get in touch</h3>
            <ul>
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/[\s()-]/g, '')}`}>{phone}</a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                    WhatsApp
                    <ArrowUpRight className="icon icon-xs" />
                  </a>
                </li>
              )}
              {!email && !phone && !whatsapp && (
                <li>
                  <Link to="/contact">Send us a message</Link>
                </li>
              )}
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.label}
                    <ArrowUpRight className="icon icon-xs" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vinayak Software. All rights reserved.</p>
          <p className="footer-bottom-note">Designed and built in-house, in Jamshedpur.</p>
        </div>
      </div>
    </footer>
  );
}
