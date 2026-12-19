import { Eyebrow, PageHero, CtaBand } from '../components/shared.jsx';
import { CheckIcon } from '../components/icons.jsx';

/**
 * These are concept projects — the kinds of builds Vinayak Software
 * offers — labelled honestly as concepts, not client work.
 */
const concepts = [
  {
    tag: 'Concept · Website',
    title: 'Institute website with course pages',
    problem:
      'A training institute gets most enquiries by phone because its courses, timings and fees are nowhere online.',
    build:
      'A fast, mobile-first website: course pages with clear fees, an enquiry form, and a notice section staff can update themselves.',
    features: ['Course & fee pages', 'Enquiry form', 'Notice board', 'WhatsApp contact'],
    tone: 'green',
  },
  {
    tag: 'Concept · Dashboard',
    title: 'Business dashboard for daily numbers',
    problem:
      'An owner checks sales from three registers and a spreadsheet, and still is not sure of the day’s total.',
    build:
      'One dashboard where staff enter the day’s sales and stock, and the owner sees totals, pending payments and trends at a glance.',
    features: ['Daily sales entry', 'Pending payments', 'Stock view', 'Excel export'],
    tone: 'marigold',
  },
  {
    tag: 'Concept · Storefront',
    title: 'Online storefront for a local shop',
    problem:
      'A shop takes orders over WhatsApp chats that get buried, and customers keep asking for the price list.',
    build:
      'A simple catalogue website with categories, prices and an order form that sends a tidy, complete order instead of scattered messages.',
    features: ['Product catalogue', 'Price list', 'Order form', 'Delivery areas'],
    tone: 'ink',
  },
  {
    tag: 'Concept · Web app',
    title: 'Booking system for appointments',
    problem:
      'Appointments are written in a diary, double-bookings happen, and customers call just to confirm.',
    build:
      'An online booking page with real time slots, instant confirmation, and an admin view for the day’s schedule.',
    features: ['Time-slot booking', 'Confirmations', 'Day schedule view', 'Customer records'],
    tone: 'green',
  },
];

export default function Work() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="Work"
        title="The kind of work we do."
        lead="Below are concept projects — honest examples of the builds we offer, shown so you can picture your own. As client projects launch, they will take this page over."
      />

      <section className="section section-flush-top">
        <div className="container">
          <div className="work-grid">
            {concepts.map((concept) => (
              <article className="work-card" key={concept.title}>
                <div className={`work-visual work-visual-${concept.tone}`} aria-hidden="true">
                  <div className="work-visual-bar">
                    <span /><span /><span />
                  </div>
                  <div className="work-visual-body">
                    <span className="work-visual-headline" />
                    <span className="work-visual-line" />
                    <span className="work-visual-line work-visual-line-short" />
                    <div className="work-visual-row">
                      <span /><span /><span />
                    </div>
                  </div>
                </div>
                <div className="work-card-body">
                  <p className="work-tag">{concept.tag}</p>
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
                        <CheckIcon className="icon icon-xs check-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="work-note">
            <Eyebrow index="02">Your project here</Eyebrow>
            <p>
              Every studio starts somewhere. If you are an early client, you get our full
              attention and founding-client pricing — and your project becomes the first real
              case study on this page.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a project in mind?"
        text="Describe it in a few lines. We will tell you honestly whether we are the right people to build it."
      />
    </>
  );
}
