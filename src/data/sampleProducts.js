// =========================================================
// SAMPLE CATALOGUE — placeholder products only.
// These are NOT real stock. They are shown only while the Firestore
// `products` collection is empty or unreachable. Add real products in the
// admin dashboard (/admin) and these disappear automatically.
//
// Product fields:
//   id, name, price (number, GH₵), category (must match a CATEGORIES name),
//   description, imageUrl ('' shows a placeholder), inStock (boolean),
//   isNewArrival, isBestSeller, createdAt (ms timestamp, used for "newest").
// =========================================================

const day = 24 * 60 * 60 * 1000
const base = Date.UTC(2026, 11, 1)

export const SAMPLE_PRODUCTS = [
  // Jewelleries
  {
    id: 'sample-pearl-drop-earrings',
    name: 'Pearl Drop Earrings',
    price: 85,
    category: 'Jewelleries',
    description: 'Sample product. Soft freshwater-style pearls on slim gold-tone hooks — light enough for all-day wear.',
    inStock: true,
    isBestSeller: true,
    createdAt: base - 20 * day,
  },
  {
    id: 'sample-dainty-heart-necklace',
    name: 'Dainty Heart Necklace',
    price: 120,
    category: 'Jewelleries',
    description: 'Sample product. A fine chain with a small polished heart pendant. Layers beautifully.',
    inStock: true,
    isNewArrival: true,
    createdAt: base - 2 * day,
  },
  {
    id: 'sample-stackable-ring-set',
    name: 'Stackable Ring Set',
    price: 95,
    category: 'Jewelleries',
    description: 'Sample product. A set of three slim rings to wear together or apart.',
    inStock: true,
    isBestSeller: true,
    createdAt: base - 30 * day,
  },
  {
    id: 'sample-charm-bracelet',
    name: 'Charm Bracelet',
    price: 110,
    category: 'Jewelleries',
    description: 'Sample product. Adjustable chain bracelet with delicate charms.',
    inStock: false,
    createdAt: base - 40 * day,
  },

  // Hair Accessories
  {
    id: 'sample-satin-scrunchie-trio',
    name: 'Satin Scrunchie Trio',
    price: 45,
    category: 'Hair Accessories',
    description: 'Sample product. Three soft satin scrunchies that are gentle on every hair type.',
    inStock: true,
    isBestSeller: true,
    createdAt: base - 15 * day,
  },
  {
    id: 'sample-pearl-hair-clips',
    name: 'Pearl Hair Clips',
    price: 55,
    category: 'Hair Accessories',
    description: 'Sample product. A pair of slide clips finished with pearl detailing.',
    inStock: true,
    isNewArrival: true,
    createdAt: base - 3 * day,
  },
  {
    id: 'sample-silk-bow-clip',
    name: 'Silk Bow Clip',
    price: 40,
    category: 'Hair Accessories',
    description: 'Sample product. A structured bow on a secure clip — the finishing touch for any look.',
    inStock: true,
    createdAt: base - 25 * day,
  },
  {
    id: 'sample-padded-headband',
    name: 'Padded Headband',
    price: 60,
    category: 'Hair Accessories',
    description: 'Sample product. A softly padded headband with a comfortable fit.',
    inStock: true,
    isNewArrival: true,
    createdAt: base - 5 * day,
  },

  // Gift Packages
  {
    id: 'sample-self-care-gift-box',
    name: 'Self-Care Gift Box',
    price: 250,
    category: 'Gift Packages',
    description: 'Sample product. A curated box of small treats and accessories, gift-wrapped and ready to give.',
    inStock: true,
    isBestSeller: true,
    createdAt: base - 12 * day,
  },
  {
    id: 'sample-birthday-surprise-package',
    name: 'Birthday Surprise Package',
    price: 320,
    category: 'Gift Packages',
    description: 'Sample product. A celebration package that can be tailored to the recipient.',
    inStock: true,
    isNewArrival: true,
    createdAt: base - 1 * day,
  },
  {
    id: 'sample-mini-treat-box',
    name: 'Mini Treat Box',
    price: 150,
    category: 'Gift Packages',
    description: 'Sample product. A smaller gift box — perfect as a thank-you.',
    inStock: true,
    createdAt: base - 35 * day,
  },

  // Customised Items
  {
    id: 'sample-name-necklace',
    name: 'Personalised Name Necklace',
    price: 180,
    category: 'Customised Items',
    description: 'Sample product. A necklace made with the name of your choice. Share the name in your order notes.',
    inStock: true,
    isBestSeller: true,
    createdAt: base - 18 * day,
  },
  {
    id: 'sample-custom-mug',
    name: 'Custom Printed Mug',
    price: 90,
    category: 'Customised Items',
    description: 'Sample product. A mug printed with a name, date or short message.',
    inStock: true,
    createdAt: base - 22 * day,
  },
  {
    id: 'sample-monogram-pouch',
    name: 'Monogram Pouch',
    price: 75,
    category: 'Customised Items',
    description: 'Sample product. A small zip pouch finished with initials.',
    inStock: true,
    isNewArrival: true,
    createdAt: base - 4 * day,
  },
].map((p) => ({ imageUrl: '', isNewArrival: false, isBestSeller: false, ...p, isSample: true }))
