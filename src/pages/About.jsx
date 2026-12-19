import { Link } from 'react-router-dom';
import { CtaBand, Eyebrow, Grad, PageHero, SectionHead, TickItem } from '../components/shared.jsx';
import {
  ArrowRight,
  EyeIcon,
  HeartIcon,
  ShieldIcon,
  SparkIcon,
  TargetIcon,
} from '../components/icons.jsx';

const toolkit = [
  'React & modern JavaScript',
  'Responsive, mobile-first design',
  'Forms, logins & dashboards',
  'Hosting, domains & deployment',
  'Search-friendly page structure',
  'Ongoing updates & support',
];

const pillars = [
  {
    icon: TargetIcon,
    tone: 'orange',
    title: 'Our Mission',
    text: 'To make good software reachable for small businesses — websites and tools that are clear, fairly priced and explained in plain language.',
  },
  {
    icon: EyeIcon,
    tone: 'green',
    title: 'Our Vision',
    text: 'A Jamshedpur where every institute, shop and company can be found online and run its daily work without paper registers.',
  },
  {
    icon: HeartIcon,
    tone: 'blue',
    title: 'Our Values',
    text: 'Clarity over cleverness, respect for your money, and work we can sign. If we cannot do it well, we say so before taking it on.',
  },
];

const values = [
  {
    icon: SparkIcon,
    tone: 'orange',
    title: 'Clarity over cleverness',
    text: 'A page a customer understands in five seconds beats a clever one they have to decode. We choose the clear option, every time.',
  },
  {
    icon: HeartIcon,
    tone: 'green',
    title: 'Respect for your money',
    text: 'Most of our clients are small businesses spending carefully. We would rather build a smaller thing well than sell a bigger thing you do not need.',
  },
  {
    icon: ShieldIcon,
    tone: 'blue',
    title: 'Work we can sign',
    text: 'If our name is on it, it should load fast, read well and still make sense a year from now. We do not ship work we would be embarrassed to show.',
  },
];

function CodeEditor() {
  return (
    <div className="code-editor" aria-hidden="true">
      <div className="code-editor-bar">
        <span className="dot dot-red" />
        <span className="dot dot-amber" />
        <span className="dot dot-green" />
        <span className="code-tab code-tab-active">vinayak.js</span>
        <span className="code-tab">values.css</span>
      </div>
      <pre className="code-body">
        <code>
          <span className="tok-comment">{'// Vinayak Software — how we build'}</span>
          {'\n'}
          <span className="tok-keyword">const</span> <span className="tok-name">studio</span>{' '}
          <span className="tok-punct">=</span> <span className="tok-punct">{'{'}</span>
          {'\n  '}
          <span className="tok-prop">base</span>
          <span className="tok-punct">:</span>{' '}
          <span className="tok-string">&apos;Jamshedpur, India&apos;</span>
          <span className="tok-punct">,</span>
          {'\n  '}
          <span className="tok-prop">builds</span>
          <span className="tok-punct">:</span> <span className="tok-punct">[</span>
          <span className="tok-string">&apos;websites&apos;</span>
          <span className="tok-punct">,</span>{' '}
          <span className="tok-string">&apos;web apps&apos;</span>
          <span className="tok-punct">,</span>{' '}
          <span className="tok-string">&apos;dashboards&apos;</span>
          <span className="tok-punct">],</span>
          {'\n  '}
          <span className="tok-prop">promise</span>
          <span className="tok-punct">:</span>{' '}
          <span className="tok-string">&apos;plain language, honest timelines&apos;</span>
          <span className="tok-punct">,</span>
          {'\n  '}
          <span className="tok-prop">support</span>
          <span className="tok-punct">:</span>{' '}
          <span className="tok-string">&apos;direct, after launch too&apos;</span>
          <span className="tok-punct">,</span>
          {'\n'}
          <span className="tok-punct">{'};'}</span>
          {'\n\n'}
          <span className="tok-keyword">export default</span>{' '}
          <span className="tok-name">studio</span>
          <span className="tok-punct">;</span>
        </code>
      </pre>
      <div className="code-editor-foot">
        <span className="code-status-dot" />
        Built in-house · React · Mobile-first
      </div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            A small software studio in <Grad>Jamshedpur</Grad>
          </>
        }
        lead="Vinayak Software builds websites and business software for companies that want a dependable partner — not a vendor who disappears after delivery."
      />

      <section className="section">
        <div className="container about-grid">
          <div className="about-copy">
            <Eyebrow pill>Why We Exist</Eyebrow>
            <h2 className="section-title section-title-left">
              Good software should not feel <Grad>complicated</Grad>
            </h2>
            <p>
              Plenty of businesses around us still run on paper registers, WhatsApp threads
              and spreadsheets nobody fully trusts — not because better tools do not exist,
              but because getting them built felt expensive, confusing, or risky.
            </p>
            <p>
              We started Vinayak Software to close that gap. We sit with you, understand how
              your business actually runs, and build exactly the website or tool that fits —
              then we explain it in plain language and stay available after it goes live.
            </p>
            <p>
              We are based in Jamshedpur, Jharkhand, and work with clients wherever they are.
              Distance has never been the hard part; communication is, and we take that
              seriously.
            </p>
            <ul className="tick-list tick-list-2col">
              {toolkit.map((item) => (
                <TickItem key={item}>{item}</TickItem>
              ))}
            </ul>
            <Link to="/work" className="btn btn-navy">
              See What We Build
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>

          <CodeEditor />
        </div>
        <dl className="about-stats">
          <div><dd>6+</dd><dt>Services under one roof</dt></div>
          <div><dd>5</dd><dt>Pages in a standard site</dt></div>
          <div><dd>100%</dd><dt>Mobile responsive builds</dt></div>
          <div><dd>1-to-1</dd><dt>Direct support, always</dt></div>
        </dl>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHead
            eyebrow="What Drives Us"
            title={
              <>
                Mission, vision &amp; <Grad>values</Grad>
              </>
            }
            lead="Three simple ideas decide what we build, what we charge and what we politely refuse."
          />
          <div className="pillar-grid">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article className="pillar-card" key={pillar.title}>
                  <span className={`icon-tile icon-tile-lg icon-tile-${pillar.tone}`}>
                    <Icon className="icon icon-lg" />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="What We Value"
            title={
              <>
                Three rules we <Grad>work by</Grad>
              </>
            }
          />
          <div className="principle-grid principle-grid-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article className="principle-card" key={value.title}>
                  <span className={`icon-tile icon-tile-${value.tone}`}>
                    <Icon className="icon icon-md" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Tell us about your <Grad>business</Grad>
          </>
        }
        text="A short message is enough to start. We will ask the right questions from there."
        buttonLabel="Start a Conversation"
      />
    </>
  );
}
