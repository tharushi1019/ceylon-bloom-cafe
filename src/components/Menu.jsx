import React, { useState } from 'react'
import '../styles/Menu.css'

/* ─────────────────────────────────────────────────────
   Menu Section — Ceylon Bloom Café
   Static data defined outside component so arrays are
   not re-allocated on every render.
───────────────────────────────────────────────────── */

const CATEGORIES = ['All', 'Coffee', 'Tea', 'Bakery', 'Desserts']

const MENU_ITEMS = [
  {
    id: 'ceylon-signature-latte',
    name: 'Ceylon Signature Latte',
    price: 'LKR 950',
    category: 'Coffee',
    description:
      'Velvety double-shot espresso infused with warm Ceylon spice notes and steamed milk.',
    image:
      'https://images.unsplash.com/photo-1572829584270-b5fd91a5d1d2?w=800&q=80&auto=format&fit=crop',
    alt: 'A ceramic cup of Ceylon Signature Latte with delicate rosetta foam art on a wooden table',
  },
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    price: 'LKR 850',
    category: 'Coffee',
    description:
      'Rich, balanced espresso topped with silky micro-foam and a light dusting of cocoa.',
    image:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?w=800&q=80&auto=format&fit=crop',
    alt: 'Classic Cappuccino served in a white ceramic mug with fine latte art',
  },
  {
    id: 'iced-caramel-coffee',
    name: 'Iced Caramel Coffee',
    price: 'LKR 1,050',
    category: 'Coffee',
    description:
      'Chilled espresso layered over ice, cold milk and house-made golden caramel drizzle.',
    image:
      'https://images.unsplash.com/photo-1756132540577-0a8da3e0f0f6?w=800&q=80&auto=format&fit=crop',
    alt: 'Tall glass of Iced Caramel Coffee with caramel drizzle and cream',
  },
  {
    id: 'ceylon-cinnamon-tea',
    name: 'Ceylon Cinnamon Tea',
    price: 'LKR 700',
    category: 'Tea',
    description:
      'Aromatic single-origin Sri Lankan black tea steeped with fragrant Alba cinnamon.',
    image:
      'https://images.unsplash.com/photo-1531767078529-5a086917f555?w=800&q=80&auto=format&fit=crop',
    alt: 'Warm glass teacup filled with freshly brewed amber Ceylon Cinnamon Tea',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    price: 'LKR 650',
    category: 'Bakery',
    description:
      'Golden, flaky French-style pastry baked fresh each morning with cultured butter.',
    image:
      'https://images.unsplash.com/photo-1450862479751-84eeaf2fcca4?w=800&q=80&auto=format&fit=crop',
    alt: 'Freshly baked golden Butter Croissant with crisp flaky layers',
  },
  {
    id: 'chocolate-fudge-cake',
    name: 'Chocolate Fudge Cake',
    price: 'LKR 900',
    category: 'Desserts',
    description:
      'Moist dark chocolate sponge layered with rich, velvety fudge ganache.',
    image:
      'https://images.unsplash.com/photo-1622390001194-1af7f50c873a?w=800&q=80&auto=format&fit=crop',
    alt: 'A rich slice of layered Chocolate Fudge Cake served on a white ceramic plate',
  },
]

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section
      className="menu"
      id="menu"
      aria-labelledby="menu-heading"
    >
      {/* ── Section Header ── */}
      <div className="menu__header">
        <p className="menu__eyebrow">
          <span className="menu__eyebrow-line" aria-hidden="true" />
          Our Menu
          <span className="menu__eyebrow-line" aria-hidden="true" />
        </p>

        <h2 className="menu__heading" id="menu-heading">
          A Taste of <em>Something Special.</em>
        </h2>

        <p className="menu__description">
          Discover our carefully selected coffees, refreshing teas and
          delightful treats.
        </p>
      </div>

      {/* ── Category Filter Buttons ── */}
      <div
        className="menu__filters"
        role="group"
        aria-label="Filter menu items by category"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              className={`menu__filter-btn${isActive ? ' menu__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* ── Menu Cards Grid ── */}
      <div className="menu__grid" role="list" aria-label="Menu items">
        {filteredItems.map(({ id, name, price, category, description, image, alt }) => (
          <article key={id} className="menu__card" role="listitem">
            <div className="menu__card-media">
              <img
                src={image}
                alt={alt}
                className="menu__card-image"
                loading="lazy"
                width="800"
                height="600"
              />
              <span className="menu__card-badge">{category}</span>
            </div>

            <div className="menu__card-body">
              <div className="menu__card-top">
                <h3 className="menu__card-title">{name}</h3>
                <span className="menu__card-price">{price}</span>
              </div>
              <p className="menu__card-desc">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Menu
