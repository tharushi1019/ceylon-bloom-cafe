import React, { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react'
import { BUSINESS } from '../config/businessInfo'
import '../styles/Contact.css'

/* ─────────────────────────────────────────────────────
   Contact Section — Ceylon Bloom Café
   All business details are sourced from businessInfo.js.
   Set isDemo: false there and fill in real values when
   the café is ready to go live.
───────────────────────────────────────────────────── */

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const encodeFormData = (data) =>
  Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join('&')

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validate = (data) => {
    const nextErrors = {}

    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@example.com).'
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.'
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Please write a short message.'
    }

    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }

    if (submitted) setSubmitted(false)
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    /* Demo mode — block all network requests and data collection */
    if (BUSINESS.isDemo) return

    const validationErrors = validate(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitted(false)
      setSubmitError('')
      return
    }

    setErrors({})
    setSubmitError('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          'bot-field': botField,
          ...formData,
        }),
      })

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`)
      }

      setSubmitted(true)
      setFormData(INITIAL_FORM)
      setBotField('')
    } catch {
      setSubmitted(false)
      setSubmitError(
        'We could not send your message right now. Please try again shortly.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  /* ── Derived flags from centralised config ── */
  const { address, phone, email, hours, social, isDemo, demoNotice } = BUSINESS

  /* Only show social links that have a real URL configured */
  const activeSocials = Object.values(social).filter((s) => s.href)

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-heading"
    >
      {/* ── Section Header ── */}
      <div className="contact__header">
        <p className="contact__eyebrow">
          <span className="contact__eyebrow-line" aria-hidden="true" />
          Get in Touch
          <span className="contact__eyebrow-line" aria-hidden="true" />
        </p>

        <h2 className="contact__heading" id="contact-heading">
          We&apos;d Love to <em>Welcome You.</em>
        </h2>

        <p className="contact__description">
          Have a question about our menu, private gatherings, or just want to
          say hello? Reach out to our team and we&apos;ll be delighted to
          connect with you.
        </p>
      </div>

      {/* ── Two-Column Layout ── */}
      <div className="contact__grid">
        {/* ── Left Column: Contact Information & Map Placeholder ── */}
        <div className="contact__info-col">
          <div className="contact__card">
            <h3 className="contact__card-title">Visit &amp; Connect</h3>

            <ul className="contact__details" aria-label="Café contact details">
              {/* Address */}
              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">Address</span>
                  <p className="contact__detail-value">{address.display}</p>
                </div>
              </li>

              {/* Phone */}
              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">Phone</span>
                  {phone.href ? (
                    <a href={phone.href} className="contact__detail-link">
                      {phone.display}
                    </a>
                  ) : (
                    <p className="contact__detail-value">{phone.display}</p>
                  )}
                </div>
              </li>

              {/* Email */}
              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">Email</span>
                  {email.href ? (
                    <a href={email.href} className="contact__detail-link">
                      {email.display}
                    </a>
                  ) : (
                    <p className="contact__detail-value">{email.display}</p>
                  )}
                </div>
              </li>

              {/* Opening Hours */}
              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">Opening Hours</span>
                  {hours.available && hours.schedule.length > 0 ? (
                    <p className="contact__detail-value">
                      {hours.schedule.map((h, i) => (
                        <React.Fragment key={i}>
                          {h.days}: {h.time}
                          {i < hours.schedule.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  ) : (
                    <p className="contact__detail-value">{hours.display}</p>
                  )}
                </div>
              </li>
            </ul>

            {/* Social Links — only rendered when real URLs are configured */}
            {activeSocials.length > 0 && (
              <div className="contact__socials">
                <span className="contact__socials-label">Follow Us</span>
                <div className="contact__social-links">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="contact__social-link"
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Location / Map Placeholder */}
          <div
            className="contact__map-placeholder"
            role="region"
            aria-label="Map location placeholder"
          >
            <MapPin className="contact__map-pin" size={28} aria-hidden="true" />
            <p className="contact__map-title">Map Coming Soon</p>
            <p className="contact__map-text">
              An interactive map will appear here once the café location is
              confirmed.
            </p>
          </div>
        </div>

        {/* ── Right Column: Contact Form ── */}
        <div className="contact__form-col">
          <form
            className="contact__form"
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact message form"
          >
            <input type="hidden" name="form-name" value="contact" />

            {/* Honeypot spam protection */}
            <p className="contact__honeypot" aria-hidden="true">
              <label>
                Don&apos;t fill this out if you&apos;re human:{' '}
                <input
                  name="bot-field"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </p>

            <h3 className="contact__card-title">Send Us a Message</h3>

            {/* Demo banner */}
            {isDemo && (
              <div className="contact__demo-banner" role="note">
                <Info size={15} aria-hidden="true" className="contact__demo-icon" />
                <span>
                  <strong>Portfolio demonstration.</strong> This contact form
                  showcases the layout and Netlify Forms integration. Because
                  Ceylon Bloom Café is a fictional concept, form inputs are
                  illustrative only and no personal data is collected or
                  transmitted.
                </span>
              </div>
            )}

            {submitted && (
              <div
                className="contact__success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Message received!</strong>
                  <p>
                    Thank you for your interest in Ceylon Bloom Café. This is a
                    portfolio project, so no real response will follow.
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div className="contact__submit-error" role="alert">
                <AlertCircle size={20} aria-hidden="true" />
                <div>
                  <strong>Submission Error</strong>
                  <p>{submitError}</p>
                </div>
              </div>
            )}

            <div className="contact__field">
              <label htmlFor="contact-fullName" className="contact__label">
                Full Name <span className="contact__required">*</span>
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                className={`contact__input${errors.fullName ? ' contact__input--error' : ''}${isDemo ? ' contact__input--demo' : ''}`}
                placeholder="Your full name"
                value={formData.fullName}
                onChange={isDemo ? undefined : handleChange}
                readOnly={isDemo}
                tabIndex={isDemo ? -1 : undefined}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                required
              />
              {errors.fullName && (
                <p id="error-fullName" className="contact__error" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">
                Email Address <span className="contact__required">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className={`contact__input${errors.email ? ' contact__input--error' : ''}${isDemo ? ' contact__input--demo' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={isDemo ? undefined : handleChange}
                readOnly={isDemo}
                tabIndex={isDemo ? -1 : undefined}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                required
              />
              {errors.email && (
                <p id="error-email" className="contact__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="contact__label">
                Subject <span className="contact__required">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`contact__input${errors.subject ? ' contact__input--error' : ''}${isDemo ? ' contact__input--demo' : ''}`}
                placeholder="Table inquiry, feedback, or private event"
                value={formData.subject}
                onChange={isDemo ? undefined : handleChange}
                readOnly={isDemo}
                tabIndex={isDemo ? -1 : undefined}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                required
              />
              {errors.subject && (
                <p id="error-subject" className="contact__error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Message <span className="contact__required">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                className={`contact__textarea${errors.message ? ' contact__input--error' : ''}${isDemo ? ' contact__input--demo' : ''}`}
                placeholder="Share your message with us..."
                value={formData.message}
                onChange={isDemo ? undefined : handleChange}
                readOnly={isDemo}
                tabIndex={isDemo ? -1 : undefined}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <p id="error-message" className="contact__error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit button — hidden in demo mode; replaced with info note */}
            {!isDemo && (
              <button
                type="submit"
                className="contact__submit"
                disabled={isSubmitting}
              >
                <Send size={16} aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            )}

            {isDemo && (
              <p className="contact__demo-submit-note">
                <Info size={14} aria-hidden="true" />
                <span>
                  Submit button disabled in demo mode — no data is collected or
                  transmitted.
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
