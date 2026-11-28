import React from 'react'
import '../styles/About.css'

/* ─────────────────────────────────────────────────────
   About / Our Story Section — Ceylon Bloom Café

   Image: Premium café interior — barista at espresso
   machine with warm ambient lighting.
   Photo by Nathan Dumlao on Unsplash (permanent URL,
   no API key required).
   https://unsplash.com/photos/6Nub980bI3I
───────────────────────────────────────────────────── */

const ABOUT_IMAGE_URL =
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80&fit=crop'

/* Brand values — defined outside component to avoid re-creation on render */
const BRAND_VALUES = [
  {
    id: 'quality',
    title: 'Quality',
    description:
      'Thoughtfully selected ingredients and carefully prepared coffee.',
  },
  {
    id: 'warmth',
    title: 'Warmth',
    description: 'Genuine hospitality in every visit.',
  },
  {
    id: 'craftsmanship',
    title: 'Craftsmanship',
    description: 'Attention to detail in everything we create.',
  },
]

function About() {
  return (
    <section
      className="about"
      id="our-story"
      aria-labelledby="about-heading"
    >
      {/* ── Left column: café photograph ── */}
      <div className="about__image-wrapper">
        <div className="about__image-frame">
          <img
            src={ABOUT_IMAGE_URL}
            alt="Barista carefully preparing a specialty coffee drink in a warmly lit café"
            className="about__image"
            loading="lazy"
            width="900"
            height="1100"
          />
        </div>

        {/* Decorative gold border offset behind the image */}
        <div className="about__image-deco" aria-hidden="true" />
      </div>

      {/* ── Right column: editorial text content ── */}
      <div className="about__content">

        {/* Eyebrow label */}
        <p className="about__eyebrow" aria-label="Section label">
          <span className="about__eyebrow-line" aria-hidden="true" />
          Our Story
        </p>

        {/* Main heading — referenced by aria-labelledby on the section */}
        <h2 className="about__heading" id="about-heading">
          A Little Place,{' '}
          <em>A Lot of Heart.</em>
        </h2>

        {/* Story paragraphs */}
        <div className="about__body">
          <p>
            At Ceylon Bloom Café, we believe that the best moments are often
            the simplest. Inspired by the warmth of Sri Lankan hospitality, we
            bring together carefully crafted coffee, delightful treats and a
            welcoming atmosphere.
          </p>
          <p>
            Every cup tells a story of passion, quality and care. Whether
            you're meeting friends or enjoying a quiet moment, we're here to
            make your day a little more special.
          </p>
        </div>

        {/* Brand values */}
        <ul className="about__values" aria-label="Our brand values">
          {BRAND_VALUES.map(({ id, title, description }) => (
            <li key={id} className="about__value">
              <span className="about__value-marker" aria-hidden="true" />
              <div>
                <strong className="about__value-title">{title}</strong>
                <span className="about__value-sep" aria-hidden="true"> — </span>
                <span className="about__value-desc">{description}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#menu" className="about__btn">
          Explore Our Menu
        </a>

      </div>
    </section>
  )
}

export default About
