// =========================================================
// SITE SETTINGS — edit this file to update store details.
// =========================================================

// Customer accounts (sign-in, My orders, wishlist, saved details, synced bag).
// Off for now: customers order through WhatsApp only and no customer profiles
// are stored. Set to true to switch accounts back on.
export const ACCOUNTS_ENABLED = false

export const SITE = {
  name: 'Essence by Achiaa',
  tagline: 'Bringing out the wonderful and beautiful you.',
  currency: 'GH₵',

  // WhatsApp number in international format, digits only (used for orders).
  whatsappNumber: '233540361544',
  phoneDisplay: '054 036 1544',
  phoneHref: 'tel:+233540361544',
  email: '', // e.g. 'hello@essencebyachiaa.com' — left empty until confirmed
  location: 'Ghana',

  socials: {
    instagram: '', // add the Instagram profile URL when available
    tiktok: { handle: '@essenc_byachiaa', url: 'https://www.tiktok.com/@essenc_byachiaa' },
    snapchat: { handle: 'essenc_byAchiaa', url: 'https://www.snapchat.com/add/essenc_byAchiaa' },
  },

  // Shown when no announcement is active in the admin dashboard.
  defaultAnnouncement: 'Shop online and confirm your order on WhatsApp',

  // Product photo uploads (Cloudinary, free plan). Fill in after creating the
  // account — see ADMIN_SETUP.md. Both values are safe to keep in the code.
  cloudinary: {
    cloudName: 'ssoufwjz',
    uploadPreset: 'essence_products', // unsigned preset
  },

  // Optional editorial images. Put files in /public/images and set the paths,
  // e.g. heroImage: '/images/hero.jpg'. Empty values show a styled placeholder.
  heroImage: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797797650/essence/products/bkd7xwgmmbvhns8amrcv.jpg',
  aboutImage: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797800996/essence/site/mxw1emq5gfhr5md7szx9.png',
  promoImage: '',
}

// Product categories. `slug` is used in URLs (/shop?category=jewelleries).
// `name` must match the category saved on products in the admin dashboard.
export const CATEGORIES = [
  {
    slug: 'jewelleries',
    name: 'Jewelleries',
    blurb: 'Delicate pieces for everyday elegance',
    image: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797797630/essence/products/wc8o86ter8pdigkncmhf.jpg',
  },
  {
    slug: 'hair-accessories',
    name: 'Hair Accessories',
    blurb: 'Clips, scrunchies and finishing touches',
    image: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797800230/essence/products/rycim97enfxgpiirszd3.jpg',
  },
  {
    slug: 'gift-packages',
    name: 'Gift Packages',
    blurb: 'Thoughtfully curated, beautifully wrapped',
    image: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797800237/essence/products/ijv6wg08ezxd3bp7cyub.jpg',
  },
  {
    slug: 'customised-items',
    name: 'Customised Items',
    blurb: 'Made personal, made just for them',
    image: 'https://res.cloudinary.com/ssoufwjz/image/upload/v1797800238/essence/products/hy5kobzgulkcv5sdb00j.jpg',
  },
]

export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const categoryByName = (name) => CATEGORIES.find((c) => c.name === name)

// Delivery options shown at checkout. `fee: null` means the fee is confirmed
// with the customer on WhatsApp. Set a number (e.g. 30) to show a fixed fee.
export const DELIVERY_OPTIONS = [
  { id: 'accra', label: 'Greater Accra', fee: null },
  { id: 'tema', label: 'Tema & environs', fee: null },
  { id: 'kumasi', label: 'Kumasi', fee: null },
  { id: 'other', label: 'Other regions (courier)', fee: null },
  { id: 'pickup', label: 'Pick-up (arranged on WhatsApp)', fee: 0 },
]

// Payment methods. Only enabled methods can be selected at checkout.
// Mobile Money / card gateways can be switched on here once integrated.
export const PAYMENT_METHODS = [
  {
    id: 'whatsapp',
    label: 'Confirm on WhatsApp',
    description: 'Send your order to us on WhatsApp. We confirm availability, delivery fee and payment details with you directly.',
    enabled: true,
  },
  {
    id: 'momo',
    label: 'Mobile Money',
    description: 'Pay online with MTN MoMo, Telecel Cash or AirtelTigo Money.',
    enabled: false,
  },
]

// Testimonials. Entries marked `sample: true` are placeholders: they show
// only in development (npm run dev) and never on the live site. Replace them
// with real customer feedback and remove `sample: true`.
export const TESTIMONIALS = [
  {
    quote: 'Replace this with a real customer review: what they bought and how it made them feel.',
    name: 'Customer name',
    detail: 'Jewelleries',
    sample: true,
  },
  {
    quote: 'Another sample review. Short, specific quotes read best here.',
    name: 'Customer name',
    detail: 'Gift Packages',
    sample: true,
  },
  {
    quote: 'A third sample review about service, packaging or delivery.',
    name: 'Customer name',
    detail: 'Customised Items',
    sample: true,
  },
]
