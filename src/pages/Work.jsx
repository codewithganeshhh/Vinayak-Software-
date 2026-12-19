import { useState } from 'react';
import { CtaBand, Grad, PageHero, SectionHead } from '../components/shared.jsx';
import { CheckIcon } from '../components/icons.jsx';

/**
 * These are concept projects — the kinds of builds Vinayak Software
 * offers — labelled honestly as concepts, not client work.
 */
const concepts = [
  {
    category: 'Websites',
    title: 'Institute website with course pages',
    url: 'institute.example.in',
    problem:
      'A training institute gets most enquiries by phone because its courses, timings and fees are nowhere online.',
    build:
      'A fast, mobile-first website: course pages with clear fees, an enquiry form, and a notice section staff can update themselves.',
    features: ['Course & fee pages', 'Enquiry form', 'Notice board', 'WhatsApp contact'],
    tone: 'orange',
  },
  {
    category: 'Dashboards',
    title: 'Business dashboard for daily numbers',
    url: 'dashboard.example.in',
    problem:
      'An owner checks sales from three registers and a spreadsheet, and still is not sure of the day\u2019s total.',
    build:
      'One dashboard where staff enter the day\u2019s sales and stock, and the owner sees totals, pending payments and trends at a glance.',
    features: ['Daily sales entry', 'Pending payments', 'Stock view', 'Excel export'],
    tone: 'green',
  },
  {
    category: 'Storefronts',
    title: 'Online storefront for a local shop',
    url: 'shop.example.in',
    problem:
      'A shop takes orders over WhatsApp chats that get buried, and customers keep asking for the price list.',
    build:
      'A simple catalogue website with categories, prices and an order form that sends a tidy, complete order instead of scattered messages.',
    features: ['Product catalogue', 'Price list', 'Order form', 'Delivery areas'],
    tone: 'blue',
  },
  {
    category: 'Web Apps',
    title: 'Booking system for appointments',
    url: 'book.example.in',
    problem:
      'Appointments are written in a diary, double-bookings happen, and customers call just to confirm.',
    build:
      'An online booking page with real time slots, instant confirmation, and an admin view for the day\u2019s schedule.',
    features: ['Time-slot booking', 'Confirmations', 'Day schedule view', 'Customer records'],
    tone: 'green',
  },
  {
    category: 'Websites',
    title: 'Company website that brings enquiries',
    url: 'company.example.in',
    problem:
      'A local company is invisible online; customers who hear its name find nothing and move on.',
    build:
      'A five-page website that says clearly what the company does, shows its services, and makes calling or writing one tap away.',
    features: ['5 clear pages', 'Services showcase', 'Enquiry form', 'Map & directions'],
    tone: 'blue',
  },
  {
    category: 'Web Apps',
    title: 'Admission portal for an institute',
    url: 'admissions.example.in',
    problem:
      'Admission forms arrive on paper, get lost, and staff re-type everything into a spreadsheet.',
    build:
      'An online admission form with document upload, an application list for staff, and status updates for students.',
    features: ['Online application', 'Document upload', 'Staff review list', 'Status updates'],
    tone: 'orange',
  },
];

const filters = ['All', 'Websites', 'Web Apps', 'Dashboards', 'Storefronts'];

function BrowserCard({ concept }) {
  return (
    <article className="work-card">
      <div className={`work-visual work-visual-${concept.tone}`} aria-hidden="true">
        <div className="work-visual-bar">
          <span className="dot dot-red" />
          <span className="dot dot-amber" />
          <span className="dot dot-green" />
          <span className="work-url">{concept.url}</span>
        </div>
        <div className="work-visual-body">
          <span className="work-visual-kicker" />
          <span className="work-visual-headline" />
          <span className="work-visual-line" />
          <span className="work-visual-line work-visual-line-short" />
          <div className="work-visual-row">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="work-card-body">
        <div className="work-card-meta">
          <span className={`chip chip-${concept.tone}`}>{concept.category}</span>
          <span className="concept-label">Concept</span>
        </div>
        <h2>{concept.title}</h2>
        <p>
          <strong>The problem.</strong> {concept.problem}
        </p>
        <p>
          <strong>What we would build.</strong> {concept.build}
        </p>
        <ul className="work-features">
          {concept.features.map((feature) => (
            <li key={feature}>
              <CheckIcon className="icon icon-xs" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');
  const visible = concepts.filter((concept) => {
    const matchesFilter = activeFilter === 'All' || concept.category === activeFilter;
    const haystack = `${concept.title} ${concept.category} ${concept.features.join(' ')}`.toLowerCase();
    return matchesFilter && haystack.includes(query.trim().toLowerCase());
  });

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            The kind of work <Grad>we do</Grad>
          </>
        }
        lead="Below are concept projects — honest examples of the builds we offer, shown so you can picture your own. As client projects launch, they will take this page over."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <label className="filter-search">
              <span className="sr-only">Search concept projects</span>
              <input
                type="search"
                placeholder="Search concepts…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          <div className="filter-row" role="group" aria-label="Filter concept projects by type">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill${activeFilter === filter ? ' is-active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          </div>

          <p className="filter-count" role="status">
            Showing {visible.length} of {concepts.length} concept projects
            {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}.
          </p>

          {visible.length > 0 ? (
            <div className="work-grid">
              {visible.map((concept) => (
                <BrowserCard concept={concept} key={concept.title} />
              ))}
            </div>
          ) : (
            <p className="work-empty">
              No concept matches that search yet — try a different word, or ask us about
              building it.
            </p>
          )}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="Your Project Here"
            title={
              <>
                Be our first <Grad>case study</Grad>
              </>
            }
            lead="Every studio starts somewhere. If you are an early client, you get our full attention and founding-client pricing — and your project becomes the first real case study on this page."
          />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Have a project in <Grad>mind?</Grad>
          </>
        }
        text="Describe it in a few lines. We will tell you honestly whether we are the right people to build it."
        buttonLabel="Discuss Your Project"
      />
    </>
  );
}
