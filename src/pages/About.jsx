import { Link } from 'react-router-dom';
import { Eyebrow, PageHero, CtaBand } from '../components/shared.jsx';
import { ArrowUpRight, CheckIcon } from '../components/icons.jsx';

const values = [
  {
    title: 'Clarity over cleverness',
    text: 'A page a customer understands in five seconds beats a clever one they have to decode. We choose the clear option, every time.',
  },
  {
    title: 'Respect for your money',
    text: 'Most of our clients are small businesses spending carefully. We would rather build a smaller thing well than sell you a bigger thing you do not need.',
  },
  {
    title: 'Work we can sign',
    text: 'If our name is on it, it should load fast, read well, and still make sense a year from now. We do not ship work we would be embarrassed to show.',
  },
];

const toolkit = [
  'React & modern JavaScript',
  'Responsive, mobile-first design',
  'Forms, logins & dashboards',
  'Hosting, domains & deployment',
  'Search-friendly page structure',
  'Ongoing updates & support',
];

export default function About() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About"
        title="A small software studio in Jamshedpur."
        lead="Vinayak Software builds websites and business software for companies that want a dependable partner — not a vendor who disappears after delivery."
      />

      <section className="section section-flush-top">
        <div className="container about-grid">
          <div className="about-copy">
            <Eyebrow index="02">Why we exist</Eyebrow>
            <h2 className="section-title">Good software should not feel complicated.</h2>
            <p>
              Plenty of businesses around us still run on paper registers, WhatsApp threads and
              spreadsheets nobody fully trusts — not because better tools do not exist, but
              because getting them built felt expensive, confusing, or risky.
            </p>
            <p>
              We started Vinayak Software to close that gap. We sit with you, understand how your
              business actually runs, and build exactly the website or tool that fits — then we
              explain it in plain language and stay available after it goes live.
            </p>
            <p>
              We are based in Jamshedpur, Jharkhand, and work with clients wherever they are.
              Distance has never been the hard part; communication is, and we take that seriously.
            </p>
          </div>

          <aside className="about-panel" aria-label="What we work with">
            <p className="about-panel-title">What we work with</p>
            <ul className="check-list">
              {toolkit.map((item) => (
                <li key={item}>
                  <CheckIcon className="icon icon-sm check-icon" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="about-panel-foot">
              <span>Based in</span>
              <strong>Jamshedpur, India</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <Eyebrow index="03">What we value</Eyebrow>
          <h2 className="section-title section-title-spaced">Three rules we work by.</h2>
          <div className="values-grid">
            {values.map((value, i) => (
              <article className="value-card" key={value.title}>
                <span className="value-index">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
          <p className="about-cta-line">
            Want to see the kind of things we build?{' '}
            <Link to="/work" className="text-link">
              Look at our work
              <ArrowUpRight className="icon icon-sm" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Tell us about your business."
        text="A short message is enough to start. We will ask the right questions from there."
      />
    </>
  );
}
