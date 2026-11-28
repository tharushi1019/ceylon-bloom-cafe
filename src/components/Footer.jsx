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
import '../styles/Footer.css'

/* ─────────────────────────────────────────────────────
   Footer Component — Ceylon Bloom Café
   Uses editable placeholder contact details and
   sample opening hours matching the Contact section.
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

  return (
    <footer className="footer" role="contentinfo">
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

          <p className="footer__tagline">
            Thoughtfully crafted coffee, fragrant Ceylon teas, and freshly baked
            treats served with warm Sri Lankan hospitality.
          </p>

          <div className="footer__socials">
            <span className="footer__socials-label">
              Socials (Placeholder Links)
            </span>
            <div className="footer__social-links">
              <a
                href="#contact"
                className="footer__social-link"
                aria-label="Instagram placeholder link"
                title="Placeholder link — replace with your Instagram URL"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href="#contact"
                className="footer__social-link"
                aria-label="Facebook placeholder link"
                title="Placeholder link — replace with your Facebook URL"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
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

        {/* ── Column 3: Contact Placeholders ── */}
        <div className="footer__contact">
          <h3 className="footer__heading">Contact (Placeholders)</h3>
          <address className="footer__address">
            <div className="footer__info-item">
              <MapPin size={16} className="footer__info-icon" aria-hidden="true" />
              <span>[Your Street Address], [City / Neighbourhood], Sri Lanka</span>
            </div>
            <div className="footer__info-item">
              <Phone size={16} className="footer__info-icon" aria-hidden="true" />
              <a href="tel:+94000000000" className="footer__inline-link">
                +94 XX XXX XXXX
              </a>
            </div>
            <div className="footer__info-item">
              <Mail size={16} className="footer__info-icon" aria-hidden="true" />
              <a
                href="mailto:hello@your-cafe-domain.example"
                className="footer__inline-link"
              >
                hello@your-cafe-domain.example
              </a>
            </div>
          </address>
        </div>

        {/* ── Column 4: Sample Opening Hours ── */}
        <div className="footer__hours">
          <h3 className="footer__heading">Hours (Sample)</h3>
          <ul className="footer__hours-list">
            <li className="footer__hours-item">
              <Clock size={16} className="footer__info-icon" aria-hidden="true" />
              <div>
                <span className="footer__hours-days">Mon – Fri</span>
                <span className="footer__hours-time">7:30 AM – 8:00 PM</span>
              </div>
            </li>
            <li className="footer__hours-item">
              <Clock size={16} className="footer__info-icon" aria-hidden="true" />
              <div>
                <span className="footer__hours-days">Sat – Sun</span>
                <span className="footer__hours-time">8:00 AM – 9:30 PM</span>
              </div>
            </li>
          </ul>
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
