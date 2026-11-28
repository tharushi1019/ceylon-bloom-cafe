import React from 'react'
import '../styles/Hero.css'

/* ─────────────────────────────────────────────────────
   Hero Section — Ceylon Bloom Café

   Image strategy
   ──────────────
   We use a real, publicly hosted Unsplash photo via
   the stable "photos/<id>/download" URL pattern.
   Photo: "Coffee shop warmth" by Fahmi Fakhrudin
   (https://unsplash.com/photos/nzyzAUsbV0M)
   This URL is permanent and does not require an API key.
───────────────────────────────────────────────────── */

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&fit=crop'

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Hero — Ceylon Bloom Café">

      {/* ── Left column: editorial text content ── */}
      <div className="hero__content">

        {/* Small introductory label */}
        <p className="hero__eyebrow" aria-label="Section introduction">
          <span className="hero__eyebrow-line" aria-hidden="true" />
          An Extraordinary Coffee Experience
        </p>

        {/* Main heading */}
        <h1 className="hero__heading">
          Find Your Moment<br />
          <em>of Calm.</em>
        </h1>

        {/* Description */}
        <p className="hero__description">
          Discover thoughtfully crafted coffee, delightful treats and warm
          hospitality in a space designed to make every moment special.
        </p>

        {/* CTA Buttons */}
        <div className="hero__actions" role="group" aria-label="Call to action">
          <a href="#menu" className="hero__btn hero__btn--primary">
            Explore Our Menu
          </a>
          <a href="#our-story" className="hero__btn hero__btn--secondary">
            Our Story
          </a>
        </div>

        {/* Decorative origin label */}
        <p className="hero__origin" aria-label="Origin label">
          <span className="hero__origin-dot" aria-hidden="true">✦</span>
          Made with Love in Sri Lanka
          <span className="hero__origin-dot" aria-hidden="true">✦</span>
        </p>

      </div>

      {/* ── Right column: café photograph ── */}
      <div className="hero__image-wrapper" aria-hidden="true">
        <div className="hero__image-frame">
          <img
            src={HERO_IMAGE_URL}
            alt="Warm, sunlit coffee cup on a wooden café table"
            className="hero__image"
            loading="eager"
            fetchPriority="high"
            width="900"
            height="1100"
          />
          {/* Decorative corner accent */}
          <div className="hero__image-accent" aria-hidden="true" />
        </div>
      </div>

    </section>
  )
}

export default Hero
