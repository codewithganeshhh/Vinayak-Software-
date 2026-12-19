import { Link } from 'react-router-dom';
import siteConfig from '../siteConfig.js';
import { LogoMark } from './Logo.jsx';
import {
  ArrowUpRight,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from './icons.jsx';

const company = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/contact', label: 'Contact' },
];

const services = [
  'Business Websites',
  'Web Applications',
  'Dashboards & Internal Tools',
  'Online Storefronts',
  'Care & Maintenance',
];

export default function Footer() {
  const { email, phone, whatsapp, social } = siteConfig;
  const socialLinks = [
    { label: 'GitHub', href: social.github, Icon: GithubIcon },
    { label: 'LinkedIn', href: social.linkedin, Icon: LinkedinIcon },
    { label: 'Instagram', href: social.instagram, Icon: InstagramIcon },
  ].filter((item) => item.href);
  const hasDirectContact = Boolean(email || phone || whatsapp);

  return (
    <footer className="site-footer">
      <div className="footer-glow footer-glow-orange" aria-hidden="true" />
      <div className="footer-glow footer-glow-green" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <LogoMark size={42} />
              <span>
                Vinayak <span className="grad-text">Software</span>
              </span>
            </div>
            <p>
              We design and build websites, web applications and business software for
              companies, institutes and shops — carefully, honestly, and without the fuss.
            </p>
            <ul className="footer-trust">
              <li>Fixed-scope quotes, in writing</li>
              <li>Direct support after launch</li>
            </ul>
            {socialLinks.length > 0 && (
              <div className="footer-socials">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label={`Vinayak Software on ${label}`}
                  >
                    <Icon className="icon icon-md" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h3>
              <span className="footer-dot footer-dot-orange" aria-hidden="true" />
              Services
            </h3>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>
              <span className="footer-dot footer-dot-green" aria-hidden="true" />
              Programs
            </h3>
            <ul>
              <li><Link to="/services">Website Development</Link></li>
              <li><Link to="/services">Software &amp; Dashboards</Link></li>
              <li><Link to="/work">Concept Projects</Link></li>
              <li><Link to="/contact">Get a Free Quote</Link></li>
            </ul>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3>
              <span className="footer-dot footer-dot-blue" aria-hidden="true" />
              Company
            </h3>
            <ul>
              {company.map((page) => (
                <li key={page.to}>
                  <Link to={page.to}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3>
              <span className="footer-dot footer-dot-orange" aria-hidden="true" />
              Get in Touch
            </h3>
            <ul className="footer-contact">
              <li>
                <PinIcon className="icon icon-sm" />
                <span>{siteConfig.base}</span>
              </li>
              {email && (
                <li>
                  <MailIcon className="icon icon-sm" />
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {phone && (
                <li>
                  <PhoneIcon className="icon icon-sm" />
                  <a href={`tel:${phone.replace(/[\s()-]/g, '')}`}>{phone}</a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <PhoneIcon className="icon icon-sm" />
                  <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                    WhatsApp
                    <ArrowUpRight className="icon icon-xs" />
                  </a>
                </li>
              )}
              {!hasDirectContact && (
                <li>
                  <MailIcon className="icon icon-sm" />
                  <Link to="/contact">Send us a message</Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vinayak Software. All rights reserved.</p>
          <p className="footer-bottom-note">Designed &amp; built in-house, in Jamshedpur.</p>
        </div>
      </div>
    </footer>
  );
}
