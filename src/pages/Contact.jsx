import { useState } from 'react';
import siteConfig from '../siteConfig.js';
import { Eyebrow, Grad, PageHero, SectionHead } from '../components/shared.jsx';
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  ChevronDown,
  ClockIcon,
  MailIcon,
  MessageIcon,
  PhoneIcon,
  PinIcon,
} from '../components/icons.jsx';

const projectTypes = [
  'Business website',
  'Web application',
  'Dashboard / internal tool',
  'Online storefront',
  'Care & maintenance',
  'Something else',
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  projectType: projectTypes[0],
  message: '',
};

const faqs = [
  {
    question: 'How much does a website cost?',
    answer:
      'It depends on scope — pages, features and content. A standard five-page business website is a fixed-scope quote agreed in writing before we start, so there are no surprises later. Tell us what you need and we will give you a straight number.',
  },
  {
    question: 'How long will my project take?',
    answer:
      'A standard website usually takes a few weeks once content is ready. Web applications and dashboards are built in rounds, with a working version you can try at each stage. We give you a timeline with the quote — and we tell you early if it ever slips.',
  },
  {
    question: 'I do not know whether I need a website or an app. Can you help?',
    answer:
      'Yes — start with the problem, not the product. Tell us what is slow, manual or confusing in your business today, and we will suggest the smallest thing that fixes it, even if that is “you do not need software for this yet.”',
  },
  {
    question: 'Will I be able to update the site myself?',
    answer:
      'For things like notices, prices and photos, we build simple ways for your staff to update content — or our care plan can handle changes for you. Either way, you are never locked out of your own website.',
  },
  {
    question: 'What happens after the website goes live?',
    answer:
      'We show you how everything works, hand over your domain and accounts, and stay available for updates and fixes through a simple monthly care plan. You speak directly with the people who built it.',
  },
];

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (form.phone && !/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim()))
    errors.phone = 'That phone number does not look right.';
  if (form.message.trim().length < 10)
    errors.message = 'Tell us a little more — at least a sentence or two.';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const { email, phone, whatsapp } = siteConfig;
  const hasDirectContact = Boolean(email || phone || whatsapp);

  function update(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      document.getElementById(`field-${firstField}`)?.focus();
      return;
    }
    // TODO (Ganesh): connect this form to a real inbox — e.g. Formspree,
    // Web3Forms, or your own backend — and POST `form` here. Until then,
    // the success state below confirms the message on the front end, and
    // the "email app" button appears once an email is set in siteConfig.js.
    setSubmitted(true);
  }

  function resetForm() {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  }

  const mailtoHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(
        `Project enquiry — ${form.projectType}`,
      )}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '—'}\n\n${form.message}`,
      )}`
    : null;

  const infoCards = [
    {
      icon: PinIcon,
      tone: 'orange',
      title: 'Our Location',
      lines: [siteConfig.base, 'Working with clients anywhere in India and beyond.'],
    },
    email && {
      icon: MailIcon,
      tone: 'green',
      title: 'Email Us',
      lines: [
        <a key="email" href={`mailto:${email}`}>
          {email}
        </a>,
      ],
    },
    phone && {
      icon: PhoneIcon,
      tone: 'blue',
      title: 'Call Us',
      lines: [
        <a key="phone" href={`tel:${phone.replace(/[\s()-]/g, '')}`}>
          {phone}
        </a>,
      ],
    },
    whatsapp && {
      icon: MessageIcon,
      tone: 'green',
      title: 'WhatsApp',
      lines: [
        <a key="wa" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
          Message on WhatsApp <ArrowUpRight className="icon icon-xs" />
        </a>,
      ],
    },
    {
      icon: ClockIcon,
      tone: 'blue',
      title: 'What Happens Next',
      lines: [
        'We read your message properly, reply with questions, then send a clear quote.',
      ],
    },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Tell us what you are <Grad>building</Grad>
          </>
        }
        lead="A few honest lines beat a long brief. Tell us about your business and what you need — we will reply with next steps and a straight answer on cost and time."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-side">
            <Eyebrow pill>Get in Touch</Eyebrow>
            <h2 className="section-title section-title-left">
              Let&apos;s talk about your <Grad>project</Grad>
            </h2>
            <p className="contact-intro">
              {hasDirectContact
                ? 'Use whichever way is easiest — or send the form and we will come back to you.'
                : 'The form is the quickest way to reach us right now. A person reads every message — no auto-replies.'}
            </p>

            <div className="info-card-list">
              {infoCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article className="info-card" key={card.title}>
                    <span className={`icon-tile icon-tile-${card.tone}`}>
                      <Icon className="icon icon-md" />
                    </span>
                    <div>
                      <h3>{card.title}</h3>
                      {card.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success" role="status">
                <span className="form-success-icon">
                  <CheckIcon className="icon icon-lg" />
                </span>
                <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
                <p>
                  Your message about your <strong>{form.projectType.toLowerCase()}</strong>{' '}
                  has been noted. We will get back to you at <strong>{form.email}</strong>{' '}
                  with honest next steps.
                </p>
                <div className="form-success-actions">
                  {mailtoHref && (
                    <a className="btn btn-primary" href={mailtoHref}>
                      Also send via your email app
                      <ArrowRight className="icon icon-sm" />
                    </a>
                  )}
                  <button type="button" className="btn btn-navy" onClick={resetForm}>
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h2 className="form-title">
                  Request a <Grad>free quote</Grad>
                </h2>
                <p className="form-subtitle">
                  Fill this in and we will reply with next steps, a rough timeline and a
                  clear quote.
                </p>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="field-name">Your name *</label>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <p className="form-error" id="error-name">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="field-email">Email *</label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && (
                      <p className="form-error" id="error-email">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="field-phone">Phone (optional)</label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 …"
                      value={form.phone}
                      onChange={update('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                    />
                    {errors.phone && (
                      <p className="form-error" id="error-phone">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="field-projectType">What do you need?</label>
                    <select
                      id="field-projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={update('projectType')}
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="field-message">About your project *</label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows="6"
                    placeholder="What does your business do, and what would you like the website or software to do for you?"
                    value={form.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message && (
                    <p className="form-error" id="error-message">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  Send Message
                  <ArrowRight className="icon icon-sm" />
                </button>
                <p className="form-note">
                  No spam, no obligation. Your details are used only to reply to this
                  enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container narrow">
          <SectionHead
            eyebrow="FAQs"
            title={
              <>
                Questions people <Grad>ask us</Grad>
              </>
            }
          />
          <div className="faq-list">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      className="faq-button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className="icon icon-sm faq-chevron" />
                    </button>
                  </h3>
                  <div
                    className="faq-panel"
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!isOpen}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
