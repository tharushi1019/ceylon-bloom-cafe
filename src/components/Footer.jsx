import React from 'react'
import {
  Flower2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ArrowUp,
} from 'lucide-react'
import { BUSINESS } from '../config/businessInfo'
import '../styles/Footer.css'

/* ─────────────────────────────────────────────────────
   Footer Component — Ceylon Bloom Café
   All contact details are sourced from businessInfo.js.
   Set isDemo: false and fill in real values to go live.
───────────────────────────────────────────────────── */

const QUICK_LINKS = [
  { label: 'Home',      href: '#home'      },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu',      href: '#menu'      },
  { label: 'Gallery',   href: '#gallery'   },
  { label: 'Contact',   href: '#contact'   },
]

function Footer() {
  const currentYear = new Date().getFullYear()
  const { address, phone, email, hours, social, isDemo, demoNotice } = BUSINESS

  /* Only render social links that have a real URL */
  const activeSocials = Object.values(social).filter((s) => s.href)

  return (
    <footer className="footer" role="contentinfo">

      {/* ── Portfolio Demo Notice Banner ── */}
      {isDemo && (
        <div className="footer__demo-notice" role="note">
          <span className="footer__demo-notice-text">{demoNotice}</span>
        </div>
      )}

      <div className="footer__container">
        {/* ── Column 1: Brand & Socials ── */}
        <div className="footer__brand">
          <a
            href="#home"
            className="footer__logo"
            aria-label="Ceylon Bloom Café — Back to top"
          >
            <Flower2 className="footer__logo-icon" size={26} aria-hidden="true" />
            <span className="footer__logo-text">
              Ceylon Bloom <em>Café</em>
            </span>
          </a>

          <p className="footer__tagline">{BUSINESS.tagline}</p>

          {/* Social links — only rendered when real URLs are configured */}
          {activeSocials.length > 0 && (
            <div className="footer__socials">
              <span className="footer__socials-label">Follow Us</span>
              <div className="footer__social-links">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="footer__social-link"
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Column 2: Quick Navigation ── */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__links">
            {QUICK_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="footer__link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Column 3: Contact Info ── */}
        <div className="footer__contact">
          <h3 className="footer__heading">Contact</h3>
          <address className="footer__address">
            <div className="footer__info-item">
              <MapPin size={16} className="footer__info-icon" aria-hidden="true" />
              <span>{address.display}</span>
            </div>

            <div className="footer__info-item">
              <Phone size={16} className="footer__info-icon" aria-hidden="true" />
              {phone.href ? (
                <a href={phone.href} className="footer__inline-link">
                  {phone.display}
                </a>
              ) : (
                <span>{phone.display}</span>
              )}
            </div>

            <div className="footer__info-item">
              <Mail size={16} className="footer__info-icon" aria-hidden="true" />
              {email.href ? (
                <a href={email.href} className="footer__inline-link">
                  {email.display}
                </a>
              ) : (
                <span>{email.display}</span>
              )}
            </div>
          </address>
        </div>

        {/* ── Column 4: Opening Hours ── */}
        <div className="footer__hours">
          <h3 className="footer__heading">Hours</h3>
          {hours.available && hours.schedule.length > 0 ? (
            <ul className="footer__hours-list">
              {hours.schedule.map((h, i) => (
                <li key={i} className="footer__hours-item">
                  <Clock size={16} className="footer__info-icon" aria-hidden="true" />
                  <div>
                    <span className="footer__hours-days">{h.days}</span>
                    <span className="footer__hours-time">{h.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="footer__hours-tba">{hours.display}</p>
          )}
        </div>
      </div>

      {/* ── Bottom Bar: Copyright & Back to Top ── */}
      <div className="footer__bottom">
        <p className="footer__copyright">
          &copy; {currentYear} Ceylon Bloom Café. All rights reserved.
        </p>

        <a
          href="#home"
          className="footer__back-top"
          aria-label="Back to top of page"
        >
          <span>Back to Top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
