import React, { useState } from 'react'
import {
  Calendar,
  Clock,
  Users,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react'
import { BUSINESS } from '../config/businessInfo'
import '../styles/Reservation.css'

/* ─────────────────────────────────────────────────────
   Reservation Section — Ceylon Bloom Café
   When BUSINESS.isDemo is true the form renders as a
   visual demonstration only. The submit button is
   replaced with an informational notice and no personal
   data is transmitted.
───────────────────────────────────────────────────── */

const TIME_SLOTS = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
]

const getTodayDateString = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  specialRequests: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const encodeFormData = (data) =>
  Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join('&')

function Reservation() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const { isDemo } = BUSINESS
  const todayStr = getTodayDateString()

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

    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.'
    }

    if (!data.date) {
      nextErrors.date = 'Please select a reservation date.'
    } else if (data.date < todayStr) {
      nextErrors.date = 'Please choose today or a future date.'
    }

    if (!data.time) {
      nextErrors.time = 'Please select a preferred time.'
    }

    const guestCount = Number(data.guests)
    if (!data.guests || Number.isNaN(guestCount) || guestCount < 1) {
      nextErrors.guests = 'Number of guests must be at least 1.'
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

  /* In demo mode the submit button is hidden — this handler
     is never reached, but kept for completeness when isDemo
     is switched to false for a real deployment. */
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
          'form-name': 'reservation',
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
        'We could not submit your reservation request right now. Please try again shortly.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="reservation"
      id="reservation"
      aria-labelledby="reservation-heading"
    >
      {/* ── Section Header ── */}
      <div className="reservation__header">
        <p className="reservation__eyebrow">
          <span className="reservation__eyebrow-line" aria-hidden="true" />
          Reserve a Table
          <span className="reservation__eyebrow-line" aria-hidden="true" />
        </p>

        <h2 className="reservation__heading" id="reservation-heading">
          Save Your Seat <em>at the Table.</em>
        </h2>

        <p className="reservation__description">
          Planning a quiet morning coffee, an afternoon tea gathering, or a
          sweet celebration? Submit a table request below and our café team will
          confirm your booking.
        </p>
      </div>

      {/* ── Reservation Form Card ── */}
      <div className="reservation__card">

        {/* Demo mode notice — replaces the live form notice */}
        {isDemo ? (
          <div className="reservation__demo-notice" role="note">
            <Info size={17} aria-hidden="true" className="reservation__notice-icon" />
            <span>
              <strong>Portfolio demonstration.</strong> This reservation form
              showcases a real booking UI and client-side validation. Because
              Ceylon Bloom Café is a fictional concept, the form does not
              transmit any personal data. Set{' '}
              <code>isDemo: false</code> in{' '}
              <code>businessInfo.js</code> to activate live Netlify form
              submissions for a real deployment.
            </span>
          </div>
        ) : (
          <div className="reservation__notice" role="note">
            <Info size={17} aria-hidden="true" className="reservation__notice-icon" />
            <span>
              Submitting this form sends a <strong>reservation request</strong>.
              Your table is confirmed once a member of our café team replies via
              email or phone.
            </span>
          </div>
        )}

        {submitted && (
          <div
            className="reservation__success"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Reservation Request Received!</strong>
              <p>
                Thank you for choosing Ceylon Bloom Café. Your request has been
                submitted and awaits confirmation from our team.
              </p>
            </div>
          </div>
        )}

        {submitError && (
          <div className="reservation__submit-error" role="alert">
            <AlertCircle size={20} aria-hidden="true" />
            <div>
              <strong>Submission Error</strong>
              <p>{submitError}</p>
            </div>
          </div>
        )}

        <form
          className="reservation__form"
          name="reservation"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Table reservation request form"
        >
          <input type="hidden" name="form-name" value="reservation" />

          {/* Honeypot spam protection */}
          <p className="reservation__honeypot" aria-hidden="true">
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

          <div className="reservation__grid">
            {/* Full Name */}
            <div className="reservation__field">
              <label htmlFor="res-fullName" className="reservation__label">
                Full Name <span className="reservation__required">*</span>
              </label>
              <input
                id="res-fullName"
                name="fullName"
                type="text"
                className={`reservation__input${errors.fullName ? ' reservation__input--error' : ''}`}
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'res-error-fullName' : undefined}
                required
              />
              {errors.fullName && (
                <p id="res-error-fullName" className="reservation__error" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="reservation__field">
              <label htmlFor="res-email" className="reservation__label">
                Email Address <span className="reservation__required">*</span>
              </label>
              <input
                id="res-email"
                name="email"
                type="email"
                className={`reservation__input${errors.email ? ' reservation__input--error' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'res-error-email' : undefined}
                required
              />
              {errors.email && (
                <p id="res-error-email" className="reservation__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="reservation__field">
              <label htmlFor="res-phone" className="reservation__label">
                Phone Number <span className="reservation__required">*</span>
              </label>
              <input
                id="res-phone"
                name="phone"
                type="tel"
                className={`reservation__input${errors.phone ? ' reservation__input--error' : ''}`}
                placeholder="+94 77 123 4567"
                value={formData.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'res-error-phone' : undefined}
                required
              />
              {errors.phone && (
                <p id="res-error-phone" className="reservation__error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Number of Guests */}
            <div className="reservation__field">
              <label htmlFor="res-guests" className="reservation__label">
                <Users size={14} aria-hidden="true" className="reservation__label-icon" />
                Number of Guests <span className="reservation__required">*</span>
              </label>
              <input
                id="res-guests"
                name="guests"
                type="number"
                min="1"
                max="20"
                className={`reservation__input${errors.guests ? ' reservation__input--error' : ''}`}
                value={formData.guests}
                onChange={handleChange}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? 'res-error-guests' : undefined}
                required
              />
              {errors.guests && (
                <p id="res-error-guests" className="reservation__error" role="alert">
                  {errors.guests}
                </p>
              )}
            </div>

            {/* Reservation Date */}
            <div className="reservation__field">
              <label htmlFor="res-date" className="reservation__label">
                <Calendar size={14} aria-hidden="true" className="reservation__label-icon" />
                Reservation Date <span className="reservation__required">*</span>
              </label>
              <input
                id="res-date"
                name="date"
                type="date"
                min={todayStr}
                className={`reservation__input${errors.date ? ' reservation__input--error' : ''}`}
                value={formData.date}
                onChange={handleChange}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'res-error-date' : undefined}
                required
              />
              {errors.date && (
                <p id="res-error-date" className="reservation__error" role="alert">
                  {errors.date}
                </p>
              )}
            </div>

            {/* Preferred Time */}
            <div className="reservation__field">
              <label htmlFor="res-time" className="reservation__label">
                <Clock size={14} aria-hidden="true" className="reservation__label-icon" />
                Preferred Time <span className="reservation__required">*</span>
              </label>
              <select
                id="res-time"
                name="time"
                className={`reservation__input${errors.time ? ' reservation__input--error' : ''}`}
                value={formData.time}
                onChange={handleChange}
                aria-invalid={Boolean(errors.time)}
                aria-describedby={errors.time ? 'res-error-time' : undefined}
                required
              >
                <option value="">Select a time slot</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p id="res-error-time" className="reservation__error" role="alert">
                  {errors.time}
                </p>
              )}
            </div>
          </div>

          {/* Special Requests (Optional) */}
          <div className="reservation__field">
            <label htmlFor="res-specialRequests" className="reservation__label">
              Special Requests <span className="reservation__optional">(Optional)</span>
            </label>
            <textarea
              id="res-specialRequests"
              name="specialRequests"
              rows="3"
              className="reservation__textarea"
              placeholder="Window seat preference, dietary notes, or celebration details..."
              value={formData.specialRequests}
              onChange={handleChange}
            />
          </div>

          {/* Submit button — hidden in demo mode to prevent data collection */}
          {!isDemo && (
            <button
              type="submit"
              className="reservation__submit"
              disabled={isSubmitting}
            >
              <Send size={16} aria-hidden="true" />
              <span>{isSubmitting ? 'Sending Request...' : 'Request Table'}</span>
            </button>
          )}

          {/* Demo mode: replace submit with an informational label */}
          {isDemo && (
            <p className="reservation__demo-submit-note">
              <Info size={14} aria-hidden="true" />
              <span>
                Submit button disabled in demo mode — no data is collected or
                transmitted.
              </span>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Reservation
