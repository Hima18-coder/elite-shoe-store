/* ============================================================
   ELITE SHOE GALLERY — Shared Catalog, Themes & Bag Persistence
   ============================================================ */

const CATEGORY_CONFIG = {
  men: {
    key: 'men',
    title: 'Men',
    eyebrow: 'MENSWEAR GALLERY',
    headline: 'Tailored Craft & Stride for Men',
    subtitle: 'Architectural Chelsea boots, hand-stitched suede loafers, and high-output athletic runners.',
    heroImage: 'assets/images/for-him.jpg',
    themeClass: 'theme-men',
    hasSubcategories: true,
  },
  women: {
    key: 'women',
    title: 'Women',
    eyebrow: 'WOMENSWEAR GALLERY',
    headline: 'Sculptural Elegance for Women',
    subtitle: 'Supple block-heel mules, minimalist leather trainers, and ergonomic all-day silhouettes.',
    heroImage: 'assets/images/for-her.jpg',
    themeClass: 'theme-women',
    hasSubcategories: true,
  },
  kids: {
    key: 'kids',
    title: 'Kids',
    eyebrow: 'JUNIOR PLAY & MOTION',
    headline: 'Bright, Bouncy & Built for Play',
    subtitle: 'Vibrant colourways, cushioned ergonomic soles, and easy-on everyday kicks for growing feet.',
    heroImage: 'assets/images/runner-2.jpg',
    themeClass: 'theme-kids',
    hasSubcategories: true,
  },
  unisex: {
    key: 'unisex',
    title: 'Unisex',
    eyebrow: 'GENDER-NEUTRAL STUDIO',
    headline: 'Balanced Forms for Everyone',
    subtitle: 'Clean court proportions, sage-stone runners, and versatile daily staples sized across the spectrum.',
    heroImage: 'assets/images/bestseller-4.jpg',
    themeClass: 'theme-unisex',
    hasSubcategories: true,
  },
  belts: {
    key: 'belts',
    title: 'Belts',
    eyebrow: 'ITALIAN LEATHER GOODS',
    headline: 'Full-Grain Leather Belts',
    subtitle: 'Hand-burnished calfskin and solid brass hardware finished to match our footwear hides.',
    heroImage: 'assets/images/bestseller-2.jpg',
    themeClass: 'theme-men',
    hasSubcategories: false,
  },
  bags: {
    key: 'bags',
    title: 'Bags',
    eyebrow: 'TRAVEL & CARRY',
    headline: 'Architectural Holdalls & Totes',
    subtitle: 'Structured weekender bags and gym-to-gallery carryalls crafted in supple leather.',
    heroImage: 'assets/images/hero-gallery.jpg',
    themeClass: 'theme-unisex',
    hasSubcategories: false,
  },
  supplementary: {
    key: 'supplementary',
    title: 'Supplementary',
    eyebrow: 'SHOE CARE & ESSENTIALS',
    headline: 'Preserve Every Pair',
    subtitle: 'Aromatic cedar shoe trees, conditioning balms, and horsehair brushes for lifelong wear.',
    heroImage: 'assets/images/bestseller-3.jpg',
    themeClass: 'theme-women',
    hasSubcategories: false,
  },
};

const SUBCATEGORIES = [
  {
    key: 'sports',
    title: 'Sports',
    tagline: 'Carbon-plated racers, court grip & speed trainers',
    image: 'assets/images/runner-1.jpg',
  },
  {
    key: 'formal',
    title: 'Formal',
    tagline: 'Boardroom boots, structured dress shoes & heels',
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    key: 'casual',
    title: 'Casual',
    tagline: 'Minimalist court sneakers & relaxed weekend pairs',
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    key: 'ergonomic',
    title: 'Ergonomic',
    tagline: 'Contoured arch support & zero-fatigue cushioning',
    image: 'assets/images/bestseller-4.jpg',
  },
  {
    key: 'semi-formal',
    title: 'Semi Formal',
    tagline: 'Suede penny loafers, smart mules & cognac lows',
    image: 'assets/images/bestseller-3.jpg',
  },
  {
    key: 'daily-use',
    title: 'Daily Use',
    tagline: 'Lightweight, breathable all-weather essentials',
    image: 'assets/images/bestseller-6.jpg',
  },
];

const PRODUCTS = [
  // MEN
  { id: 'bs-2', name: 'Brera Chelsea Boot', category: 'men', subcategory: 'formal', categoryLabel: 'Men • Formal', price: 420, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-2.jpg' },
  { id: 'mn-f2', name: 'Navigli Wholecut Oxford', category: 'men', subcategory: 'formal', categoryLabel: 'Men • Formal', price: 445, badge: 'Tailored', image: 'assets/images/bestseller-3.jpg' },
  { id: 'bs-3', name: 'Siena Suede Loafer', category: 'men', subcategory: 'semi-formal', categoryLabel: 'Men • Semi Formal', price: 340, badge: 'Top Rated', bestSeller: true, image: 'assets/images/bestseller-3.jpg' },
  { id: 'bs-6', name: 'Torino Cognac Low', category: 'men', subcategory: 'casual', categoryLabel: 'Men • Casual', price: 285, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-6.jpg' },
  { id: 'sp-3', name: 'TerraGrip Ridge GTX', category: 'men', subcategory: 'sports', categoryLabel: 'Men • Sports', price: 240, badge: 'FAST MOVING', bestSeller: true, sportsMode: true, image: 'assets/images/runner-3.jpg' },
  { id: 'mn-e1', name: 'Como Arch Comfort', category: 'men', subcategory: 'ergonomic', categoryLabel: 'Men • Ergonomic', price: 310, badge: 'Cloud Sole', image: 'assets/images/bestseller-4.jpg' },
  { id: 'mn-d1', name: 'Milano Everyday Low', category: 'men', subcategory: 'daily-use', categoryLabel: 'Men • Daily Use', price: 260, badge: 'Essential', image: 'assets/images/bestseller-1.jpg' },

  // WOMEN
  { id: 'bs-5', name: 'Amalfi Block Mule', category: 'women', subcategory: 'formal', categoryLabel: 'Women • Formal', price: 360, badge: 'Editor Pick', bestSeller: true, image: 'assets/images/bestseller-5.jpg' },
  { id: 'wm-sf1', name: 'Capri Suede Loafer', category: 'women', subcategory: 'semi-formal', categoryLabel: 'Women • Semi Formal', price: 325, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-3.jpg' },
  { id: 'wm-c1', name: 'Sorrento Court Sneaker', category: 'women', subcategory: 'casual', categoryLabel: 'Women • Casual', price: 275, badge: 'Popular', bestSeller: true, image: 'assets/images/bestseller-1.jpg' },
  { id: 'sp-2', name: 'AeroKnit Velocity 2.0', category: 'women', subcategory: 'sports', categoryLabel: 'Women • Sports', price: 215, badge: 'HIGH DEMAND', bestSeller: true, sportsMode: true, image: 'assets/images/runner-2.jpg' },
  { id: 'wm-e1', name: 'Lucca Ergonomic Runner', category: 'women', subcategory: 'ergonomic', categoryLabel: 'Women • Ergonomic', price: 295, badge: 'Arch Support', image: 'assets/images/bestseller-4.jpg' },
  { id: 'wm-d1', name: 'Venice Ivory Slip-On', category: 'women', subcategory: 'daily-use', categoryLabel: 'Women • Daily Use', price: 245, badge: 'All Day', image: 'assets/images/for-her.jpg' },

  // KIDS
  { id: 'kd-1', name: 'Junior Court Classic', category: 'kids', subcategory: 'casual', categoryLabel: 'Kids • Casual', price: 125, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-1.jpg' },
  { id: 'kd-2', name: 'Junior Velocity Runner', category: 'kids', subcategory: 'sports', categoryLabel: 'Kids • Sports', price: 110, badge: 'Fast Moving', bestSeller: true, image: 'assets/images/runner-2.jpg' },
  { id: 'kd-3', name: 'Junior Pulse Court', category: 'kids', subcategory: 'sports', categoryLabel: 'Kids • Sports', price: 118, badge: 'Vibrant', bestSeller: true, image: 'assets/images/runner-4.jpg' },
  { id: 'kd-4', name: 'Junior Ceremony Loafer', category: 'kids', subcategory: 'formal', categoryLabel: 'Kids • Formal', price: 135, badge: 'Event', image: 'assets/images/bestseller-3.jpg' },
  { id: 'kd-5', name: 'Junior Smart Boot', category: 'kids', subcategory: 'semi-formal', categoryLabel: 'Kids • Semi Formal', price: 145, badge: 'Durable', image: 'assets/images/bestseller-2.jpg' },
  { id: 'kd-6', name: 'Junior Cloud Step', category: 'kids', subcategory: 'ergonomic', categoryLabel: 'Kids • Ergonomic', price: 120, badge: 'Soft Foam', bestSeller: true, image: 'assets/images/bestseller-4.jpg' },
  { id: 'kd-7', name: 'Junior School & Park', category: 'kids', subcategory: 'daily-use', categoryLabel: 'Kids • Daily Use', price: 98, badge: 'Everyday', image: 'assets/images/runner-1.jpg' },

  // UNISEX
  { id: 'bs-1', name: 'Milano Court Low', category: 'unisex', subcategory: 'casual', categoryLabel: 'Unisex • Casual', price: 295, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-1.jpg' },
  { id: 'bs-4', name: 'Verona Sculpt Runner', category: 'unisex', subcategory: 'ergonomic', categoryLabel: 'Unisex • Ergonomic', price: 315, badge: 'Best Seller', bestSeller: true, image: 'assets/images/bestseller-4.jpg' },
  { id: 'sp-1', name: 'Apex Carbon Marathon', category: 'unisex', subcategory: 'sports', categoryLabel: 'Unisex • Sports', price: 265, badge: 'FAST MOVING', bestSeller: true, sportsMode: true, image: 'assets/images/runner-1.jpg' },
  { id: 'sp-4', name: 'Pulse Court Agility', category: 'unisex', subcategory: 'sports', categoryLabel: 'Unisex • Sports', price: 195, badge: 'LOW STOCK', bestSeller: true, sportsMode: true, image: 'assets/images/runner-4.jpg' },
  { id: 'ux-f1', name: 'Atelier Minimalist Derby', category: 'unisex', subcategory: 'formal', categoryLabel: 'Unisex • Formal', price: 380, badge: 'Architectural', image: 'assets/images/bestseller-2.jpg' },
  { id: 'ux-sf1', name: 'Siena Studio Loafer', category: 'unisex', subcategory: 'semi-formal', categoryLabel: 'Unisex • Semi Formal', price: 330, badge: 'Studio Edit', image: 'assets/images/bestseller-3.jpg' },
  { id: 'ux-d1', name: 'Torino Daily Trainer', category: 'unisex', subcategory: 'daily-use', categoryLabel: 'Unisex • Daily Use', price: 255, badge: 'Daily Staple', image: 'assets/images/bestseller-6.jpg' },

  // BELTS, BAGS, SUPPLEMENTARY
  { id: 'bl-1', name: 'Full-Grain Espresso Belt', category: 'belts', subcategory: 'formal', categoryLabel: 'Belts • Italian Calfskin', price: 145, badge: 'Signature', image: 'assets/images/bestseller-2.jpg' },
  { id: 'bl-2', name: 'Caramel Suede Dress Belt', category: 'belts', subcategory: 'semi-formal', categoryLabel: 'Belts • Suede', price: 135, badge: 'Artisan', image: 'assets/images/bestseller-3.jpg' },
  { id: 'bg-1', name: 'Atelier Weekender Holdall', category: 'bags', subcategory: 'daily-use', categoryLabel: 'Bags • Travel & Gym', price: 540, badge: 'Limited', image: 'assets/images/hero-gallery.jpg' },
  { id: 'sup-1', name: 'Cedar Shoe Trees & Care Kit', category: 'supplementary', subcategory: 'daily-use', categoryLabel: 'Supplementary • Shoe Care', price: 75, badge: 'Essential', image: 'assets/images/bestseller-3.jpg' },
];

// Shared Bag Persistence (localStorage)
const BAG_STORAGE_KEY = 'esg_shared_bag_v1';

function loadSharedBag() {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSharedBag(bagArray) {
  try {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagArray));
  } catch {
    // ignore
  }
}
