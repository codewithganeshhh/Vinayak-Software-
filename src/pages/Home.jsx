import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eyebrow, Grad, SectionHead, TickItem } from '../components/shared.jsx';
import { heroPoster } from '../heroPoster.js';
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

/* Honest numbers only — things that are true today. */
const heroStats = [
  { value: '4+', label: 'Core Services' },
  { value: '100%', label: 'Mobile Responsive' },
  { value: '1-to-1', label: 'Direct Support' },
];

const capabilities = [
  { icon: CodeIcon, tone: 'orange', label: 'Modern React Builds' },
  { icon: BrowserIcon, tone: 'blue', label: 'Mobile-First Design' },
  { icon: SearchIcon, tone: 'green', label: 'Search-Friendly Pages' },
  { icon: ShieldIcon, tone: 'green', label: 'Secure by Default' },
  { icon: MessageIcon, tone: 'orange', label: 'Plain-Language Updates' },
  { icon: HeartIcon, tone: 'blue', label: 'Support After Launch' },
];

const offerings = [
  {
    tone: 'orange',
    chip: 'Most Asked For',
    place: 'For Businesses & Shops',
    title: 'Website Development',
    intro:
      'A proper website that explains what you do, looks right on every phone, and turns visitors into enquiries.',
    points: [
      ['5-page standard site', ' — Home, About, Services, Work, Contact'],
      ['Mobile-first design', ' that loads fast on slow connections'],
      ['Enquiry forms & WhatsApp links', ' where they actually help'],
      ['Domain, hosting & launch', ' handled end to end for you'],
    ],
    tags: ['Business Sites', 'Storefronts', 'Landing Pages', 'Redesigns'],
    metaLeft: 'Fixed-scope quote',
    metaRight: 'Launch included',
    button: 'Start Your Website',
  },
  {
    tone: 'green',
    chip: 'Built Around You',
    place: 'For Institutes & Teams',
    title: 'Software & Dashboards',
    intro:
      'Logins, bookings, fees, stock or reports — the tool behind the website, shaped around how your team already works.',
    points: [
      ['Dashboards & reports', ' for the numbers you check daily'],
      ['Portals & logins', ' for students, customers or staff'],
      ['Booking & application flows', ' that replace paper registers'],
      ['Admin panels', ' your staff can actually use'],
    ],
    tags: ['Web Apps', 'Dashboards', 'Portals', 'Internal Tools'],
    metaLeft: 'Built in rounds',
    metaRight: 'Working version each round',
    button: 'Discuss Your Software',
  },
];

const showcase = [
  {
    label: 'Concept · Institute Website',
    title: 'An institute website that answers before the phone rings',
    text: 'Courses, fees, timings and admission enquiry in one clear place — so parents and students find answers themselves, and your front desk repeats itself less.',
    chips: ['Concept', 'Admissions', 'Mobile-First'],
    tone: 'orange',
    icon: BrowserIcon,
    panelTitle: 'Institute Website',
    panelLines: ['Courses & Fees', 'Admission Enquiry', 'Notice Board'],
  },
  {
    label: 'Concept · Business Dashboard',
    title: 'One screen for sales, stock and pending work',
    text: 'The numbers you check every morning, on one tidy dashboard — no digging through registers and loose spreadsheets to know how the business is doing.',
    chips: ['Concept', 'Reports', 'Role Access'],
    tone: 'green',
    icon: DashboardIcon,
    panelTitle: 'Business Dashboard',
    panelLines: ['Today’s Sales', 'Low Stock Alerts', 'Pending Orders'],
  },
  {
    label: 'Concept · Online Storefront',
    title: 'A shop catalogue customers can actually order from',
    text: 'Categories, clear prices and one proper order form — instead of scattered chat messages, missed items and prices asked again and again.',
    chips: ['Concept', 'Catalogue', 'Order Form'],
    tone: 'blue',
    icon: CartIcon,
    panelTitle: 'Online Storefront',
    panelLines: ['Product Categories', 'Clear Price List', 'Easy Ordering'],
  },
];

const techCards = [
  'React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js',
  'MySQL', 'WordPress', 'GitHub', 'Vite', 'REST APIs',
];

const services = [
  {
    icon: BrowserIcon, tone: 'orange', title: 'Business Websites',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=900&auto=format&fit=crop',
    text: 'Your shopfront on the internet — clear pages that turn visitors into enquiries, on every phone.',
  },
  {
    icon: AppIcon, tone: 'blue', title: 'Web Applications',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=900&auto=format&fit=crop',
    text: 'Logins, bookings and applications — the working software behind your website.',
  },
  {
    icon: DashboardIcon, tone: 'green', title: 'Dashboards & Tools',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop',
    text: 'Sales, stock, fees and pending work on one screen your team can read at a glance.',
  },
  {
    icon: CartIcon, tone: 'orange', title: 'Online Storefronts',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=900&auto=format&fit=crop',
    text: 'A tidy catalogue with categories, prices and one proper order form for your shop.',
  },
  {
    icon: GlobeIcon, tone: 'green', title: 'Hosting & Launch',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900&auto=format&fit=crop',
    text: 'Domain, hosting and deployment in your name, checked page by page before go-live.',
  },
  {
    icon: CareIcon, tone: 'blue', title: 'Care & Maintenance',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop',
    text: 'Updates, backups, small changes and quick fixes — one person who knows your project.',
  },
];

/* Proper SDLC — Software Development Life Cycle, phase by phase. */
const process = [
  {
    title: 'Requirement Analysis',
    text: 'We gather and document exactly what your software must do — features, users and business goals — before anything is built.',
  },
  {
    title: 'Planning',
    text: 'Scope, timeline, technology and cost are fixed in writing, with risks identified early. No surprises later.',
  },
  {
    title: 'Design',
    text: 'System architecture, database structure and screen designs are prepared and approved by you before coding starts.',
  },
  {
    title: 'Development',
    text: 'Our developers write clean, modular code phase by phase, with working versions shared for your review.',
  },
  {
    title: 'Testing',
    text: 'Every feature is tested for bugs, speed, security and mobile behaviour, and defects are fixed before release.',
  },
  {
    title: 'Deployment',
    text: 'The tested software is launched on your domain and hosting, verified page by page at go-live.',
  },
  {
    title: 'Maintenance',
    text: 'After launch we monitor, update and improve the software, with support from the same people who built it.',
  },
];

const techRows = [
  ['React', 'JavaScript', 'HTML5', 'CSS3', 'Vite', 'Node.js'],
  ['MySQL', 'WordPress', 'GitHub', 'REST APIs', 'Responsive Design', 'SEO Basics'],
];

/* Brand icons from Simple Icons CDN; generic glyphs for concepts. */
const TECH_ICON_SLUGS = {
  React: 'react',
  JavaScript: 'javascript',
  HTML5: 'html5',
  CSS3: 'css',
  'Node.js': 'nodedotjs',
  MySQL: 'mysql',
  WordPress: 'wordpress',
  GitHub: 'github',
  Vite: 'vite',
};
const TECH_FALLBACK_ICONS = {
  'REST APIs': CodeIcon,
  'Responsive Design': GlobeIcon,
  'SEO Basics': SearchIcon,
};

function TechIcon({ name }) {
  const slug = TECH_ICON_SLUGS[name];
  if (slug) {
    return (
      <img
        className="tech-icon"
        src={`https://cdn.simpleicons.org/${slug}`}
        alt=""
        width="26"
        height="26"
        loading="lazy"
      />
    );
  }
  const Fallback = TECH_FALLBACK_ICONS[name] || CodeIcon;
  return (
    <span className="tech-icon tech-icon-fallback" aria-hidden="true">
      <Fallback />
    </span>
  );
}

const statCards = [
  { pill: 'What We Offer', icon: AppIcon, tone: 'orange', value: '6', suffix: '+', label: 'Services Under One Roof', caption: 'Websites to dashboards, one team.' },
  { pill: 'Standard Build', icon: BrowserIcon, tone: 'green', value: '5', suffix: '', label: 'Pages in a Standard Site', caption: 'Home to Contact, written with you.' },
  { pill: 'Every Build', icon: GlobeIcon, tone: 'blue', value: '100', suffix: '%', label: 'Mobile Responsive', caption: 'Checked on real phone sizes.' },
  { pill: 'After Launch', icon: UsersIcon, tone: 'orange', value: '1', suffix: '-to-1', label: 'Direct Support', caption: 'You speak with the builder.' },
];

const industries = [
  {
    tone: 'orange', icon: BrowserIcon, pill: 'Institutes & Coaching',
    title: 'Websites that handle admission season',
    text: 'Courses, fees, results and enquiry forms — clear for parents, easy for your office to update.',
  },
  {
    tone: 'green', icon: CartIcon, pill: 'Shops & Retail',
    title: 'Catalogues customers order from',
    text: 'Price lists and order forms that end the daily “price kya hai?” messages.',
  },
  {
    tone: 'blue', icon: ClockIcon, pill: 'Clinics & Services',
    title: 'Appointments without phone tag',
    text: 'Timings, services and booking requests in one place your patients can trust.',
  },
  {
    tone: 'green', icon: DashboardIcon, pill: 'Local Companies',
    title: 'Dashboards owners actually open',
    text: 'Sales, stock and pending work — the morning numbers, without spreadsheet digging.',
  },
  {
    tone: 'orange', icon: UsersIcon, pill: 'Consultants & Pros',
    title: 'A presence that builds trust',
    text: 'Your work, your process and an easy way to reach you — presented properly.',
  },
  {
    tone: 'blue', icon: RocketIcon, pill: 'New Businesses',
    title: 'Start online, start right',
    text: 'Domain to launch, one fixed-scope build — no agency maze, no surprise bills.',
  },
];

const commitments = [
  'Scope, timeline and price in writing before work begins. No surprise bills, ever.',
  'We explain everything in plain language — you will always know what is being built and why.',
  'Your domain, your content, your code. Nothing is held hostage if you ever move on.',
  'If a smaller build solves your problem, we will suggest the smaller build.',
  'Support after launch comes from the same people who built your project.',
  'We would rather say no honestly than take work we cannot do well.',
];

function VisualPanel({ tone, icon: Icon, title, lines }) {
  return (
    <div className={`visual-panel visual-panel-${tone}`} aria-hidden="true">
      <span className="visual-panel-icon">
        <Icon className="icon icon-xl" />
      </span>
      <span className="visual-panel-card">
        <strong>{title}</strong>
        {lines.map((line) => (
          <span className="visual-panel-line" key={line}>
            <i />
            {line}
          </span>
        ))}
      </span>
    </div>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [heroVideoSrc, setHeroVideoSrc] = useState(null);
  const heroVideoRef = useRef(null);

  /* Load the hero coding video lazily so first paint stays fast. */
  useEffect(() => {
    let alive = true;
    import('../heroVideo.js').then((mod) => {
      if (alive) setHeroVideoSrc(mod.heroVideo);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* iOS needs an explicit play() when the source arrives after mount. */
  useEffect(() => {
    if (heroVideoSrc && heroVideoRef.current) {
      heroVideoRef.current.muted = true;
      heroVideoRef.current.play().catch(() => {});
    }
  }, [heroVideoSrc]);
  const current = showcase[slide];
  const move = (dir) =>
    setSlide((value) => (value + dir + showcase.length) % showcase.length);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroPoster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <video
          ref={heroVideoRef}
          className="hero-video"
          src={heroVideoSrc || undefined}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-inner">
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            Jamshedpur, India
          </p>
          <h1 className="hero-title">
            <Grad>Websites &amp; Software</Grad>
            <br />
            for Growing Businesses
          </h1>
          <p className="hero-lead">
            Premium websites and business software, built honestly.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Start Your Project
              <ArrowRight className="icon icon-sm" />
            </Link>
            <Link to="/services" className="btn btn-hero-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 1. Why choose us ---------- */}
      <section className="section">
        <div className="container">
          <Eyebrow>Why Choose Vinayak Software</Eyebrow>
          <h2 className="section-title section-title-left">
            A small studio that builds <Grad>properly</Grad>
          </h2>
          <div className="why-copy">
            <p>
              Plenty of businesses still run on paper registers, WhatsApp threads and
              spreadsheets nobody fully trusts — not because better tools do not exist, but
              because getting them built felt <strong>expensive, confusing, or risky</strong>.
            </p>
            <p>
              We close that gap. We sit with you, understand how your business actually runs,
              and build exactly the website or tool that fits — then explain it in{' '}
              <strong>plain language</strong> and stay available after it goes live.
            </p>
            <p>
              Based in <strong>Jamshedpur, Jharkhand</strong>, working with clients wherever
              they are. Distance is never the hard part; communication is, and we take that
              seriously.
            </p>
          </div>
          <div className="capability-grid">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <Link to="/services" className="capability-card" key={item.label}>
                  <span className={`icon-tile icon-tile-${item.tone}`}>
                    <Icon className="icon icon-md" />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 2. Two offering cards ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="What We Build"
            title={
              <>
                Two ways we can <Grad>help you grow</Grad>
              </>
            }
            lead="Start with a website, or go straight to the software behind it. Either way, the quote is fixed in writing before we begin."
          />
          <div className="offering-grid">
            {offerings.map((offer) => (
              <article className={`offering-card offering-card-${offer.tone}`} key={offer.title}>
                <div className="offering-top">
                  <span className={`offering-badge offering-badge-${offer.tone}`}>
                    {offer.chip}
                  </span>
                  <span className="offering-place">{offer.place}</span>
                </div>
                <h3>{offer.title}</h3>
                <p className="offering-intro">{offer.intro}</p>
                <ul className="tick-list">
                  {offer.points.map(([bold, rest]) => (
                    <TickItem key={bold} tone={offer.tone}>
                      <strong>{bold}</strong>
                      {rest}
                    </TickItem>
                  ))}
                </ul>
                <div className="chip-row">
                  {offer.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="offering-meta">
                  <span>{offer.metaLeft}</span>
                  <span>{offer.metaRight}</span>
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

      {/* ---------- 3. Showcase carousel ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <div>
              <Eyebrow pill>Featured Concepts</Eyebrow>
              <h2 className="section-title section-title-left">
                See what we can <Grad>build for you</Grad>
              </h2>
            </div>
            <Link to="/work" className="text-link">
              Explore all work
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>

          <div className="showcase-panel">
            <button
              type="button"
              className="showcase-arrow showcase-arrow-prev"
              onClick={() => move(-1)}
              aria-label="Previous concept"
            >
              <ArrowRight className="icon icon-md icon-flip" />
            </button>

            <div className="showcase-copy" aria-live="polite">
              <p className="showcase-label">{current.label}</p>
              <h3>{current.title}</h3>
              <p className="showcase-text">{current.text}</p>
              <Link to="/work" className="btn btn-primary">
                View Concepts
                <ArrowRight className="icon icon-sm" />
              </Link>
              <p className="showcase-note">
                Honest concept builds — your project could be the first real case study here.
              </p>
            </div>

            <div className="showcase-visual">
              <VisualPanel
                tone={current.tone}
                icon={current.icon}
                title={current.panelTitle}
                lines={current.panelLines}
              />
              <div className="showcase-chips">
                {current.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="showcase-arrow showcase-arrow-next"
              onClick={() => move(1)}
              aria-label="Next concept"
            >
              <ArrowRight className="icon icon-md" />
            </button>
          </div>

          <div className="showcase-dots" role="group" aria-label="Choose concept">
            {showcase.map((item, i) => (
              <button
                key={item.label}
                type="button"
                className={`showcase-dot${i === slide ? ' is-active' : ''}`}
                aria-label={`Show concept ${i + 1}: ${item.panelTitle}`}
                aria-pressed={i === slide}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 4. Tech marquee cards ---------- */}
      <section className="section section-marquee">
        <div className="container">
          <h2 className="marquee-heading">
            Built with tools businesses <Grad>already trust</Grad>
          </h2>
        </div>
        <div className="marquee" aria-label="Technologies we work with">
          <div className="marquee-track">
            {[...techCards, ...techCards].map((tech, i) => (
              <span className="tech-card" key={`${tech}-${i}`} aria-hidden={i >= techCards.length}>
                <TechIcon name={tech} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 5. Services grid ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="section-title section-title-left section-title-caps">
            Services that move your <Grad>business forward</Grad>
          </h2>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={`service-card service-card-${service.tone}`} key={service.title}>
                  <span className="service-card-icon" aria-hidden="true">
                    <Icon className="icon icon-xl" />
                  </span>
                  <img className="service-card-img" src={service.image} alt="" loading="lazy" />
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <div className="service-card-reveal">
                      <p>{service.text}</p>
                      <Link to="/services" className="btn btn-blue btn-sm">
                        Read More
                        <ArrowRight className="icon icon-xs" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="center-row">
            <Link to="/services" className="btn btn-primary">
              View More Services
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 6. Process timeline ---------- */}
      <section className="section section-navy">
        <div className="container">
          <SectionHead
            light
            eyebrow="How We Work · SDLC"
            title={
              <>
                A proper SDLC process, <Grad>no surprises</Grad>
              </>
            }
            lead="Every project follows the Software Development Life Cycle — seven clear phases from requirement analysis to maintenance."
          />
          <ol className="process-timeline">
            {process.map((step, i) => (
              <li className={`process-step${i % 2 === 1 ? ' process-step-down' : ''}`} key={step.title}>
                <span className="process-node" aria-hidden="true" />
                <article className="process-card">
                  <p className="process-number">Phase {i + 1}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 7. Tech stack marquee ---------- */}
      <section className="section section-marquee">
        <div className="container">
          <SectionHead
            eyebrow="Our Tech Stack"
            title={
              <>
                Modern tools, <Grad>maintainable code</Grad>
              </>
            }
          />
        </div>
        {techRows.map((row, rowIndex) => (
          <div
            className={`marquee marquee-labels${rowIndex === 1 ? ' marquee-reverse' : ''}`}
            key={row.join('-')}
            aria-label={`Technologies row ${rowIndex + 1}`}
          >
            <div className="marquee-track">
              {[...row, ...row, ...row].map((tech, i) => (
                <span className="tech-label" key={`${tech}-${i}`} aria-hidden={i >= row.length}>
                  <TechIcon name={tech} />
                  <strong>{tech}</strong>
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ---------- 8. Stat cards ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="Why It Works"
            title={
              <>
                Small studio, <Grad>serious standards</Grad>
              </>
            }
          />
          <div className="stat-grid">
            {statCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-card-top">
                    <span className={`stat-pill stat-pill-${stat.tone}`}>{stat.pill}</span>
                    <span className={`icon-tile icon-tile-${stat.tone}`}>
                      <Icon className="icon icon-md" />
                    </span>
                  </div>
                  <p className="stat-value">
                    {stat.value}
                    <span>{stat.suffix}</span>
                  </p>
                  <h3>{stat.label}</h3>
                  <p className="stat-caption">{stat.caption}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 9. Industries cards ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Who We Build For"
            title={
              <>
                Made for businesses <Grad>like yours</Grad>
              </>
            }
            lead="Institutes, shops, clinics and local companies — the same careful build, shaped around your daily work."
          />
          <div className="industry-grid">
            {industries.map((item) => {
              const Icon = item.icon;
              return (
                <article className="industry-card" key={item.title}>
                  <div className={`industry-visual industry-visual-${item.tone}`} aria-hidden="true">
                    <Icon className="icon icon-xl" />
                    <span className="industry-pill">{item.pill}</span>
                  </div>
                  <div className="industry-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link to="/services" className="text-link">
                      Read details
                      <ArrowRight className="icon icon-sm" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 10. Commitments marquee ---------- */}
      <section className="section section-commitments">
        <div className="container">
          <Eyebrow>Our Commitments</Eyebrow>
          <h2 className="section-title section-title-left">
            Promises we <Grad>build by</Grad>
          </h2>
        </div>
        <div className="marquee marquee-cards" aria-label="Our commitments">
          <div className="marquee-track">
            {[...commitments, ...commitments].map((text, i) => (
              <figure
                className="commitment-card"
                key={`${text}-${i}`}
                aria-hidden={i >= commitments.length}
              >
                <span className="commitment-quote" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote>{text}</blockquote>
                <figcaption>
                  <span className="commitment-avatar" aria-hidden="true">V</span>
                  <span>
                    <strong>Vinayak Software</strong>
                    <small>Our Commitment</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
