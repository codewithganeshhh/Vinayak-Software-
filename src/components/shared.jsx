import { Link } from 'react-router-dom';
import { ArrowRight, CheckIcon } from './icons.jsx';

/** Gradient-highlighted words inside a headline. */
export function Grad({ children }) {
  return <span className="grad-text">{children}</span>;
}

/** Small uppercase eyebrow label, optionally as a pale pill with a dot. */
export function Eyebrow({ children, pill = false, light = false, center = false }) {
  const classes = [
    'eyebrow',
    pill ? 'eyebrow-pill' : '',
    light ? 'eyebrow-light' : '',
    center ? 'eyebrow-center' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <p className={classes}>
      {pill && <span className="eyebrow-dot" aria-hidden="true" />}
      {children}
    </p>
  );
}

/** Centred section heading with eyebrow + gradient underline bar. */
export function SectionHead({ eyebrow, title, lead, light = false }) {
  return (
    <div className={`section-head${light ? ' section-head-light' : ''}`}>
      {eyebrow && (
        <Eyebrow pill center light={light}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="section-title">{title}</h2>
      <span className="title-bar" aria-hidden="true" />
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

/** Inner-page banner: dark navy, orange eyebrow, white heading. */
export function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow page-hero-glow-orange" aria-hidden="true" />
      <div className="page-hero-glow page-hero-glow-green" aria-hidden="true" />
      <div className="container page-hero-inner">
        <Eyebrow pill light>
          {eyebrow}
        </Eyebrow>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </section>
  );
}

/** Checklist item with a tick in a tinted circle. */
export function TickItem({ children, tone = 'orange' }) {
  return (
    <li className="tick-item">
      <span className={`tick-circle tick-circle-${tone}`} aria-hidden="true">
        <CheckIcon className="icon icon-xs" />
      </span>
      <span>{children}</span>
    </li>
  );
}

/** Closing call-to-action band. */
export function CtaBand({
  title = (
    <>
      Have a project in <Grad>mind?</Grad>
    </>
  ),
  text = 'Tell us what you are trying to do. We will reply with honest next steps, a rough timeline and a clear quote — no obligation.',
  buttonLabel = 'Get a Free Quote',
}) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-card">
          <div className="cta-glow cta-glow-orange" aria-hidden="true" />
          <div className="cta-glow cta-glow-green" aria-hidden="true" />
          <div className="cta-copy">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link to="/contact" className="btn btn-primary btn-lg">
            {buttonLabel}
            <ArrowRight className="icon icon-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}
