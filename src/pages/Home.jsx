import { Link } from 'react-router-dom';
import { Eyebrow, Grad, SectionHead, TickItem, CtaBand } from '../components/shared.jsx';
import {
  AppIcon,
  ArrowRight,
  BrowserIcon,
  CareIcon,
  CartIcon,
  ClockIcon,
  CodeIcon,
  DashboardIcon,
  GlobeIcon,
  HeartIcon,
  MessageIcon,
  RocketIcon,
  SearchIcon,
  ShieldIcon,
  UsersIcon,
} from '../components/icons.jsx';

/* Honest capability numbers only — things that are true today. */
const heroStats = [
  { value: '4', label: 'Core services' },
  { value: '5', label: 'Pages in a standard site' },
  { value: '100%', label: 'Mobile responsive' },
  { value: '1-to-1', label: 'Direct support' },
];

const capabilities = [
  {
    icon: CodeIcon,
    tone: 'orange',
    title: 'Modern React builds',
    text: 'Fast, clean code with sensible tools — nothing exotic that traps you later.',
  },
  {
    icon: BrowserIcon,
    tone: 'green',
    title: 'Mobile-first design',
    text: 'Designed for the phone in your customer\u2019s hand first, then scaled up.',
  },
  {
    icon: SearchIcon,
    tone: 'blue',
    title: 'Search-friendly pages',
    text: 'Proper headings and structure, so Google can understand what you offer.',
  },
  {
    icon: ShieldIcon,
    tone: 'green',
    title: 'Secure by default',
    text: 'Safe logins, role-based access and backups where your data matters.',
  },
  {
    icon: MessageIcon,
    tone: 'orange',
    title: 'Plain-language updates',
    text: 'You always know what is being built, what it costs and what comes next.',
  },
  {
    icon: CareIcon,
    tone: 'blue',
    title: 'Support after launch',
    text: 'Updates, small changes and someone to call when something breaks.',
  },
];

const offerings = [
  {
    tone: 'orange',
    badge: 'For Businesses',
    title: 'Grow your business online',
    text: 'A website and tools that bring enquiries in and take manual work off your plate.',
    points: [
      'Business websites that explain you in seconds',
      'Dashboards for sales, stock and pending payments',
      'Booking, enquiry and order workflows',
      'Care plans so nothing quietly breaks',
    ],
    chips: ['Websites', 'Dashboards', 'Automation'],
    button: 'Start a Business Project',
  },
  {
    tone: 'green',
    badge: 'For Institutes & Shops',
    title: 'Reach students & customers',
    text: 'Course pages, catalogues and forms that answer questions before the phone rings.',
    points: [
      'Course pages with clear fees and timings',
      'Online catalogues with prices and order forms',
      'Admission and enquiry forms that stay organised',
      'Notice boards your staff can update themselves',
    ],
    chips: ['Institutes', 'Storefronts', 'Forms'],
    button: 'Start an Institute / Shop Project',
  },
];

const services = [
  {
    icon: BrowserIcon,
    tone: 'orange',
    title: 'Business Websites',
    text: 'Your shopfront on the internet — clear, fast on every phone, and built to turn visitors into enquiries.',
  },
  {
    icon: AppIcon,
    tone: 'blue',
    title: 'Web Applications',
    text: 'Portals, booking systems and workflows your team or customers log in to every day.',
  },
  {
    icon: DashboardIcon,
    tone: 'green',
    title: 'Dashboards & Tools',
    text: 'Sales, stock, fees and reports in one screen instead of scattered registers and sheets.',
  },
  {
    icon: CartIcon,
    tone: 'orange',
    title: 'Online Storefronts',
    text: 'A tidy catalogue with prices and an order form, instead of orders buried in chat threads.',
  },
  {
    icon: GlobeIcon,
    tone: 'green',
    title: 'Hosting & Launch',
    text: 'Domain, hosting and deployment handled end to end, so your site goes live without drama.',
  },
  {
    icon: CareIcon,
    tone: 'blue',
    title: 'Care & Maintenance',
    text: 'Updates, backups, content changes and quick fixes — quiet, regular, dependable.',
  },
];

const process = [
  {
    step: '01',
    icon: MessageIcon,
    title: 'Understand',
    text: 'A conversation about your business, your customers and what the software must do.',
  },
  {
    step: '02',
    icon: BrowserIcon,
    title: 'Design',
    text: 'Pages and screens sketched first, so you react to something real before code.',
  },
  {
    step: '03',
    icon: CodeIcon,
    title: 'Build',
    text: 'Development in short rounds, with a working version you can open at every stage.',
  },
  {
    step: '04',
    icon: RocketIcon,
    title: 'Launch & Care',
    text: 'We put it live, show you how to use it, and stay around for updates and fixes.',
  },
];

const techRowA = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Vite', 'REST APIs', 'Git & GitHub'];
const techRowB = ['MySQL', 'WordPress', 'Responsive Design', 'Forms & Logins', 'Dashboards', 'SEO Basics', 'Hosting & Domains', 'Excel Export'];

const honestStats = [
  {
    icon: AppIcon,
    tone: 'orange',
    value: '4 core services',
    text: 'Websites, web apps, dashboards and care — focused, not everything-under-the-sun.',
  },
  {
    icon: BrowserIcon,
    tone: 'green',
    value: '5-page standard site',
    text: 'Home, About, Services, Work and Contact — the pages most businesses actually need.',
  },
  {
    icon: GlobeIcon,
    tone: 'blue',
    value: '100% mobile responsive',
    text: 'Every build is checked on small phones first, because that is where visitors are.',
  },
  {
    icon: UsersIcon,
    tone: 'orange',
    value: 'Direct support',
    text: 'You speak with the people building your project — not a sales team or call centre.',
  },
];

const principles = [
  {
    icon: MessageIcon,
    tone: 'orange',
    title: 'Plain language',
    text: 'We explain what we are building and what it costs in words anyone can follow. No jargon for its own sake.',
  },
  {
    icon: ShieldIcon,
    tone: 'green',
    title: 'Built to last',
    text: 'Clean code and sensible tools. Another developer should be able to pick the project up years later.',
  },
  {
    icon: ClockIcon,
    tone: 'blue',
    title: 'Honest timelines',
    text: 'If something will take three weeks, we say three weeks. If we cannot do it well, we say that too.',
  },
  {
    icon: HeartIcon,
    tone: 'orange',
    title: 'Respect for your money',
    text: 'We would rather build a smaller thing well than sell you a bigger thing you do not need.',
  },
];

function TechRow({ items, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track${reverse ? ' marquee-track-reverse' : ''}`}>
        {doubled.map((item, i) => (
          <span className="tech-chip" key={`${item}-${i}`}>
            <span className="tech-chip-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow hero-glow-orange" aria-hidden="true" />
        <div className="hero-glow hero-glow-green" aria-hidden="true" />
        <div className="container hero-inner">
          <Eyebrow pill light center>
            Vinayak Software · Jamshedpur, India
          </Eyebrow>
          <h1 className="hero-title">
            We Build <Grad>Websites &amp; Software</Grad> That Help Your Business Grow
          </h1>
          <p className="hero-lead">
            Websites, web applications and internal tools for small companies, institutes
            and shops — designed carefully, built honestly, and supported after launch.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start Your Project
              <ArrowRight className="icon icon-sm" />
            </Link>
            <Link to="/services" className="btn btn-outline-light btn-lg">
              Explore Services
            </Link>
          </div>

          <dl className="hero-stats">
            {heroStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>

          {/* Floating browser motif, pure CSS */}
          <div className="hero-window" aria-hidden="true">
            <div className="hero-window-bar">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-green" />
              <span className="hero-window-url">yourbusiness.in</span>
            </div>
            <div className="hero-window-body">
              <span className="hw-kicker" />
              <span className="hw-headline" />
              <span className="hw-headline hw-headline-short" />
              <span className="hw-text" />
              <span className="hw-button" />
              <div className="hw-row">
                <span className="hw-card hw-card-orange" />
                <span className="hw-card hw-card-green" />
                <span className="hw-card hw-card-blue" />
              </div>
            </div>
            <div className="hero-window-badge hero-window-badge-left">
              <ShieldIcon className="icon icon-sm" />
              Secure &amp; backed up
            </div>
            <div className="hero-window-badge hero-window-badge-right">
              <RocketIcon className="icon icon-sm" />
              Live &amp; supported
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Why Choose Us"
            title={
              <>
                A small studio with <Grad>big standards</Grad>
              </>
            }
            lead="Vinayak Software is deliberately small. You work directly with the people who design and build your project — that keeps decisions quick and the work honest."
          />
          <div className="capability-grid">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article className="mini-card" key={item.title}>
                  <span className={`icon-tile icon-tile-${item.tone}`}>
                    <Icon className="icon icon-md" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Offerings ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="Who We Help"
            title={
              <>
                Built for <Grad>your kind</Grad> of business
              </>
            }
            lead="Two ways most projects start with us. Not sure which fits? Tell us the problem and we will suggest the smallest thing that fixes it."
          />
          <div className="offering-grid">
            {offerings.map((offer) => (
              <article className={`offering-card offering-card-${offer.tone}`} key={offer.badge}>
                <span className={`offering-badge offering-badge-${offer.tone}`}>{offer.badge}</span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <ul className="tick-list">
                  {offer.points.map((point) => (
                    <TickItem key={point} tone={offer.tone}>
                      {point}
                    </TickItem>
                  ))}
                </ul>
                <div className="chip-row">
                  {offer.chips.map((chip) => (
                    <span className="chip" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className={`btn btn-block ${offer.tone === 'orange' ? 'btn-primary' : 'btn-green'}`}
                >
                  {offer.button}
                  <ArrowRight className="icon icon-sm" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our Services"
            title={
              <>
                Everything you need to <Grad>go digital</Grad>
              </>
            }
            lead="Four core services, plus the launch and care around them. Hover or tap a card to see what it covers."
          />
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={`service-card service-card-${service.tone}`} key={service.title}>
                  <div className="service-card-visual" aria-hidden="true">
                    <span className="service-card-icon">
                      <Icon className="icon icon-xl" />
                    </span>
                    <span className="service-card-lines">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                  <div className="service-card-scrim">
                    <h3>{service.title}</h3>
                    <div className="service-card-reveal">
                      <p>{service.text}</p>
                      <Link to="/services" className="btn btn-light btn-sm">
                        Learn More
                        <ArrowRight className="icon icon-xs" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section section-navy">
        <div className="hero-glow hero-glow-orange" aria-hidden="true" />
        <div className="hero-glow hero-glow-green" aria-hidden="true" />
        <div className="container">
          <SectionHead
            light
            eyebrow="How We Work"
            title={
              <>
                From first call to <Grad>launch</Grad>
              </>
            }
            lead="A clear, four-step process. You always know what stage your project is at and what happens next."
          />
          <ol className="process-track">
            {process.map((item) => {
              const Icon = item.icon;
              return (
                <li className="process-card" key={item.step}>
                  <span className="process-node">
                    <Icon className="icon icon-md" />
                  </span>
                  <span className="process-step-label">Step {item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------- Tech stack ---------- */}
      <section className="section section-tech">
        <div className="container">
          <SectionHead
            eyebrow="Our Toolkit"
            title={
              <>
                Tools we <Grad>build with</Grad>
              </>
            }
            lead="Modern, proven technology — chosen because it is fast and maintainable, not because it is fashionable."
          />
        </div>
        <div className="marquee-wrap">
          <TechRow items={techRowA} />
          <TechRow items={techRowB} reverse />
          <p className="sr-only">
            Technologies: {[...techRowA, ...techRowB].join(', ')}.
          </p>
        </div>
      </section>

      {/* ---------- Honest numbers ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="No Fake Numbers"
            title={
              <>
                What you can <Grad>count on</Grad>
              </>
            }
            lead="We are a young studio, so we will not invent client counts or ratings. Here is what is actually true about working with us."
          />
          <div className="stat-grid">
            {honestStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article className="stat-card" key={stat.value}>
                  <span className={`icon-tile icon-tile-${stat.tone}`}>
                    <Icon className="icon icon-md" />
                  </span>
                  <h3>{stat.value}</h3>
                  <p>{stat.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Principles ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our Principles"
            title={
              <>
                How we <Grad>work with you</Grad>
              </>
            }
            lead="No borrowed testimonials — just the rules we hold ourselves to on every project, big or small."
          />
          <div className="principle-grid">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <article className="principle-card" key={item.title}>
                  <span className={`icon-tile icon-tile-${item.tone}`}>
                    <Icon className="icon icon-md" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
