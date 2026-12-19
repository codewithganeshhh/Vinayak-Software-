import { Eyebrow, PageHero, CtaBand } from '../components/shared.jsx';
import {
  BrowserIcon,
  AppIcon,
  DashboardIcon,
  CareIcon,
  CheckIcon,
} from '../components/icons.jsx';

const services = [
  {
    icon: BrowserIcon,
    title: 'Business websites',
    summary:
      'Your shopfront on the internet. We design websites that explain what you do in seconds, look right on every phone, and turn visitors into enquiries.',
    includes: [
      'Home, about, services and contact pages — written with you, not for you',
      'Mobile-first design that loads quickly even on slow connections',
      'Enquiry forms, WhatsApp links and maps where they help',
      'Domain, hosting and launch handled end to end',
    ],
    goodFor: 'Institutes, clinics, shops, consultants and local companies',
  },
  {
    icon: AppIcon,
    title: 'Web applications',
    summary:
      'When a website is not enough — when people need to log in, book, apply, pay or track something — we build the application behind it.',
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
    title: 'Dashboards & internal tools',
    summary:
      'One screen that answers “how is the business doing?” — sales, stock, fees, attendance or pending work, without digging through files.',
    includes: [
      'Reports and charts built around the numbers you check daily',
      'Data entry screens that replace registers and loose sheets',
      'Role-based access, so staff see only what they should',
      'Exports to Excel or PDF when you need them',
    ],
    goodFor: 'Owners and managers who run on spreadsheets today',
  },
  {
    icon: CareIcon,
    title: 'Care & maintenance',
    summary:
      'Software needs looking after. We keep your site updated, backed up and working — and make the small changes you keep meaning to ask for.',
    includes: [
      'Regular updates, backups and security checks',
      'Content changes: prices, photos, notices, new pages',
      'Uptime monitoring and quick fixes when something breaks',
      'One point of contact who already knows your project',
    ],
    goodFor: 'Anyone whose website was built once and then forgotten',
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="Services"
        title="What we can build for you."
        lead="Four services, one standard: it should work well, read clearly, and still be easy to maintain next year. Prices depend on scope — ask us and we will give you a straight number."
      />

      <section className="section section-flush-top">
        <div className="container">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <article className="service-detail" key={service.title}>
                <div className="service-detail-head">
                  <span className="service-detail-index">0{i + 1}</span>
                  <span className="service-row-icon">
                    <Icon className="icon icon-lg" />
                  </span>
                  <h2>{service.title}</h2>
                </div>
                <div className="service-detail-body">
                  <p className="service-detail-summary">{service.summary}</p>
                  <ul className="check-list">
                    {service.includes.map((item) => (
                      <li key={item}>
                        <CheckIcon className="icon icon-sm check-icon" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="service-detail-for">
                    <span>Good for</span>
                    {service.goodFor}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container narrow">
          <Eyebrow index="02">Not sure which one?</Eyebrow>
          <h2 className="section-title">Start with the problem, not the product.</h2>
          <p className="lead-paragraph">
            You do not need to know whether you need a website, an app or a dashboard. Tell us
            what is slow, manual or confusing in your business today, and we will suggest the
            smallest thing that fixes it — even if that turns out to be “you do not need software
            for this yet.”
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
