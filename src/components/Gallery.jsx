import React from 'react'
import '../styles/Gallery.css'

/* ─────────────────────────────────────────────────────
   Gallery Section — Ceylon Bloom Café
   Verified Unsplash URLs curated from existing
   components and search results.
───────────────────────────────────────────────────── */

const GALLERY_ITEMS = [
  {
    id: 'cafe-interior',
    image:
      'https://images.unsplash.com/photo-1777451441095-c7ef2f875929?w=1000&q=80&auto=format&fit=crop',
    alt: 'Warm café interior with handcrafted wooden tables and lush indoor greenery',
    caption: 'Our Sunlit Sanctuary',
    category: 'Interior',
    featured: true,
  },
  {
    id: 'latte-art',
    image:
      'https://images.unsplash.com/photo-1572829584270-b5fd91a5d1d2?w=800&q=80&auto=format&fit=crop',
    alt: 'Ceramic cup of signature latte with delicate rosetta art on a wooden table',
    caption: 'Crafted by Hand',
    category: 'Coffee',
    featured: false,
  },
  {
    id: 'guest-moment',
    image:
      'https://images.unsplash.com/photo-1566374042329-c6a314fccf7f?w=800&q=80&auto=format&fit=crop',
    alt: 'Guest enjoying a warm cup of cappuccino during a quiet café moment',
    caption: 'Savor the Pause',
    category: 'Moments',
    featured: false,
  },
  {
    id: 'fresh-croissants',
    image:
      'https://images.unsplash.com/photo-1450862479751-84eeaf2fcca4?w=800&q=80&auto=format&fit=crop',
    alt: 'Freshly baked golden butter croissants with crisp, flaky layers',
    caption: 'Morning Pastries',
    category: 'Bakery',
    featured: false,
  },
  {
    id: 'barista-pour',
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80&fit=crop',
    alt: 'Barista preparing specialty espresso in a warmly lit café',
    caption: 'Behind the Bar',
    category: 'Craft',
    featured: false,
  },
  {
    id: 'chocolate-cake',
    image:
      'https://images.unsplash.com/photo-1622390001194-1af7f50c873a?w=800&q=80&auto=format&fit=crop',
    alt: 'Decadent slice of layered chocolate fudge cake served on a white ceramic plate',
    caption: 'Sweet Indulgence',
    category: 'Desserts',
    featured: false,
  },
  {
    id: 'morning-reading',
    image:
      'https://images.unsplash.com/photo-1755880040259-72569249d7f3?w=900&q=80&auto=format&fit=crop',
    alt: 'Cozy table setting with a buttery croissant, warm coffee, and an open book',
    caption: 'Slow Mornings',
    category: 'Moments',
    featured: true,
  },
  {
    id: 'wooden-table-coffee',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&fit=crop',
    alt: 'Warm coffee cups arranged on a sunlit wooden café table',
    caption: 'Shared Conversations',
    category: 'Coffee',
    featured: false,
  },
]

function Gallery() {
  return (
    <section
      className="gallery"
      id="gallery"
      aria-labelledby="gallery-heading"
    >
      {/* ── Section Header ── */}
      <div className="gallery__header">
        <p className="gallery__eyebrow">
          <span className="gallery__eyebrow-line" aria-hidden="true" />
          Our Gallery
          <span className="gallery__eyebrow-line" aria-hidden="true" />
        </p>

        <h2 className="gallery__heading" id="gallery-heading">
          Moments Worth <em>Savoring.</em>
        </h2>

        <p className="gallery__description">
          Step inside our cozy corner of calm—from freshly pulled espresso and
          flaky morning pastries to sunlit conversations shared over warm cups.
        </p>
      </div>

      {/* ── Responsive Photo Grid ── */}
      <div className="gallery__grid" role="list" aria-label="Café photo gallery">
        {GALLERY_ITEMS.map(({ id, image, alt, caption, category, featured }) => (
          <figure
            key={id}
            className={`gallery__item${featured ? ' gallery__item--featured' : ''}`}
            role="listitem"
          >
            <img
              src={image}
              alt={alt}
              className="gallery__image"
              loading="lazy"
              width="900"
              height="700"
            />
            <figcaption className="gallery__overlay">
              <span className="gallery__category">{category}</span>
              <span className="gallery__caption">{caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Gallery
