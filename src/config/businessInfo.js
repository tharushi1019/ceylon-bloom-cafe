/**
 * businessInfo.js — Ceylon Bloom Café
 * ─────────────────────────────────────────────────────────
 * Single source of truth for all public business details.
 *
 * HOW TO UPDATE FOR A REAL CAFÉ:
 *   1. Set isDemo to false.
 *   2. Fill in every field that currently reads "To be announced".
 *   3. Set real href values for phone (tel:+94...) and email
 *      (mailto:...) and genuine social media URLs.
 *   4. No other files need to be changed — all components read
 *      from this object automatically.
 * ─────────────────────────────────────────────────────────
 */

export const BUSINESS = {
  /** ── Café identity ── */
  name:    'Ceylon Bloom Café',
  tagline: 'Thoughtfully crafted coffee, fragrant Ceylon teas, and freshly baked treats served with warm Sri Lankan hospitality.',

  /**
   * Portfolio / demo mode.
   * true  → "To be announced" text shown; social links hidden;
   *          reservation form is a visual demonstration only.
   * false → Real details shown and forms are live.
   */
  isDemo: true,

  /** ── Physical address ── */
  address: {
    // Replace with your real street address when isDemo is false.
    display: 'Location to be announced',
  },

  /** ── Phone ── */
  phone: {
    // Replace with real values, e.g. href: 'tel:+94771234567'
    href:    null,
    display: 'Contact number to be announced',
  },

  /** ── Email ── */
  email: {
    // Replace with real values, e.g. href: 'mailto:hello@ceylonbloom.lk'
    href:    null,
    display: 'Email address to be announced',
  },

  /** ── Opening hours ── */
  hours: {
    // Replace with real hours when isDemo is false.
    // Format: array of { days, time } objects, e.g.:
    //   [ { days: 'Mon – Fri', time: '7:30 AM – 8:00 PM' },
    //     { days: 'Sat – Sun', time: '8:00 AM – 9:30 PM' } ]
    available: false,
    display:   'Opening hours to be announced',
    schedule:  [],
  },

  /** ── Social media ── */
  social: {
    // Set href to a real URL string to show the link, e.g.:
    //   instagram: { href: 'https://www.instagram.com/ceylonbloomcafe', label: 'Instagram' }
    // Leave href as null to hide the social link entirely.
    instagram: { href: null, label: 'Instagram' },
    facebook:  { href: null, label: 'Facebook'  },
  },

  /** ── Portfolio notice (shown when isDemo is true) ── */
  demoNotice:
    'Ceylon Bloom Café is a fictional café concept created for portfolio demonstration purposes. All business information shown here is illustrative.',
}
