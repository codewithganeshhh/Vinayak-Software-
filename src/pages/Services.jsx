import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand, Grad, PageHero, SectionHead, TickItem } from '../components/shared.jsx';
import {
  AppIcon,
  ArrowRight,
  BrowserIcon,
  CareIcon,
  CartIcon,
  ClockIcon,
  DashboardIcon,
  GlobeIcon,
  MessageIcon,
  ShieldIcon,
} from '../components/icons.jsx';

const services = [
  {
    icon: BrowserIcon,
    tone: 'orange',
    title: 'Business Websites',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1100&auto=format&fit=crop',
    summary:
      'Your shopfront on the internet. We design websites that explain what you do in seconds, look right on every phone, and turn visitors into enquiries.',
    includes: [
      'Home, about, services and contact pages — written with you',
      'Mobile-first design that loads fast on slow connections',
      'Enquiry forms, WhatsApp links and maps where they help',
      'Domain, hosting and launch handled end to end',
    ],
    goodFor: 'Institutes, clinics, shops, consultants and local companies',
  },
  {
    icon: AppIcon,
    tone: 'blue',
    title: 'Web Applications',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1100&auto=format&fit=crop',
    summary:
      'When a website is not enough — when people need to log in, book, apply or track something — we build the application behind it.',
    includes: [
      'Customer or student portals with secure logins',
      'Booking, admission and application workflows',
      'Admin panels your staff can actually use',
      'Built with React, so it stays fast as it grows',
    ],
    goodFor: 'Businesses moving a manual process online',
  },
  {
    icon: DashboardIcon,
    tone: 'green',
    title: 'Dashboards & Internal Tools',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1100&auto=format&fit=crop',
    summary:
      'One screen that answers “how is the business doing?” — sales, stock, fees, attendance or pending work, without digging through files.',
    includes: [
      'Reports and charts around the numbers you check daily',
      'Data-entry screens that replace registers and loose sheets',
      'Role-based access, so staff see only what they should',
      'Exports to Excel or PDF when you need them',
    ],
    goodFor: 'Owners and managers who run on spreadsheets today',
  },
  {
    icon: CartIcon,
    tone: 'orange',
    title: 'Online Storefronts',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1100&auto=format&fit=crop',
    summary:
      'A tidy catalogue for your shop, with categories, prices and an order form that sends a complete order — not scattered chat messages.',
    includes: [
      'Product catalogue with categories and clear prices',
      'Order form with delivery areas and timings',
      'Price-list pages customers can share easily',
      'Simple updates when stock or prices change',
    ],
    goodFor: 'Local shops taking orders over WhatsApp today',
  },
  {
    icon: GlobeIcon,
    tone: 'green',
    title: 'Hosting & Launch',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1100&auto=format&fit=crop',
    summary:
      'The unglamorous part, handled properly: domain, hosting, deployment and the checks that make a launch boring in the best way.',
    includes: [
      'Domain and hosting set up in your name',
      'Deployment to fast, reliable static hosting',
      'Basic search setup: titles, descriptions, sitemap basics',
      'A launch checklist, verified page by page',
    ],
    goodFor: 'Anyone who has a site but is not live yet',
  },
  {
    icon: CareIcon,
    tone: 'blue',
    title: 'Care & Maintenance',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1100&auto=format&fit=crop',
    summary:
      'Software needs looking after. We keep your site updated, backed up and working — and make the small changes you keep meaning to ask for.',
    includes: [
      'Regular updates, backups and security checks',
      'Content changes: prices, photos, notices, new pages',
      'Quick fixes when something breaks',
      'One point of contact who already knows your project',
    ],
    goodFor: 'Anyone whose website was built once and then forgotten',
  },
];

const websitePlans = [
  {
    name: 'Starter Website',
    tagline: 'For a first proper presence online',
    price: 'Custom quote',
    note: 'Fixed scope, agreed in writing before we start',
    points: [
      'Up to 5 pages: Home, About, Services, Work, Contact',
      'Mobile-first, search-friendly design',
      'Enquiry form and contact details',
      'Domain, hosting and launch included',
    ],
    featured: false,
  },
  {
    name: 'Business Build',
    tagline: 'Website plus the tools behind it',
    price: 'Custom quote',
    note: 'Scoped in rounds, with a working version each round',
    points: [
      'Everything in Starter Website',
      'Web app, dashboard or storefront features',
      'Logins, admin panel and data entry screens',
      'Staff walkthrough at launch',
    ],
    featured: true,
  },
  {
    name: 'Care Plan',
    tagline: 'Ongoing help after launch',
    price: 'Monthly plan',
    note: 'Simple monthly arrangement, cancel anytime',
    points: [
      'Updates, backups and security checks',
      'Small content changes included',
      'Quick fixes when something breaks',
      'Direct support from the builder',
    ],
    featured: false,
  },
];

const softwarePlans = [
  {
    name: 'Dashboard Build',
    tagline: 'Your daily numbers, one screen',
    price: 'Custom quote',
    note: 'Scoped around the reports you actually check',
    points: [
      'Sales, stock, fees or attendance views',
      'Simple data-entry screens for staff',
      'Role-based access for your team',
      'Excel and PDF exports included',
    ],
    featured: false,
  },
  {
    name: 'Web App Build',
    tagline: 'Portals, bookings and workflows',
    price: 'Custom quote',
    note: 'Built in rounds, working version each round',
    points: [
      'Secure logins for customers or students',
      'Booking, admission or application flows',
      'Admin panel your staff can use',
      'Training walkthrough at launch',
    ],
    featured: true,
  },
  {
    name: 'Care & Support',
    tagline: 'We look after it after launch',
    price: 'Monthly plan',
    note: 'Simple monthly arrangement, cancel anytime',
    points: [
      'Updates, backups and security checks',
      'Small changes and improvements',
      'Quick fixes when something breaks',
      'Direct support from the builder',
    ],
    featured: false,
  },
];

const planCategories = [
  { id: 'websites', label: 'Websites', plans: websitePlans },
  { id: 'software', label: 'Software & Dashboards', plans: softwarePlans },
];

const assurances = [
  {
    icon: MessageIcon,
    tone: 'orange',
    title: 'Quote before work',
    text: 'Scope, timeline and price in writing before anything begins. No surprise bills.',
  },
  {
    icon: ClockIcon,
    tone: 'green',
    title: 'Honest timelines',
    text: 'We tell you how long it will really take — and update you if that ever changes.',
  },
  {
    icon: ShieldIcon,
    tone: 'blue',
    title: 'You own it',
    text: 'Your domain, your content, your code. Nothing is held hostage if you move on.',
  },
];

function ServiceVisual({ service }) {
  const Icon = service.icon;
  return (
    <div className="zigzag-visual" aria-hidden="true">
      <img className="zigzag-visual-img" src={service.image} alt="" loading="lazy" />
      <span className="zigzag-visual-icon">
        <Icon className="icon icon-lg" />
      </span>
    </div>
  );
}

export default function Services() {
  const [category, setCategory] = useState('websites');
  const engagements =
    planCategories.find((item) => item.id === category)?.plans ?? websitePlans;
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            What we can <Grad>build for you</Grad>
          </>
        }
        lead="One standard across everything: it should work well, read clearly, and still be easy to maintain next year. Prices depend on scope — ask us and we will give you a straight number."
      />

      <section className="section">
        <div className="container zigzag-list">
          {services.map((service, i) => (
            <article
              className={`zigzag-row${i % 2 === 1 ? ' zigzag-row-reverse' : ''}`}
              key={service.title}
            >
              <ServiceVisual service={service} />
              <div className="zigzag-copy">
                <span className={`offering-badge offering-badge-${service.tone}`}>
                  Service 0{i + 1}
                </span>
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <ul className="tick-list">
                  {service.includes.map((item) => (
                    <TickItem key={item} tone={service.tone === 'blue' ? 'blue' : service.tone}>
                      {item}
                    </TickItem>
                  ))}
                </ul>
                <p className="zigzag-for">
                  <strong>Good for:</strong> {service.goodFor}
                </p>
                <Link to="/contact" className="btn btn-navy">
                  Discuss This Service
                  <ArrowRight className="icon icon-sm" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="Ways to Work With Us"
            title={
              <>
                Simple, honest <Grad>engagements</Grad>
              </>
            }
            lead="No invented price tags. Every project is quoted on its actual scope — these are the three shapes most work takes."
          />
          <div className="plan-toggle" role="group" aria-label="Choose engagement type">
            {planCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`plan-toggle-btn${category === item.id ? ' is-active' : ''}`}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="plan-grid">
            {engagements.map((plan) => (
              <article
                className={`plan-card${plan.featured ? ' plan-card-featured' : ''}`}
                key={plan.name}
              >
                {plan.featured && <span className="plan-badge">Most Popular</span>}
                <h3>{plan.name}</h3>
                <p className="plan-tagline">{plan.tagline}</p>
                <p className="plan-price">{plan.price}</p>
                <p className="plan-note">{plan.note}</p>
                <ul className="tick-list">
                  {plan.points.map((point) => (
                    <TickItem key={point} tone={plan.featured ? 'orange' : 'green'}>
                      {point}
                    </TickItem>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`btn btn-block ${plan.featured ? 'btn-primary' : 'btn-navy'}`}
                >
                  Ask for a Quote
                  <ArrowRight className="icon icon-sm" />
                </Link>
              </article>
            ))}
          </div>

          <div className="assurance-grid">
            {assurances.map((item) => {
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

          <div className="quote-strip">
            <div>
              <h3>Need something different?</h3>
              <p>Tell us the problem — we will scope a custom build and quote it in writing.</p>
            </div>
            <Link to="/contact" className="btn btn-navy">
              Ask for a Custom Quote
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-narrow">
        <div className="container narrow center-copy">
          <SectionHead
            eyebrow="Not Sure Which One?"
            title={
              <>
                Start with the <Grad>problem</Grad>, not the product
              </>
            }
            lead="You do not need to know whether you need a website, an app or a dashboard. Tell us what is slow, manual or confusing today, and we will suggest the smallest thing that fixes it — even if that is “you do not need software for this yet.”"
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
