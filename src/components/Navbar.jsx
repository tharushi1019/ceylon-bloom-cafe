import React, { useState, useEffect } from 'react'
import { Flower2, Menu, X } from 'lucide-react'
import '../styles/Navbar.css'

/* ─────────────────────────────────────────
   Navigation link data — defined outside
   the component so it's not re-created on
   every render.
───────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home',      href: '#home'      },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu',      href: '#menu'      },
  { label: 'Gallery',   href: '#gallery'   },
  { label: 'Contact',   href: '#contact'   },
]

function Navbar() {
  /* ── State ── */
  const [menuOpen, setMenuOpen]   = useState(false)   // mobile drawer open/closed
  const [scrolled, setScrolled]   = useState(false)   // has page scrolled past 20px

  /* ── Scroll listener: adds shadow class when user scrolls ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Helpers ── */
  const toggleMenu = () => setMenuOpen(prev => !prev)
  const closeMenu  = () => setMenuOpen(false)

  return (
    <header
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
      role="banner"
    >
      {/* ── Top bar: logo + desktop nav + CTA + hamburger ── */}
      <div className="navbar__container">

        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={closeMenu} aria-label="Ceylon Bloom Café — Home">
          <Flower2 className="navbar__logo-icon" size={26} aria-hidden="true" />
          <span className="navbar__logo-text">
            Ceylon Bloom <em>Café</em>
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="navbar__link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Reserve a Table — desktop CTA */}
        <a href="#reservation" className="navbar__cta">
          Reserve a Table
        </a>

        {/* Hamburger button — visible only on mobile */}
        <button
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen
            ? <X size={24} aria-hidden="true" />
            : <Menu size={24} aria-hidden="true" />
          }
        </button>

      </div>

      {/* ── Mobile drawer ── */}
      <div
        id="mobile-menu"
        className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__mobile-links" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="navbar__mobile-link"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Reserve a Table — mobile CTA */}
        <a
          href="#reservation"
          className="navbar__cta navbar__cta--mobile"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
        >
          Reserve a Table
        </a>
      </div>
    </header>
  )
}

export default Navbar
