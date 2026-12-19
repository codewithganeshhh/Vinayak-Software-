import { useState } from 'react';
import siteConfig from '../siteConfig.js';
import { Eyebrow, PageHero } from '../components/shared.jsx';
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from '../components/icons.jsx';

const projectTypes = [
  'Business website',
  'Web application',
  'Dashboard / internal tool',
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

  return (
    <>
      <PageHero
        index="01"
        eyebrow="Contact"
        title="Tell us what you are building."
        lead="A few honest lines beat a long brief. Tell us about your business and what you need — we will reply with next steps and a straight answer on cost and time."
      />

      <section className="section section-flush-top">
        <div className="container contact-grid">
          <div className="contact-side">
            <Eyebrow index="02">Before you write</Eyebrow>
            <h2 className="section-title">What happens next</h2>
            <ol className="contact-steps">
              <li>
                <span>1</span>
                <p>
                  <strong>We read it properly.</strong> Not an auto-reply — a person goes
                  through what you sent.
                </p>
              </li>
              <li>
                <span>2</span>
                <p>
                  <strong>We reply with questions.</strong> Usually a short call to understand
                  the business behind the request.
                </p>
              </li>
              <li>
                <span>3</span>
                <p>
                  <strong>You get a clear quote.</strong> Scope, timeline and price in writing,
                  before any work begins.
                </p>
              </li>
            </ol>

            <div className="contact-details">
              <p className="contact-detail">
                <PinIcon className="icon icon-md" />
                <span>
                  Based in {siteConfig.base}
                  <small>Working with clients anywhere in India and beyond.</small>
                </span>
              </p>
              {email && (
                <p className="contact-detail">
                  <MailIcon className="icon icon-md" />
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              )}
              {phone && (
                <p className="contact-detail">
                  <PhoneIcon className="icon icon-md" />
                  <a href={`tel:${phone.replace(/[\s()-]/g, '')}`}>{phone}</a>
                </p>
              )}
              {whatsapp && (
                <p className="contact-detail">
                  <PhoneIcon className="icon icon-md" />
                  <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                    Message on WhatsApp
                    <ArrowUpRight className="icon icon-xs" />
                  </a>
                </p>
              )}
              {!hasDirectContact && (
                <p className="contact-detail-note">
                  The form is the quickest way to reach us right now.
                </p>
              )}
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
                  Your message about your <strong>{form.projectType.toLowerCase()}</strong> has
                  been noted. We will get back to you at <strong>{form.email}</strong> with
                  honest next steps.
                </p>
                <div className="form-success-actions">
                  {mailtoHref && (
                    <a className="btn btn-primary" href={mailtoHref}>
                      Also send via your email app
                      <ArrowRight className="icon icon-sm" />
                    </a>
                  )}
                  <button type="button" className="btn btn-ghost" onClick={resetForm}>
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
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
                  Send message
                  <ArrowRight className="icon icon-sm" />
                </button>
                <p className="form-note">
                  No spam, no obligation. Your details are used only to reply to this enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
