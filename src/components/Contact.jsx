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
} from 'lucide-react'
import '../styles/Contact.css'

/* ─────────────────────────────────────────────────────
   Contact Section — Ceylon Bloom Café
   Editable placeholder contact details and Netlify Forms
   submission handling.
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

    if (submitted) {
      setSubmitted(false)
    }
    if (submitError) {
      setSubmitError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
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
            <p className="contact__placeholder-note">
              Replace the placeholder details below with your actual café
              information before publishing.
            </p>

            <ul className="contact__details" aria-label="Café contact details">
              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">
                    Address (Editable Placeholder)
                  </span>
                  <p className="contact__detail-value">
                    [Your Street Address], [City / Neighbourhood], Sri Lanka
                  </p>
                </div>
              </li>

              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">
                    Phone (Editable Placeholder)
                  </span>
                  <p className="contact__detail-value">
                    +94 XX XXX XXXX
                  </p>
                </div>
              </li>

              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">
                    Email (Editable Placeholder)
                  </span>
                  <p className="contact__detail-value">
                    hello@your-cafe-domain.example
                  </p>
                </div>
              </li>

              <li className="contact__detail">
                <span className="contact__icon-box" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <span className="contact__detail-label">
                    Opening Hours (Sample Hours)
                  </span>
                  <p className="contact__detail-value">
                    Mon – Fri: 7:30 AM – 8:00 PM
                    <br />
                    Sat – Sun: 8:00 AM – 9:30 PM
                  </p>
                </div>
              </li>
            </ul>

            {/* Social Links */}
            <div className="contact__socials">
              <span className="contact__socials-label">
                Follow Us (Placeholder Links)
              </span>
              <div className="contact__social-links">
                <a
                  href="#contact"
                  className="contact__social-link"
                  aria-label="Instagram placeholder link"
                  title="Placeholder link — replace with your Instagram URL"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href="#contact"
                  className="contact__social-link"
                  aria-label="Facebook placeholder link"
                  title="Placeholder link — replace with your Facebook URL"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Location / Map Placeholder */}
          <div
            className="contact__map-placeholder"
            role="region"
            aria-label="Map location placeholder"
          >
            <MapPin className="contact__map-pin" size={28} aria-hidden="true" />
            <p className="contact__map-title">Interactive Map Placeholder</p>
            <p className="contact__map-text">
              Embed your Google Maps or OpenStreetMap iframe here once your
              café location is finalized.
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

            {submitted && (
              <div
                className="contact__success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Thank you for reaching out!</strong>
                  <p>
                    Your message has been received. Our team will get back to
                    you as soon as possible.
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
                className={`contact__input${errors.fullName ? ' contact__input--error' : ''}`}
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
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
                className={`contact__input${errors.email ? ' contact__input--error' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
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
                className={`contact__input${errors.subject ? ' contact__input--error' : ''}`}
                placeholder="Table inquiry, feedback, or private event"
                value={formData.subject}
                onChange={handleChange}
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
                className={`contact__textarea${errors.message ? ' contact__input--error' : ''}`}
                placeholder="Share your message with us..."
                value={formData.message}
                onChange={handleChange}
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

            <button
              type="submit"
              className="contact__submit"
              disabled={isSubmitting}
            >
              <Send size={16} aria-hidden="true" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
