import { Link } from 'react-router-dom';
import { Eyebrow, CtaBand } from '../components/shared.jsx';
import {
  ArrowRight,
  ArrowUpRight,
  BrowserIcon,
  AppIcon,
  DashboardIcon,
  CareIcon,
} from '../components/icons.jsx';

const services = [
  {
    icon: BrowserIcon,
    title: 'Business websites',
    text: 'A website that says clearly what you do, loads fast on a phone, and makes it easy for a customer to reach you.',
  },
  {
    icon: AppIcon,
    title: 'Web applications',
    text: 'Booking systems, portals, forms and workflows — the tools your team or your customers log in to every day.',
  },
  {
    icon: DashboardIcon,
    title: 'Dashboards & internal tools',
    text: 'Your sales, stock, fees or reports in one place, instead of scattered across registers and spreadsheets.',
  },
  {
    icon: CareIcon,
    title: 'Care & maintenance',
    text: 'Updates, backups, small changes and someone to call when something breaks. Quiet, regular, dependable.',
  },
];

const principles = [
  {
    title: 'Plain language',
    text: 'We explain what we are building and what it costs in words anyone can follow. No jargon for its own sake.',
  },
  {
    title: 'Built to last',
    text: 'Clean code, sensible tools, nothing exotic. Another developer should be able to pick the project up years later.',
  },
  {
    title: 'Honest timelines',
    text: 'If something will take three weeks, we say three weeks. If we cannot do it well, we say that too.',
  },
];

const process = [
  {
    step: '01',
    title: 'Understand',
    text: 'A conversation about your business, your customers, and what the software actually needs to do.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'We sketch the pages and screens first, so you can react to something real before code is written.',
  },
  {
    step: '03',
    title: 'Build',
    text: 'Development in short rounds, with a working version you can open and try at every stage.',
  },
  {
    step: '04',
    title: 'Launch & care',
    text: 'We put it live, show you how to use it, and stay around for updates and fixes.',
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>Vinayak Software · Jamshedpur, India</Eyebrow>
            <h1 className="hero-title">
              Software for businesses that want it <em>done properly.</em>
            </h1>
            <p className="hero-lead">
              We design and build websites, web applications and internal tools for small
              companies, institutes and shops — carefully, honestly, and without the fuss.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a project
                <ArrowRight className="icon icon-sm" />
              </Link>
              <Link to="/services" className="btn btn-ghost">
                See what we do
              </Link>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Based in</dt>
                <dd>Jamshedpur, Jharkhand</dd>
              </div>
              <div>
                <dt>We build</dt>
                <dd>Websites · Apps · Dashboards</dd>
              </div>
              <div>
                <dt>How we work</dt>
                <dd>Directly with you, start to finish</dd>
              </div>
            </dl>
          </div>

          {/* CSS-drawn browser sketch — no stock imagery */}
          <div className="hero-visual" aria-hidden="true">
            <div className="sketch sketch-back">
              <div className="sketch-bar">
                <span /><span /><span />
              </div>
              <div className="sketch-lines">
                <span className="line line-wide" />
                <span className="line" />
                <span className="line line-short" />
              </div>
            </div>
            <div className="sketch sketch-front">
              <div className="sketch-bar">
                <span /><span /><span />
                <span className="sketch-url">yourbusiness.in</span>
              </div>
              <div className="sketch-body">
                <span className="sketch-kicker" />
                <span className="sketch-headline" />
                <span className="sketch-headline sketch-headline-short" />
                <span className="sketch-text" />
                <span className="sketch-text sketch-text-short" />
                <span className="sketch-button" />
                <div className="sketch-row">
                  <span className="sketch-card" />
                  <span className="sketch-card" />
                  <span className="sketch-card" />
                </div>
              </div>
            </div>
            <div className="sketch-note">
              <span className="sketch-note-dot" />
              Designed first. Built second.
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow index="01">What we do</Eyebrow>
              <h2 className="section-title">Four things, done well.</h2>
            </div>
            <Link to="/services" className="text-link">
              All services
              <ArrowUpRight className="icon icon-sm" />
            </Link>
          </div>

          <div className="service-rows">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Link to="/services" className="service-row" key={service.title}>
                  <span className="service-row-index">0{i + 1}</span>
                  <span className="service-row-icon">
                    <Icon className="icon icon-lg" />
                  </span>
                  <span className="service-row-body">
                    <span className="service-row-title">{service.title}</span>
                    <span className="service-row-text">{service.text}</span>
                  </span>
                  <ArrowUpRight className="icon icon-md service-row-arrow" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Principles ---------- */}
      <section className="section section-tinted">
        <div className="container principles-grid">
          <div className="principles-intro">
            <Eyebrow index="02">How we work</Eyebrow>
            <h2 className="section-title">
              A small studio, on purpose.
            </h2>
            <p>
              Vinayak Software is deliberately small. You speak with the people who design and
              build your project — not a sales team, not a call centre. That keeps decisions
              quick and the work honest.
            </p>
            <Link to="/about" className="text-link">
              More about us
              <ArrowUpRight className="icon icon-sm" />
            </Link>
          </div>
          <div className="principles-list">
            {principles.map((item) => (
              <article className="principle" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section">
        <div className="container">
          <Eyebrow index="03">The process</Eyebrow>
          <h2 className="section-title section-title-spaced">
            From first call to launch, in four steps.
          </h2>
          <ol className="process-grid">
            {process.map((item) => (
              <li className="process-step" key={item.step}>
                <span className="process-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
