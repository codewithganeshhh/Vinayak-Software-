import { Link } from 'react-router-dom';
import { ArrowRight } from './icons.jsx';

/** Numbered section label, e.g. "01 — What we do". */
export function Eyebrow({ index, children, light = false }) {
  return (
    <p className={`eyebrow${light ? ' eyebrow-light' : ''}`}>
      {index && <span className="eyebrow-index">{index}</span>}
      <span className="eyebrow-rule" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Inner-page header: eyebrow, big serif title, one plain paragraph. */
export function PageHero({ index, eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </section>
  );
}

/** Closing call-to-action band used at the foot of inner pages. */
export function CtaBand({
  title = 'Have something to build?',
  text = 'Tell us what you are trying to do. We will reply with honest next steps, a rough timeline, and what it would cost — no obligation.',
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to="/contact" className="btn btn-light">
          Start a conversation
          <ArrowRight className="icon icon-sm" />
        </Link>
      </div>
    </section>
  );
}
