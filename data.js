/* ============================================================
   ELITE SHOE GALLERY — Shared Catalog, Themes & Bag Persistence
   Generated from Zoho_Shoe_Catalog_Import_India_Under4K + Gallery Essentials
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
    key: 'daily-use',
    title: 'Daily Use',
    tagline: 'Lightweight, breathable all-weather essentials',
    image: 'assets/images/bestseller-6.jpg',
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
];

const USD_DIVISOR = 18;

function toUSD(inrAmount) {
  const num = Number(inrAmount || 0);
  if (!num) return 0;
  return Math.max(15, Math.round(num / USD_DIVISOR));
}

function formatUSD(usdAmount) {
  return '$' + Number(usdAmount || 0).toLocaleString('en-US', {
    minimumFractionDigits: Number(usdAmount || 0) % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function formatINR(amount) {
  return formatUSD(toUSD(amount));
}

const PRODUCTS = [
  {
    "id": "PROD-001",
    "handle": "men-formal-bata-ambassador-black-oxford-leather-shoes",
    "name": "Bata Ambassador Black Oxford Leather Shoes",
    "brand": "Bata",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-BATA-001",
    "price": 2499,
    "mrp": 2999,
    "discountPct": 17,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-BATA-001-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-BATA-001-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-BATA-001-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-BATA-001-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-BATA-001-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-BATA-001-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Bata, Genuine Leather, Under 4000",
    "storeDescription": "Bata Ambassador Black Oxford Leather Shoes in Black. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Ambassador Black Oxford Leather Shoes. Designed for men in a versatile Black finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-002",
    "handle": "men-formal-bata-black-lace-up-derby-formal-shoes",
    "name": "Bata Black Lace-Up Derby Formal Shoes",
    "brand": "Bata",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-BATA-002",
    "price": 1499,
    "mrp": 1999,
    "discountPct": 25,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-BATA-002-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-BATA-002-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-BATA-002-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-BATA-002-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-BATA-002-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-BATA-002-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Bata, Synthetic Leather, Under 4000",
    "storeDescription": "Bata Black Lace-Up Derby Formal Shoes in Black. Crafted with Synthetic Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Black Lace-Up Derby Formal Shoes. Designed for men in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-003",
    "handle": "men-formal-louis-philippe-carbon-black-leather-formal-derby-shoes",
    "name": "Louis Philippe Carbon Black Leather Formal Derby Shoes",
    "brand": "Louis Philippe",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-LOUI-003",
    "price": 2359,
    "mrp": 3499,
    "discountPct": 33,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-LOUI-003-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-LOUI-003-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-LOUI-003-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-LOUI-003-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-LOUI-003-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-LOUI-003-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Louis Philippe, Genuine Leather, Under 4000",
    "storeDescription": "Louis Philippe Carbon Black Leather Formal Derby Shoes in Black. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Louis Philippe Carbon Black Leather Formal Derby Shoes. Designed for men in a versatile Black finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-03.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-03.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-004",
    "handle": "men-formal-louis-philippe-tan-textured-leather-slip-on-formals",
    "name": "Louis Philippe Tan Textured Leather Slip-On Formals",
    "brand": "Louis Philippe",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-LOUI-004",
    "price": 2799,
    "mrp": 3799,
    "discountPct": 26,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-LOUI-004-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-LOUI-004-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-LOUI-004-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-LOUI-004-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-LOUI-004-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-LOUI-004-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Louis Philippe, Genuine Leather, Under 4000",
    "storeDescription": "Louis Philippe Tan Textured Leather Slip-On Formals in Tan. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Louis Philippe Tan Textured Leather Slip-On Formals. Designed for men in a versatile Tan finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "26% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-04.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-04.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-005",
    "handle": "men-formal-red-tape-leather-black-formal-derby-shoes",
    "name": "Red Tape Leather Black Formal Derby Shoes",
    "brand": "Red Tape",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-REDT-005",
    "price": 1899,
    "mrp": 3999,
    "discountPct": 53,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-REDT-005-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-REDT-005-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-REDT-005-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-REDT-005-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-REDT-005-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-REDT-005-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Red Tape, Genuine Leather, Under 4000",
    "storeDescription": "Red Tape Leather Black Formal Derby Shoes in Black. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Red Tape Leather Black Formal Derby Shoes. Designed for men in a versatile Black finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "53% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-006",
    "handle": "men-formal-red-tape-modern-classics-tan-penny-loafers",
    "name": "Red Tape Modern Classics Tan Penny Loafers",
    "brand": "Red Tape",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-REDT-006",
    "price": 1799,
    "mrp": 3899,
    "discountPct": 54,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-REDT-006-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-REDT-006-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-REDT-006-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-REDT-006-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-REDT-006-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-REDT-006-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Red Tape, Genuine Leather, Under 4000",
    "storeDescription": "Red Tape Modern Classics Tan Penny Loafers in Tan. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Red Tape Modern Classics Tan Penny Loafers. Designed for men in a versatile Tan finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "54% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-06.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-06.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-007",
    "handle": "men-formal-mochi-textured-black-formal-loafers",
    "name": "Mochi Textured Black Formal Loafers",
    "brand": "Mochi",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-MOCH-007",
    "price": 2490,
    "mrp": 2990,
    "discountPct": 17,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-MOCH-007-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-MOCH-007-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-MOCH-007-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-MOCH-007-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-MOCH-007-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-MOCH-007-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Mochi, Synthetic Leather, Under 4000",
    "storeDescription": "Mochi Textured Black Formal Loafers in Black. Crafted with Synthetic Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Mochi Textured Black Formal Loafers. Designed for men in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-008",
    "handle": "men-formal-van-heusen-minimalist-brown-leather-oxfords",
    "name": "Van Heusen Minimalist Brown Leather Oxfords",
    "brand": "Van Heusen",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-VANH-008",
    "price": 2599,
    "mrp": 3599,
    "discountPct": 28,
    "color": "Brown",
    "colorHex": "#5C4033",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-VANH-008-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-VANH-008-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-VANH-008-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-VANH-008-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-VANH-008-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-VANH-008-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Van Heusen, Genuine Leather, Under 4000",
    "storeDescription": "Van Heusen Minimalist Brown Leather Oxfords in Brown. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Van Heusen Minimalist Brown Leather Oxfords. Designed for men in a versatile Brown finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "28% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-03.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-03.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-009",
    "handle": "men-formal-red-chief-genuine-leather-tan-lace-up-formals",
    "name": "Red Chief Genuine Leather Tan Lace-Up Formals",
    "brand": "Red Chief",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-REDC-009",
    "price": 2899,
    "mrp": 3699,
    "discountPct": 22,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-REDC-009-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-REDC-009-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-REDC-009-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-REDC-009-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-REDC-009-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-REDC-009-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Red Chief, Genuine Leather, Under 4000",
    "storeDescription": "Red Chief Genuine Leather Tan Lace-Up Formals in Tan. Crafted with Genuine Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Red Chief Genuine Leather Tan Lace-Up Formals. Designed for men in a versatile Tan finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Red Chief",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-04.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-04.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-010",
    "handle": "men-formal-liberty-fortune-hol-125e-lace-up-formal-brogues",
    "name": "Liberty Fortune HOL-125E Lace-Up Formal Brogues",
    "brand": "Liberty",
    "category": "men",
    "subcategory": "formal",
    "categoryLabel": "Men \u2022 Formal",
    "baseSku": "MFO-LIBE-010",
    "price": 1109,
    "mrp": 1699,
    "discountPct": 35,
    "color": "Brown",
    "colorHex": "#5C4033",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MFO-LIBE-010-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MFO-LIBE-010-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MFO-LIBE-010-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MFO-LIBE-010-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MFO-LIBE-010-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MFO-LIBE-010-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Formal, Liberty, Synthetic Leather, Under 4000",
    "storeDescription": "Liberty Fortune HOL-125E Lace-Up Formal Brogues in Brown. Crafted with Synthetic Leather for men formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Liberty Fortune HOL-125E Lace-Up Formal Brogues. Designed for men in a versatile Brown finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "35% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-011",
    "handle": "men-sports-nike-revolution-8-road-running-shoes",
    "name": "Nike Revolution 8 Road Running Shoes",
    "brand": "Nike",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-NIKE-011",
    "price": 3436,
    "mrp": 4295,
    "discountPct": 20,
    "color": "Black/White",
    "colorHex": "#1A1A1A",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-NIKE-011-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-NIKE-011-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-NIKE-011-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-NIKE-011-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-NIKE-011-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-NIKE-011-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Nike, Breathable Mesh, Under 4000",
    "storeDescription": "Nike Revolution 8 Road Running Shoes in Black/White. Crafted with Breathable Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Revolution 8 Road Running Shoes. Designed for men in a versatile Black/White finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-012",
    "handle": "men-sports-nike-downshifter-13-road-running-shoes",
    "name": "Nike Downshifter 13 Road Running Shoes",
    "brand": "Nike",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-NIKE-012",
    "price": 3695,
    "mrp": 4295,
    "discountPct": 14,
    "color": "Navy Blue",
    "colorHex": "#1E3A8A",
    "material": "Engineered Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-NIKE-012-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-NIKE-012-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-NIKE-012-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-NIKE-012-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-NIKE-012-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-NIKE-012-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Nike, Engineered Mesh, Under 4000",
    "storeDescription": "Nike Downshifter 13 Road Running Shoes in Navy Blue. Crafted with Engineered Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Downshifter 13 Road Running Shoes. Designed for men in a versatile Navy Blue finish with durable Engineered Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-013",
    "handle": "men-sports-adidas-galaxy-7-cloudfoam-running-shoes",
    "name": "Adidas Galaxy 7 Cloudfoam Running Shoes",
    "brand": "Adidas",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-ADID-013",
    "price": 2880,
    "mrp": 4999,
    "discountPct": 42,
    "color": "Royal Blue",
    "colorHex": "#2563EB",
    "material": "Textile Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-ADID-013-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-ADID-013-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-ADID-013-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-ADID-013-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-ADID-013-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-ADID-013-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Adidas, Textile Mesh, Under 4000",
    "storeDescription": "Adidas Galaxy 7 Cloudfoam Running Shoes in Royal Blue. Crafted with Textile Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Galaxy 7 Cloudfoam Running Shoes. Designed for men in a versatile Royal Blue finish with durable Textile Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "42% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-09.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-09.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-014",
    "handle": "men-sports-adidas-blazerun-2-running-shoes",
    "name": "Adidas Blazerun 2 Running Shoes",
    "brand": "Adidas",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-ADID-014",
    "price": 2499,
    "mrp": 3999,
    "discountPct": 38,
    "color": "Core Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-ADID-014-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-ADID-014-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-ADID-014-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-ADID-014-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-ADID-014-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-ADID-014-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Adidas, Synthetic Mesh, Under 4000",
    "storeDescription": "Adidas Blazerun 2 Running Shoes in Core Black. Crafted with Synthetic Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Blazerun 2 Running Shoes. Designed for men in a versatile Core Black finish with durable Synthetic Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "38% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-015",
    "handle": "men-sports-puma-rapidrise-high-rebound-running-shoes",
    "name": "Puma RapidRise High-Rebound Running Shoes",
    "brand": "Puma",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-PUMA-015",
    "price": 2399,
    "mrp": 4499,
    "discountPct": 47,
    "color": "Charcoal Grey",
    "colorHex": "#4B5563",
    "material": "Knit Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-PUMA-015-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-PUMA-015-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-PUMA-015-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-PUMA-015-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-PUMA-015-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-PUMA-015-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Puma, Knit Mesh, Under 4000",
    "storeDescription": "Puma RapidRise High-Rebound Running Shoes in Charcoal Grey. Crafted with Knit Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma RapidRise High-Rebound Running Shoes. Designed for men in a versatile Charcoal Grey finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "47% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-016",
    "handle": "men-sports-puma-badminton-smash-sprint-indoor-court-shoes",
    "name": "Puma Badminton Smash Sprint Indoor Court Shoes",
    "brand": "Puma",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-PUMA-016",
    "price": 2699,
    "mrp": 3999,
    "discountPct": 33,
    "color": "White/Blue",
    "colorHex": "#FFFFFF",
    "material": "Synthetic/Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-PUMA-016-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-PUMA-016-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-PUMA-016-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-PUMA-016-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-PUMA-016-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-PUMA-016-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Puma, Synthetic/Mesh, Under 4000",
    "storeDescription": "Puma Badminton Smash Sprint Indoor Court Shoes in White/Blue. Crafted with Synthetic/Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Badminton Smash Sprint Indoor Court Shoes. Designed for men in a versatile White/Blue finish with durable Synthetic/Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-017",
    "handle": "men-sports-asics-gel-contend-4b-running-shoes",
    "name": "ASICS Gel-Contend 4B+ Running Shoes",
    "brand": "ASICS",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-ASIC-017",
    "price": 2799,
    "mrp": 3999,
    "discountPct": 30,
    "color": "Midnight Blue",
    "colorHex": "#1E3A8A",
    "material": "Jacquard Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-ASIC-017-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-ASIC-017-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-ASIC-017-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-ASIC-017-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-ASIC-017-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-ASIC-017-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, ASICS, Jacquard Mesh, Under 4000",
    "storeDescription": "ASICS Gel-Contend 4B+ Running Shoes in Midnight Blue. Crafted with Jacquard Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the ASICS Gel-Contend 4B+ Running Shoes. Designed for men in a versatile Midnight Blue finish with durable Jacquard Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-018",
    "handle": "men-sports-skechers-go-run-consistent-cushioning-shoes",
    "name": "Skechers Go Run Consistent Cushioning Shoes",
    "brand": "Skechers",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-SKEC-018",
    "price": 3499,
    "mrp": 4999,
    "discountPct": 30,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Athletic Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-SKEC-018-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-SKEC-018-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-SKEC-018-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-SKEC-018-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-SKEC-018-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-SKEC-018-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Skechers, Athletic Mesh, Under 4000",
    "storeDescription": "Skechers Go Run Consistent Cushioning Shoes in Black. Crafted with Athletic Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Skechers Go Run Consistent Cushioning Shoes. Designed for men in a versatile Black finish with durable Athletic Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-019",
    "handle": "men-sports-reebok-energen-plus-training-running-shoes",
    "name": "Reebok Energen Plus Training & Running Shoes",
    "brand": "Reebok",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-REEB-019",
    "price": 2599,
    "mrp": 3999,
    "discountPct": 35,
    "color": "Grey/Red",
    "colorHex": "#6B7280",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-REEB-019-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-REEB-019-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-REEB-019-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-REEB-019-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-REEB-019-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-REEB-019-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Reebok, Breathable Mesh, Under 4000",
    "storeDescription": "Reebok Energen Plus Training & Running Shoes in Grey/Red. Crafted with Breathable Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Reebok Energen Plus Training & Running Shoes. Designed for men in a versatile Grey/Red finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "35% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-020",
    "handle": "men-sports-campus-nitrofly-mesh-running-shoes",
    "name": "Campus Nitrofly Mesh Running Shoes",
    "brand": "Campus",
    "category": "men",
    "subcategory": "sports",
    "categoryLabel": "Men \u2022 Sports",
    "baseSku": "MSP-CAMP-020",
    "price": 1599,
    "mrp": 2199,
    "discountPct": 27,
    "color": "Slate Grey",
    "colorHex": "#4B5563",
    "material": "Air Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSP-CAMP-020-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MSP-CAMP-020-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MSP-CAMP-020-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MSP-CAMP-020-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MSP-CAMP-020-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MSP-CAMP-020-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Sports, Campus, Air Mesh, Under 4000",
    "storeDescription": "Campus Nitrofly Mesh Running Shoes in Slate Grey. Crafted with Air Mesh for men sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Campus Nitrofly Mesh Running Shoes. Designed for men in a versatile Slate Grey finish with durable Air Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-021",
    "handle": "men-daily-use-adidas-urban-court-cloud-white-casual-sneakers",
    "name": "Adidas Urban Court Cloud White Casual Sneakers",
    "brand": "Adidas",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-ADID-021",
    "price": 2128,
    "mrp": 3599,
    "discountPct": 41,
    "color": "Cloud White",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-ADID-021-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-ADID-021-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-ADID-021-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-ADID-021-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-ADID-021-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-ADID-021-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Adidas, Synthetic Leather, Under 4000",
    "storeDescription": "Adidas Urban Court Cloud White Casual Sneakers in Cloud White. Crafted with Synthetic Leather for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Urban Court Cloud White Casual Sneakers. Designed for men in a versatile Cloud White finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-022",
    "handle": "men-daily-use-adidas-grand-court-base-2-0-sneakers",
    "name": "Adidas Grand Court Base 2.0 Sneakers",
    "brand": "Adidas",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-ADID-022",
    "price": 2508,
    "mrp": 4299,
    "discountPct": 42,
    "color": "White/Black",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-ADID-022-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-ADID-022-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-ADID-022-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-ADID-022-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-ADID-022-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-ADID-022-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Adidas, Synthetic Leather, Under 4000",
    "storeDescription": "Adidas Grand Court Base 2.0 Sneakers in White/Black. Crafted with Synthetic Leather for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Grand Court Base 2.0 Sneakers. Designed for men in a versatile White/Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-023",
    "handle": "men-daily-use-puma-smash-pop-synthetic-lace-up-sneakers",
    "name": "Puma Smash Pop Synthetic Lace-Up Sneakers",
    "brand": "Puma",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-PUMA-023",
    "price": 2799,
    "mrp": 3999,
    "discountPct": 30,
    "color": "White/Navy",
    "colorHex": "#FFFFFF",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-PUMA-023-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-PUMA-023-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-PUMA-023-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-PUMA-023-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-PUMA-023-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-PUMA-023-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Puma, Synthetic, Under 4000",
    "storeDescription": "Puma Smash Pop Synthetic Lace-Up Sneakers in White/Navy. Crafted with Synthetic for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Puma Smash Pop Synthetic Lace-Up Sneakers. Designed for men in a versatile White/Navy finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-024",
    "handle": "men-daily-use-skechers-go-walk-flex-slip-on-walking-shoes",
    "name": "Skechers Go Walk Flex Slip-On Walking Shoes",
    "brand": "Skechers",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-SKEC-024",
    "price": 3499,
    "mrp": 4999,
    "discountPct": 30,
    "color": "Charcoal",
    "colorHex": "#374151",
    "material": "Stretch Knit",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-SKEC-024-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-SKEC-024-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-SKEC-024-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-SKEC-024-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-SKEC-024-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-SKEC-024-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Skechers, Stretch Knit, Under 4000",
    "storeDescription": "Skechers Go Walk Flex Slip-On Walking Shoes in Charcoal. Crafted with Stretch Knit for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Skechers Go Walk Flex Slip-On Walking Shoes. Designed for men in a versatile Charcoal finish with durable Stretch Knit construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-025",
    "handle": "men-daily-use-converse-chuck-taylor-all-star-low-top",
    "name": "Converse Chuck Taylor All Star Low Top",
    "brand": "Converse",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-CONV-025",
    "price": 3499,
    "mrp": 3999,
    "discountPct": 13,
    "color": "Optical White",
    "colorHex": "#FFFFFF",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-CONV-025-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-CONV-025-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-CONV-025-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-CONV-025-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-CONV-025-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-CONV-025-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Converse, Canvas, Under 4000",
    "storeDescription": "Converse Chuck Taylor All Star Low Top in Optical White. Crafted with Canvas for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Converse Chuck Taylor All Star Low Top. Designed for men in a versatile Optical White finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Converse",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-026",
    "handle": "men-daily-use-crocs-bayaband-clogs",
    "name": "Crocs Bayaband Clogs",
    "brand": "Crocs",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-CROC-026",
    "price": 2795,
    "mrp": 3495,
    "discountPct": 20,
    "color": "Navy",
    "colorHex": "#1E3A8A",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-CROC-026-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-CROC-026-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-CROC-026-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-CROC-026-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-CROC-026-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-CROC-026-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Bayaband Clogs in Navy. Crafted with Croslite EVA for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Bayaband Clogs. Designed for men in a versatile Navy finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "Crocs",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-027",
    "handle": "men-daily-use-u-s-polo-assn-ulrin-2-0-pu-lace-up-sneakers",
    "name": "U.S. Polo Assn. Ulrin 2.0 PU Lace-Up Sneakers",
    "brand": "U.S. Polo Assn.",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-USPO-027",
    "price": 3599,
    "mrp": 3999,
    "discountPct": 10,
    "color": "Off-White",
    "colorHex": "#F3F4F6",
    "material": "PU Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-USPO-027-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-USPO-027-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-USPO-027-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-USPO-027-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-USPO-027-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-USPO-027-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, U.S. Polo Assn., PU Leather, Under 4000",
    "storeDescription": "U.S. Polo Assn. Ulrin 2.0 PU Lace-Up Sneakers in Off-White. Crafted with PU Leather for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the U.S. Polo Assn. Ulrin 2.0 PU Lace-Up Sneakers. Designed for men in a versatile Off-White finish with durable PU Leather construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "U.S. Polo Assn.",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-028",
    "handle": "men-daily-use-red-tape-classic-white-court-sneakers",
    "name": "Red Tape Classic White Court Sneakers",
    "brand": "Red Tape",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-REDT-028",
    "price": 1699,
    "mrp": 4899,
    "discountPct": 65,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "PU Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-REDT-028-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-REDT-028-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-REDT-028-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-REDT-028-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-REDT-028-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-REDT-028-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Red Tape, PU Synthetic, Under 4000",
    "storeDescription": "Red Tape Classic White Court Sneakers in White. Crafted with PU Synthetic for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Red Tape Classic White Court Sneakers. Designed for men in a versatile White finish with durable PU Synthetic construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "65% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-029",
    "handle": "men-daily-use-sparx-sm-648-mesh-walking-daily-sneakers",
    "name": "Sparx SM-648 Mesh Walking & Daily Sneakers",
    "brand": "Sparx",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-SPAR-029",
    "price": 999,
    "mrp": 1349,
    "discountPct": 26,
    "color": "Black/Grey",
    "colorHex": "#1A1A1A",
    "material": "Knit Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-SPAR-029-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-SPAR-029-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-SPAR-029-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-SPAR-029-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-SPAR-029-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-SPAR-029-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Sparx, Knit Mesh, Under 4000",
    "storeDescription": "Sparx SM-648 Mesh Walking & Daily Sneakers in Black/Grey. Crafted with Knit Mesh for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Sparx SM-648 Mesh Walking & Daily Sneakers. Designed for men in a versatile Black/Grey finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "26% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-030",
    "handle": "men-daily-use-bata-power-slip-on-canvas-sneakers",
    "name": "Bata Power Slip-On Canvas Sneakers",
    "brand": "Bata",
    "category": "men",
    "subcategory": "daily-use",
    "categoryLabel": "Men \u2022 Daily Use",
    "baseSku": "MDA-BATA-030",
    "price": 1199,
    "mrp": 1599,
    "discountPct": 25,
    "color": "Olive Green",
    "colorHex": "#4D7C0F",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MDA-BATA-030-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "MDA-BATA-030-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "MDA-BATA-030-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "MDA-BATA-030-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "MDA-BATA-030-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MDA-BATA-030-11",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 850,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Daily Use, Bata, Canvas, Under 4000",
    "storeDescription": "Bata Power Slip-On Canvas Sneakers in Olive Green. Crafted with Canvas for men daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Bata Power Slip-On Canvas Sneakers. Designed for men in a versatile Olive Green finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 6, UK 7, UK 8, UK 9, UK 10, UK 11). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-031",
    "handle": "women-formal-bata-comfit-black-pointed-toe-formal-ballerinas",
    "name": "Bata Comfit Black Pointed-Toe Formal Ballerinas",
    "brand": "Bata",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-BATA-031",
    "price": 1299,
    "mrp": 1699,
    "discountPct": 24,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-BATA-031-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-BATA-031-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-BATA-031-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-BATA-031-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-BATA-031-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-BATA-031-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Bata, Synthetic Leather, Under 4000",
    "storeDescription": "Bata Comfit Black Pointed-Toe Formal Ballerinas in Black. Crafted with Synthetic Leather for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Comfit Black Pointed-Toe Formal Ballerinas. Designed for women in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-032",
    "handle": "women-formal-bata-marie-claire-kitten-heel-formal-pumps",
    "name": "Bata Marie Claire Kitten-Heel Formal Pumps",
    "brand": "Bata",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-BATA-032",
    "price": 1699,
    "mrp": 2299,
    "discountPct": 26,
    "color": "Nude Beige",
    "colorHex": "#E5C29F",
    "material": "PU Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-BATA-032-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-BATA-032-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-BATA-032-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-BATA-032-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-BATA-032-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-BATA-032-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Bata, PU Leather, Under 4000",
    "storeDescription": "Bata Marie Claire Kitten-Heel Formal Pumps in Nude Beige. Crafted with PU Leather for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Marie Claire Kitten-Heel Formal Pumps. Designed for women in a versatile Nude Beige finish with durable PU Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-033",
    "handle": "women-formal-mochi-tan-structured-horsebit-formal-loafers",
    "name": "Mochi Tan Structured Horsebit Formal Loafers",
    "brand": "Mochi",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-MOCH-033",
    "price": 2290,
    "mrp": 2790,
    "discountPct": 18,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-MOCH-033-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-MOCH-033-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-MOCH-033-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-MOCH-033-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-MOCH-033-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-MOCH-033-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Mochi, Synthetic Leather, Under 4000",
    "storeDescription": "Mochi Tan Structured Horsebit Formal Loafers in Tan. Crafted with Synthetic Leather for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Mochi Tan Structured Horsebit Formal Loafers. Designed for women in a versatile Tan finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-034",
    "handle": "women-formal-mochi-nude-block-heel-office-pumps",
    "name": "Mochi Nude Block-Heel Office Pumps",
    "brand": "Mochi",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-MOCH-034",
    "price": 2490,
    "mrp": 2990,
    "discountPct": 17,
    "color": "Nude",
    "colorHex": "#E5C29F",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-MOCH-034-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-MOCH-034-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-MOCH-034-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-MOCH-034-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-MOCH-034-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-MOCH-034-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Mochi, Synthetic, Under 4000",
    "storeDescription": "Mochi Nude Block-Heel Office Pumps in Nude. Crafted with Synthetic for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Mochi Nude Block-Heel Office Pumps. Designed for women in a versatile Nude finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-035",
    "handle": "women-formal-metro-black-patent-formal-penny-loafers",
    "name": "Metro Black Patent Formal Penny Loafers",
    "brand": "Metro",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-METR-035",
    "price": 2190,
    "mrp": 2690,
    "discountPct": 19,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Patent PU",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-METR-035-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-METR-035-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-METR-035-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-METR-035-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-METR-035-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-METR-035-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Metro, Patent PU, Under 4000",
    "storeDescription": "Metro Black Patent Formal Penny Loafers in Black. Crafted with Patent PU for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Metro Black Patent Formal Penny Loafers. Designed for women in a versatile Black finish with durable Patent PU construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Metro",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-036",
    "handle": "women-formal-metro-beige-slingback-low-heel-formal-shoes",
    "name": "Metro Beige Slingback Low-Heel Formal Shoes",
    "brand": "Metro",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-METR-036",
    "price": 1990,
    "mrp": 2490,
    "discountPct": 20,
    "color": "Beige",
    "colorHex": "#D6C6B2",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-METR-036-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-METR-036-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-METR-036-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-METR-036-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-METR-036-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-METR-036-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Metro, Synthetic, Under 4000",
    "storeDescription": "Metro Beige Slingback Low-Heel Formal Shoes in Beige. Crafted with Synthetic for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Metro Beige Slingback Low-Heel Formal Shoes. Designed for women in a versatile Beige finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Metro",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-037",
    "handle": "women-formal-lavie-classic-tan-textured-office-ballerinas",
    "name": "Lavie Classic Tan Textured Office Ballerinas",
    "brand": "Lavie",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-LAVI-037",
    "price": 1499,
    "mrp": 2199,
    "discountPct": 32,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-LAVI-037-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-LAVI-037-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-LAVI-037-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-LAVI-037-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-LAVI-037-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-LAVI-037-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Lavie, Synthetic, Under 4000",
    "storeDescription": "Lavie Classic Tan Textured Office Ballerinas in Tan. Crafted with Synthetic for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Lavie Classic Tan Textured Office Ballerinas. Designed for women in a versatile Tan finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "32% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-038",
    "handle": "women-formal-luna-blu-tan-tassel-detail-loafers",
    "name": "LUNA BLU Tan Tassel-Detail Loafers",
    "brand": "LUNA BLU",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-LUNA-038",
    "price": 1699,
    "mrp": 1999,
    "discountPct": 15,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "PU Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-LUNA-038-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-LUNA-038-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-LUNA-038-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-LUNA-038-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-LUNA-038-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-LUNA-038-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, LUNA BLU, PU Leather, Under 4000",
    "storeDescription": "LUNA BLU Tan Tassel-Detail Loafers in Tan. Crafted with PU Leather for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the LUNA BLU Tan Tassel-Detail Loafers. Designed for women in a versatile Tan finish with durable PU Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "LUNA BLU",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-039",
    "handle": "women-formal-catwalk-black-block-heel-formal-court-shoes",
    "name": "Catwalk Black Block-Heel Formal Court Shoes",
    "brand": "Catwalk",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-CATW-039",
    "price": 1899,
    "mrp": 2599,
    "discountPct": 27,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-CATW-039-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-CATW-039-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-CATW-039-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-CATW-039-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-CATW-039-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-CATW-039-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Catwalk, Synthetic, Under 4000",
    "storeDescription": "Catwalk Black Block-Heel Formal Court Shoes in Black. Crafted with Synthetic for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Catwalk Black Block-Heel Formal Court Shoes. Designed for women in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-040",
    "handle": "women-formal-inc-5-brown-structured-office-slip-on-loafers",
    "name": "Inc.5 Brown Structured Office Slip-On Loafers",
    "brand": "Inc.5",
    "category": "women",
    "subcategory": "formal",
    "categoryLabel": "Women \u2022 Formal",
    "baseSku": "WFO-INC5-040",
    "price": 2295,
    "mrp": 2795,
    "discountPct": 18,
    "color": "Brown",
    "colorHex": "#5C4033",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WFO-INC5-040-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WFO-INC5-040-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WFO-INC5-040-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WFO-INC5-040-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WFO-INC5-040-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WFO-INC5-040-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Formal, Inc.5, Synthetic Leather, Under 4000",
    "storeDescription": "Inc.5 Brown Structured Office Slip-On Loafers in Brown. Crafted with Synthetic Leather for women formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Inc.5 Brown Structured Office Slip-On Loafers. Designed for women in a versatile Brown finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Inc.5",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-041",
    "handle": "women-sports-nike-revolution-8-easyon-women-road-running-shoes",
    "name": "Nike Revolution 8 EasyOn Women Road Running Shoes",
    "brand": "Nike",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-NIKE-041",
    "price": 3436,
    "mrp": 4295,
    "discountPct": 20,
    "color": "Pink/White",
    "colorHex": "#F472B6",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-NIKE-041-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-NIKE-041-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-NIKE-041-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-NIKE-041-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-NIKE-041-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-NIKE-041-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Nike, Breathable Mesh, Under 4000",
    "storeDescription": "Nike Revolution 8 EasyOn Women Road Running Shoes in Pink/White. Crafted with Breathable Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Revolution 8 EasyOn Women Road Running Shoes. Designed for women in a versatile Pink/White finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-042",
    "handle": "women-sports-nike-downshifter-13-women-road-running-shoes",
    "name": "Nike Downshifter 13 Women Road Running Shoes",
    "brand": "Nike",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-NIKE-042",
    "price": 3595,
    "mrp": 4295,
    "discountPct": 16,
    "color": "Black/Rose",
    "colorHex": "#1A1A1A",
    "material": "Engineered Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-NIKE-042-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-NIKE-042-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-NIKE-042-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-NIKE-042-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-NIKE-042-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-NIKE-042-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Nike, Engineered Mesh, Under 4000",
    "storeDescription": "Nike Downshifter 13 Women Road Running Shoes in Black/Rose. Crafted with Engineered Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Downshifter 13 Women Road Running Shoes. Designed for women in a versatile Black/Rose finish with durable Engineered Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-043",
    "handle": "women-sports-adidas-runfalcon-5-w-cloudfoam-running-shoes",
    "name": "Adidas Runfalcon 5 W Cloudfoam Running Shoes",
    "brand": "Adidas",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-ADID-043",
    "price": 2508,
    "mrp": 4599,
    "discountPct": 45,
    "color": "Ice Blue",
    "colorHex": "#60A5FA",
    "material": "Textile Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-ADID-043-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-ADID-043-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-ADID-043-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-ADID-043-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-ADID-043-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-ADID-043-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Adidas, Textile Mesh, Under 4000",
    "storeDescription": "Adidas Runfalcon 5 W Cloudfoam Running Shoes in Ice Blue. Crafted with Textile Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Runfalcon 5 W Cloudfoam Running Shoes. Designed for women in a versatile Ice Blue finish with durable Textile Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "45% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-09.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-09.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-044",
    "handle": "women-sports-puma-rapidrise-women-high-rebound-running-shoes",
    "name": "Puma RapidRise Women High-Rebound Running Shoes",
    "brand": "Puma",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-PUMA-044",
    "price": 2299,
    "mrp": 4499,
    "discountPct": 49,
    "color": "Lavender",
    "colorHex": "#C084FC",
    "material": "Knit Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-PUMA-044-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-PUMA-044-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-PUMA-044-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-PUMA-044-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-PUMA-044-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-PUMA-044-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Puma, Knit Mesh, Under 4000",
    "storeDescription": "Puma RapidRise Women High-Rebound Running Shoes in Lavender. Crafted with Knit Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma RapidRise Women High-Rebound Running Shoes. Designed for women in a versatile Lavender finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "49% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-045",
    "handle": "women-sports-puma-softride-enzo-evo-women-training-shoes",
    "name": "Puma Softride Enzo Evo Women Training Shoes",
    "brand": "Puma",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-PUMA-045",
    "price": 3199,
    "mrp": 4999,
    "discountPct": 36,
    "color": "Black/Pink",
    "colorHex": "#1A1A1A",
    "material": "Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-PUMA-045-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-PUMA-045-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-PUMA-045-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-PUMA-045-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-PUMA-045-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-PUMA-045-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Puma, Mesh, Under 4000",
    "storeDescription": "Puma Softride Enzo Evo Women Training Shoes in Black/Pink. Crafted with Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Softride Enzo Evo Women Training Shoes. Designed for women in a versatile Black/Pink finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "36% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-046",
    "handle": "women-sports-asics-gel-excite-10-women-running-shoes",
    "name": "ASICS Gel-Excite 10 Women Running Shoes",
    "brand": "ASICS",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-ASIC-046",
    "price": 3499,
    "mrp": 4999,
    "discountPct": 30,
    "color": "Teal/White",
    "colorHex": "#0D9488",
    "material": "Jacquard Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-ASIC-046-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-ASIC-046-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-ASIC-046-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-ASIC-046-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-ASIC-046-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-ASIC-046-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, ASICS, Jacquard Mesh, Under 4000",
    "storeDescription": "ASICS Gel-Excite 10 Women Running Shoes in Teal/White. Crafted with Jacquard Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the ASICS Gel-Excite 10 Women Running Shoes. Designed for women in a versatile Teal/White finish with durable Jacquard Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-047",
    "handle": "women-sports-skechers-go-run-elevate-women-slip-in-runners",
    "name": "Skechers Go Run Elevate Women Slip-In Runners",
    "brand": "Skechers",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-SKEC-047",
    "price": 3599,
    "mrp": 4999,
    "discountPct": 28,
    "color": "Mauve",
    "colorHex": "#A855F7",
    "material": "Athletic Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-SKEC-047-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-SKEC-047-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-SKEC-047-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-SKEC-047-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-SKEC-047-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-SKEC-047-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Skechers, Athletic Mesh, Under 4000",
    "storeDescription": "Skechers Go Run Elevate Women Slip-In Runners in Mauve. Crafted with Athletic Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Skechers Go Run Elevate Women Slip-In Runners. Designed for women in a versatile Mauve finish with durable Athletic Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "28% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-048",
    "handle": "women-sports-reebok-lite-plus-4-women-gym-running-shoes",
    "name": "Reebok Lite Plus 4 Women Gym & Running Shoes",
    "brand": "Reebok",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-REEB-048",
    "price": 2499,
    "mrp": 3799,
    "discountPct": 34,
    "color": "White/Coral",
    "colorHex": "#FFFFFF",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-REEB-048-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-REEB-048-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-REEB-048-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-REEB-048-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-REEB-048-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-REEB-048-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Reebok, Breathable Mesh, Under 4000",
    "storeDescription": "Reebok Lite Plus 4 Women Gym & Running Shoes in White/Coral. Crafted with Breathable Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Reebok Lite Plus 4 Women Gym & Running Shoes. Designed for women in a versatile White/Coral finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "34% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-09.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-09.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-049",
    "handle": "women-sports-hrx-hrx-235-women-mesh-running-shoes",
    "name": "HRX HRX-235 Women Mesh Running Shoes",
    "brand": "HRX",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-HRXX-049",
    "price": 1399,
    "mrp": 2999,
    "discountPct": 53,
    "color": "Peach",
    "colorHex": "#FB923C",
    "material": "Knit Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-HRXX-049-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-HRXX-049-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-HRXX-049-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-HRXX-049-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-HRXX-049-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-HRXX-049-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, HRX, Knit Mesh, Under 4000",
    "storeDescription": "HRX HRX-235 Women Mesh Running Shoes in Peach. Crafted with Knit Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the HRX HRX-235 Women Mesh Running Shoes. Designed for women in a versatile Peach finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "53% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-050",
    "handle": "women-sports-campus-alexa-women-lightweight-running-shoes",
    "name": "Campus Alexa Women Lightweight Running Shoes",
    "brand": "Campus",
    "category": "women",
    "subcategory": "sports",
    "categoryLabel": "Women \u2022 Sports",
    "baseSku": "WSP-CAMP-050",
    "price": 1199,
    "mrp": 1799,
    "discountPct": 33,
    "color": "Mint Green",
    "colorHex": "#34D399",
    "material": "Air Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSP-CAMP-050-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WSP-CAMP-050-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WSP-CAMP-050-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WSP-CAMP-050-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WSP-CAMP-050-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WSP-CAMP-050-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Sports, Campus, Air Mesh, Under 4000",
    "storeDescription": "Campus Alexa Women Lightweight Running Shoes in Mint Green. Crafted with Air Mesh for women sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Campus Alexa Women Lightweight Running Shoes. Designed for women in a versatile Mint Green finish with durable Air Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-051",
    "handle": "women-daily-use-adidas-cloudfoam-flex-rapidfit-black-sneakers",
    "name": "Adidas Cloudfoam Flex Rapidfit Black Sneakers",
    "brand": "Adidas",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-ADID-051",
    "price": 3079,
    "mrp": 4599,
    "discountPct": 33,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Engineered Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-ADID-051-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-ADID-051-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-ADID-051-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-ADID-051-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-ADID-051-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-ADID-051-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Adidas, Engineered Mesh, Under 4000",
    "storeDescription": "Adidas Cloudfoam Flex Rapidfit Black Sneakers in Black. Crafted with Engineered Mesh for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Cloudfoam Flex Rapidfit Black Sneakers. Designed for women in a versatile Black finish with durable Engineered Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-052",
    "handle": "women-daily-use-adidas-advantage-base-court-lifestyle-sneakers",
    "name": "Adidas Advantage Base Court Lifestyle Sneakers",
    "brand": "Adidas",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-ADID-052",
    "price": 2799,
    "mrp": 4299,
    "discountPct": 35,
    "color": "White/Rose",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-ADID-052-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-ADID-052-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-ADID-052-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-ADID-052-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-ADID-052-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-ADID-052-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Adidas, Synthetic Leather, Under 4000",
    "storeDescription": "Adidas Advantage Base Court Lifestyle Sneakers in White/Rose. Crafted with Synthetic Leather for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Advantage Base Court Lifestyle Sneakers. Designed for women in a versatile White/Rose finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-053",
    "handle": "women-daily-use-puma-carina-2-0-platform-casual-sneakers",
    "name": "Puma Carina 2.0 Platform Casual Sneakers",
    "brand": "Puma",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-PUMA-053",
    "price": 2999,
    "mrp": 4499,
    "discountPct": 33,
    "color": "White/Gold",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-PUMA-053-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-PUMA-053-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-PUMA-053-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-PUMA-053-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-PUMA-053-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-PUMA-053-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Puma, Synthetic Leather, Under 4000",
    "storeDescription": "Puma Carina 2.0 Platform Casual Sneakers in White/Gold. Crafted with Synthetic Leather for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Puma Carina 2.0 Platform Casual Sneakers. Designed for women in a versatile White/Gold finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-054",
    "handle": "women-daily-use-skechers-go-walk-joy-slip-on-walking-shoes",
    "name": "Skechers Go Walk Joy Slip-On Walking Shoes",
    "brand": "Skechers",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-SKEC-054",
    "price": 3299,
    "mrp": 4499,
    "discountPct": 27,
    "color": "Navy",
    "colorHex": "#1E3A8A",
    "material": "Mesh Fabric",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-SKEC-054-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-SKEC-054-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-SKEC-054-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-SKEC-054-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-SKEC-054-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-SKEC-054-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Skechers, Mesh Fabric, Under 4000",
    "storeDescription": "Skechers Go Walk Joy Slip-On Walking Shoes in Navy. Crafted with Mesh Fabric for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Skechers Go Walk Joy Slip-On Walking Shoes. Designed for women in a versatile Navy finish with durable Mesh Fabric construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-055",
    "handle": "women-daily-use-crocs-classic-platform-women-clogs",
    "name": "Crocs Classic Platform Women Clogs",
    "brand": "Crocs",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-CROC-055",
    "price": 2995,
    "mrp": 3995,
    "discountPct": 25,
    "color": "Bone White",
    "colorHex": "#F5F5DC",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-CROC-055-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-CROC-055-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-CROC-055-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-CROC-055-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-CROC-055-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-CROC-055-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Classic Platform Women Clogs in Bone White. Crafted with Croslite EVA for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Classic Platform Women Clogs. Designed for women in a versatile Bone White finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-056",
    "handle": "women-daily-use-bata-comfit-cushioned-everyday-slip-on-flats",
    "name": "Bata Comfit Cushioned Everyday Slip-On Flats",
    "brand": "Bata",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-BATA-056",
    "price": 999,
    "mrp": 1299,
    "discountPct": 23,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-BATA-056-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-BATA-056-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-BATA-056-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-BATA-056-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-BATA-056-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-BATA-056-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Bata, Synthetic, Under 4000",
    "storeDescription": "Bata Comfit Cushioned Everyday Slip-On Flats in Tan. Crafted with Synthetic for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Bata Comfit Cushioned Everyday Slip-On Flats. Designed for women in a versatile Tan finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Bata",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-057",
    "handle": "women-daily-use-sparx-sl-170-women-slip-on-walking-sneakers",
    "name": "Sparx SL-170 Women Slip-On Walking Sneakers",
    "brand": "Sparx",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-SPAR-057",
    "price": 899,
    "mrp": 1199,
    "discountPct": 25,
    "color": "Grey/Pink",
    "colorHex": "#9CA3AF",
    "material": "Knit Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-SPAR-057-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-SPAR-057-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-SPAR-057-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-SPAR-057-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-SPAR-057-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-SPAR-057-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Sparx, Knit Mesh, Under 4000",
    "storeDescription": "Sparx SL-170 Women Slip-On Walking Sneakers in Grey/Pink. Crafted with Knit Mesh for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Sparx SL-170 Women Slip-On Walking Sneakers. Designed for women in a versatile Grey/Pink finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-058",
    "handle": "women-daily-use-campus-annie-women-foamlite-walking-shoes",
    "name": "Campus Annie Women Foamlite Walking Shoes",
    "brand": "Campus",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-CAMP-058",
    "price": 829,
    "mrp": 1199,
    "discountPct": 31,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-CAMP-058-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-CAMP-058-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-CAMP-058-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-CAMP-058-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-CAMP-058-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-CAMP-058-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Campus, Mesh, Under 4000",
    "storeDescription": "Campus Annie Women Foamlite Walking Shoes in Black. Crafted with Mesh for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Campus Annie Women Foamlite Walking Shoes. Designed for women in a versatile Black finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "31% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-059",
    "handle": "women-daily-use-mochi-everyday-embellished-t-strap-flat-sandals",
    "name": "Mochi Everyday Embellished T-Strap Flat Sandals",
    "brand": "Mochi",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-MOCH-059",
    "price": 1490,
    "mrp": 1890,
    "discountPct": 21,
    "color": "Gold",
    "colorHex": "#D4AF37",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-MOCH-059-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-MOCH-059-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-MOCH-059-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-MOCH-059-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-MOCH-059-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-MOCH-059-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Mochi, Synthetic, Under 4000",
    "storeDescription": "Mochi Everyday Embellished T-Strap Flat Sandals in Gold. Crafted with Synthetic for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Mochi Everyday Embellished T-Strap Flat Sandals. Designed for women in a versatile Gold finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-19.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-19.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-060",
    "handle": "women-daily-use-vans-classic-slip-on-canvas-shoes",
    "name": "Vans Classic Slip-On Canvas Shoes",
    "brand": "Vans",
    "category": "women",
    "subcategory": "daily-use",
    "categoryLabel": "Women \u2022 Daily Use",
    "baseSku": "WDA-VANS-060",
    "price": 3499,
    "mrp": 3999,
    "discountPct": 13,
    "color": "Black/White",
    "colorHex": "#1A1A1A",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WDA-VANS-060-3",
        "stock": 10
      },
      {
        "label": "UK 4",
        "sku": "WDA-VANS-060-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "WDA-VANS-060-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "WDA-VANS-060-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "WDA-VANS-060-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "WDA-VANS-060-8",
        "stock": 15
      }
    ],
    "totalStock": 80,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Daily Use, Vans, Canvas, Under 4000",
    "storeDescription": "Vans Classic Slip-On Canvas Shoes in Black/White. Crafted with Canvas for women daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Vans Classic Slip-On Canvas Shoes. Designed for women in a versatile Black/White finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 3, UK 4, UK 5, UK 6, UK 7, UK 8). Priced under \u20b94,000 with easy returns.",
    "badge": "Vans",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-061",
    "handle": "kids-formal-bata-naughty-boy-black-velcro-school-shoes",
    "name": "Bata Naughty Boy Black Velcro School Shoes",
    "brand": "Bata",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-BATA-061",
    "price": 799,
    "mrp": 999,
    "discountPct": 20,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-BATA-061-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-BATA-061-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-BATA-061-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-BATA-061-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-BATA-061-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-BATA-061-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-BATA-061-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Bata, Synthetic, Under 4000",
    "storeDescription": "Bata Naughty Boy Black Velcro School Shoes in Black. Crafted with Synthetic for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Naughty Boy Black Velcro School Shoes. Designed for kids in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-062",
    "handle": "kids-formal-bata-black-cow-milled-leather-derby-school-shoes",
    "name": "Bata Black Cow-Milled Leather Derby School Shoes",
    "brand": "Bata",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-BATA-062",
    "price": 999,
    "mrp": 1199,
    "discountPct": 17,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-BATA-062-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-BATA-062-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-BATA-062-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-BATA-062-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-BATA-062-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-BATA-062-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-BATA-062-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Bata, Genuine Leather, Under 4000",
    "storeDescription": "Bata Black Cow-Milled Leather Derby School Shoes in Black. Crafted with Genuine Leather for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Black Cow-Milled Leather Derby School Shoes. Designed for kids in a versatile Black finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-063",
    "handle": "kids-formal-bata-white-canvas-pt-school-uniform-shoes",
    "name": "Bata White Canvas PT School Uniform Shoes",
    "brand": "Bata",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-BATA-063",
    "price": 599,
    "mrp": 749,
    "discountPct": 20,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-BATA-063-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-BATA-063-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-BATA-063-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-BATA-063-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-BATA-063-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-BATA-063-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-BATA-063-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Bata, Canvas, Under 4000",
    "storeDescription": "Bata White Canvas PT School Uniform Shoes in White. Crafted with Canvas for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata White Canvas PT School Uniform Shoes. Designed for kids in a versatile White finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Bata",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-064",
    "handle": "kids-formal-bata-girls-black-t-strap-buckle-school-shoes",
    "name": "Bata Girls Black T-Strap Buckle School Shoes",
    "brand": "Bata",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-BATA-064",
    "price": 749,
    "mrp": 899,
    "discountPct": 17,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-BATA-064-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-BATA-064-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-BATA-064-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-BATA-064-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-BATA-064-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-BATA-064-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-BATA-064-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Bata, Synthetic, Under 4000",
    "storeDescription": "Bata Girls Black T-Strap Buckle School Shoes in Black. Crafted with Synthetic for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Girls Black T-Strap Buckle School Shoes. Designed for kids in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Bata",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-18.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-18.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-065",
    "handle": "kids-formal-liberty-force-10-black-velcro-derby-school-shoes",
    "name": "Liberty Force 10 Black Velcro Derby School Shoes",
    "brand": "Liberty",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-LIBE-065",
    "price": 899,
    "mrp": 1099,
    "discountPct": 18,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-LIBE-065-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-LIBE-065-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-LIBE-065-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-LIBE-065-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-LIBE-065-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-LIBE-065-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-LIBE-065-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Liberty, Synthetic Leather, Under 4000",
    "storeDescription": "Liberty Force 10 Black Velcro Derby School Shoes in Black. Crafted with Synthetic Leather for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Liberty Force 10 Black Velcro Derby School Shoes. Designed for kids in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Liberty",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-066",
    "handle": "kids-formal-liberty-white-uniform-lace-up-school-shoes",
    "name": "Liberty White Uniform Lace-Up School Shoes",
    "brand": "Liberty",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-LIBE-066",
    "price": 799,
    "mrp": 999,
    "discountPct": 20,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "Canvas/PVC",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-LIBE-066-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-LIBE-066-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-LIBE-066-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-LIBE-066-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-LIBE-066-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-LIBE-066-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-LIBE-066-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Liberty, Canvas/PVC, Under 4000",
    "storeDescription": "Liberty White Uniform Lace-Up School Shoes in White. Crafted with Canvas/PVC for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Liberty White Uniform Lace-Up School Shoes. Designed for kids in a versatile White finish with durable Canvas/PVC construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Liberty",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-067",
    "handle": "kids-formal-action-school-time-black-velcro-shoes",
    "name": "Action School Time Black Velcro Shoes",
    "brand": "Action",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-ACTI-067",
    "price": 699,
    "mrp": 849,
    "discountPct": 18,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-ACTI-067-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-ACTI-067-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-ACTI-067-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-ACTI-067-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-ACTI-067-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-ACTI-067-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-ACTI-067-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Action, Synthetic, Under 4000",
    "storeDescription": "Action School Time Black Velcro Shoes in Black. Crafted with Synthetic for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Action School Time Black Velcro Shoes. Designed for kids in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Action",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-068",
    "handle": "kids-formal-campus-black-school-uniform-shoes",
    "name": "Campus Black School Uniform Shoes",
    "brand": "Campus",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-CAMP-068",
    "price": 849,
    "mrp": 1049,
    "discountPct": 19,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-CAMP-068-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-CAMP-068-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-CAMP-068-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-CAMP-068-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-CAMP-068-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-CAMP-068-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-CAMP-068-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Campus, Synthetic, Under 4000",
    "storeDescription": "Campus Black School Uniform Shoes in Black. Crafted with Synthetic for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Campus Black School Uniform Shoes. Designed for kids in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Campus",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-069",
    "handle": "kids-formal-paragon-black-synthetic-formal-school-shoes",
    "name": "Paragon Black Synthetic Formal School Shoes",
    "brand": "Paragon",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-PARA-069",
    "price": 549,
    "mrp": 699,
    "discountPct": 21,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "PVC/Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-PARA-069-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-PARA-069-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-PARA-069-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-PARA-069-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-PARA-069-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-PARA-069-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-PARA-069-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Paragon, PVC/Synthetic, Under 4000",
    "storeDescription": "Paragon Black Synthetic Formal School Shoes in Black. Crafted with PVC/Synthetic for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Paragon Black Synthetic Formal School Shoes. Designed for kids in a versatile Black finish with durable PVC/Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Paragon",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-070",
    "handle": "kids-formal-mochi-kids-tan-buckle-formal-party-loafers",
    "name": "Mochi Kids Tan Buckle Formal Party Loafers",
    "brand": "Mochi",
    "category": "kids",
    "subcategory": "formal",
    "categoryLabel": "Kids \u2022 Formal",
    "baseSku": "KFO-MOCH-070",
    "price": 1390,
    "mrp": 1790,
    "discountPct": 22,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KFO-MOCH-070-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KFO-MOCH-070-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KFO-MOCH-070-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KFO-MOCH-070-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KFO-MOCH-070-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KFO-MOCH-070-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KFO-MOCH-070-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Formal, Mochi, Synthetic Leather, Under 4000",
    "storeDescription": "Mochi Kids Tan Buckle Formal Party Loafers in Tan. Crafted with Synthetic Leather for kids formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Mochi Kids Tan Buckle Formal Party Loafers. Designed for kids in a versatile Tan finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-04.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-04.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-071",
    "handle": "kids-sports-nike-flex-runner-4-older-kids-slip-on-running-shoes",
    "name": "Nike Flex Runner 4 Older Kids Slip-On Running Shoes",
    "brand": "Nike",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-NIKE-071",
    "price": 3036,
    "mrp": 3795,
    "discountPct": 20,
    "color": "Red/Black",
    "colorHex": "#DC2626",
    "material": "Stretch Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-NIKE-071-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-NIKE-071-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-NIKE-071-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-NIKE-071-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-NIKE-071-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-NIKE-071-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-NIKE-071-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Nike, Stretch Mesh, Under 4000",
    "storeDescription": "Nike Flex Runner 4 Older Kids Slip-On Running Shoes in Red/Black. Crafted with Stretch Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Flex Runner 4 Older Kids Slip-On Running Shoes. Designed for kids in a versatile Red/Black finish with durable Stretch Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-072",
    "handle": "kids-sports-nike-star-runner-5-older-kids-running-shoes",
    "name": "Nike Star Runner 5 Older Kids Running Shoes",
    "brand": "Nike",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-NIKE-072",
    "price": 3756,
    "mrp": 4695,
    "discountPct": 20,
    "color": "Blue/White",
    "colorHex": "#2563EB",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-NIKE-072-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-NIKE-072-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-NIKE-072-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-NIKE-072-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-NIKE-072-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-NIKE-072-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-NIKE-072-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Nike, Breathable Mesh, Under 4000",
    "storeDescription": "Nike Star Runner 5 Older Kids Running Shoes in Blue/White. Crafted with Breathable Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nike Star Runner 5 Older Kids Running Shoes. Designed for kids in a versatile Blue/White finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-073",
    "handle": "kids-sports-adidas-kids-trend-1-0-c-walking-running-shoes",
    "name": "Adidas Kids Trend 1.0 C Walking & Running Shoes",
    "brand": "Adidas",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-ADID-073",
    "price": 1749,
    "mrp": 2499,
    "discountPct": 30,
    "color": "Navy/Lime",
    "colorHex": "#1E3A8A",
    "material": "Textile Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-ADID-073-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-ADID-073-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-ADID-073-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-ADID-073-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-ADID-073-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-ADID-073-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-ADID-073-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Adidas, Textile Mesh, Under 4000",
    "storeDescription": "Adidas Kids Trend 1.0 C Walking & Running Shoes in Navy/Lime. Crafted with Textile Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Kids Trend 1.0 C Walking & Running Shoes. Designed for kids in a versatile Navy/Lime finish with durable Textile Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-09.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-09.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-074",
    "handle": "kids-sports-adidas-kids-adi-trend-1-0-j-athletic-shoes",
    "name": "Adidas Kids Adi Trend 1.0 J Athletic Shoes",
    "brand": "Adidas",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-ADID-074",
    "price": 1799,
    "mrp": 2599,
    "discountPct": 31,
    "color": "Black/White",
    "colorHex": "#1A1A1A",
    "material": "Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-ADID-074-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-ADID-074-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-ADID-074-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-ADID-074-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-ADID-074-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-ADID-074-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-ADID-074-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Adidas, Mesh, Under 4000",
    "storeDescription": "Adidas Kids Adi Trend 1.0 J Athletic Shoes in Black/White. Crafted with Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Kids Adi Trend 1.0 J Athletic Shoes. Designed for kids in a versatile Black/White finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "31% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-075",
    "handle": "kids-sports-puma-attacanto-ii-fg-ag-junior-football-boots",
    "name": "Puma Attacanto II FG/AG Junior Football Boots",
    "brand": "Puma",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-PUMA-075",
    "price": 2499,
    "mrp": 3499,
    "discountPct": 29,
    "color": "Orange/Black",
    "colorHex": "#EA580C",
    "material": "Synthetic",
    "hsnCode": "640219",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-PUMA-075-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-PUMA-075-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-PUMA-075-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-PUMA-075-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-PUMA-075-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-PUMA-075-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-PUMA-075-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Puma, Synthetic, Under 4000",
    "storeDescription": "Puma Attacanto II FG/AG Junior Football Boots in Orange/Black. Crafted with Synthetic for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Attacanto II FG/AG Junior Football Boots. Designed for kids in a versatile Orange/Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "29% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-20.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-20.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-076",
    "handle": "kids-sports-puma-flyer-runner-junior-mesh-running-shoes",
    "name": "Puma Flyer Runner Junior Mesh Running Shoes",
    "brand": "Puma",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-PUMA-076",
    "price": 2199,
    "mrp": 3299,
    "discountPct": 33,
    "color": "Black/Red",
    "colorHex": "#1A1A1A",
    "material": "Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-PUMA-076-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-PUMA-076-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-PUMA-076-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-PUMA-076-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-PUMA-076-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-PUMA-076-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-PUMA-076-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Puma, Mesh, Under 4000",
    "storeDescription": "Puma Flyer Runner Junior Mesh Running Shoes in Black/Red. Crafted with Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Flyer Runner Junior Mesh Running Shoes. Designed for kids in a versatile Black/Red finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-077",
    "handle": "kids-sports-skechers-kids-go-run-fast-athletic-sneakers",
    "name": "Skechers Kids Go Run Fast Athletic Sneakers",
    "brand": "Skechers",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-SKEC-077",
    "price": 2499,
    "mrp": 3499,
    "discountPct": 29,
    "color": "Blue/Orange",
    "colorHex": "#2563EB",
    "material": "Athletic Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-SKEC-077-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-SKEC-077-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-SKEC-077-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-SKEC-077-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-SKEC-077-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-SKEC-077-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-SKEC-077-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Skechers, Athletic Mesh, Under 4000",
    "storeDescription": "Skechers Kids Go Run Fast Athletic Sneakers in Blue/Orange. Crafted with Athletic Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Skechers Kids Go Run Fast Athletic Sneakers. Designed for kids in a versatile Blue/Orange finish with durable Athletic Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "29% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-078",
    "handle": "kids-sports-asics-contend-8-gs-kids-running-shoes",
    "name": "ASICS Contend 8 GS Kids Running Shoes",
    "brand": "ASICS",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-ASIC-078",
    "price": 2699,
    "mrp": 3499,
    "discountPct": 23,
    "color": "Electric Blue",
    "colorHex": "#3B82F6",
    "material": "Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-ASIC-078-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-ASIC-078-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-ASIC-078-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-ASIC-078-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-ASIC-078-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-ASIC-078-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-ASIC-078-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, ASICS, Mesh, Under 4000",
    "storeDescription": "ASICS Contend 8 GS Kids Running Shoes in Electric Blue. Crafted with Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the ASICS Contend 8 GS Kids Running Shoes. Designed for kids in a versatile Electric Blue finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "ASICS",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-079",
    "handle": "kids-sports-campus-junior-unisex-mesh-running-shoes",
    "name": "Campus Junior Unisex Mesh Running Shoes",
    "brand": "Campus",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-CAMP-079",
    "price": 999,
    "mrp": 1399,
    "discountPct": 29,
    "color": "Grey/Neon",
    "colorHex": "#6B7280",
    "material": "Air Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-CAMP-079-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-CAMP-079-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-CAMP-079-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-CAMP-079-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-CAMP-079-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-CAMP-079-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-CAMP-079-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Campus, Air Mesh, Under 4000",
    "storeDescription": "Campus Junior Unisex Mesh Running Shoes in Grey/Neon. Crafted with Air Mesh for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Campus Junior Unisex Mesh Running Shoes. Designed for kids in a versatile Grey/Neon finish with durable Air Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "29% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-080",
    "handle": "kids-sports-nivia-encounter-junior-football-turf-studs",
    "name": "Nivia Encounter Junior Football Turf Studs",
    "brand": "Nivia",
    "category": "kids",
    "subcategory": "sports",
    "categoryLabel": "Kids \u2022 Sports",
    "baseSku": "KSP-NIVI-080",
    "price": 899,
    "mrp": 1199,
    "discountPct": 25,
    "color": "Yellow/Black",
    "colorHex": "#EAB308",
    "material": "TPU/Synthetic",
    "hsnCode": "640219",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KSP-NIVI-080-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KSP-NIVI-080-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KSP-NIVI-080-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KSP-NIVI-080-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KSP-NIVI-080-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KSP-NIVI-080-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KSP-NIVI-080-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Sports, Nivia, TPU/Synthetic, Under 4000",
    "storeDescription": "Nivia Encounter Junior Football Turf Studs in Yellow/Black. Crafted with TPU/Synthetic for kids sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Nivia Encounter Junior Football Turf Studs. Designed for kids in a versatile Yellow/Black finish with durable TPU/Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-20.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-20.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-081",
    "handle": "kids-daily-use-crocs-classic-kids-clogs",
    "name": "Crocs Classic Kids Clogs",
    "brand": "Crocs",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-CROC-081",
    "price": 1995,
    "mrp": 2495,
    "discountPct": 20,
    "color": "Bright Cobalt",
    "colorHex": "#2563EB",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-CROC-081-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-CROC-081-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-CROC-081-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-CROC-081-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-CROC-081-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-CROC-081-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-CROC-081-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Classic Kids Clogs in Bright Cobalt. Crafted with Croslite EVA for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Classic Kids Clogs. Designed for kids in a versatile Bright Cobalt finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-082",
    "handle": "kids-daily-use-crocs-crocband-kids-fun-lab-clogs",
    "name": "Crocs Crocband Kids Fun Lab Clogs",
    "brand": "Crocs",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-CROC-082",
    "price": 2295,
    "mrp": 2995,
    "discountPct": 23,
    "color": "Navy/Red",
    "colorHex": "#1E3A8A",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-CROC-082-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-CROC-082-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-CROC-082-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-CROC-082-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-CROC-082-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-CROC-082-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-CROC-082-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Crocband Kids Fun Lab Clogs in Navy/Red. Crafted with Croslite EVA for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Crocband Kids Fun Lab Clogs. Designed for kids in a versatile Navy/Red finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-083",
    "handle": "kids-daily-use-converse-chuck-taylor-all-star-kids-low-top-canvas",
    "name": "Converse Chuck Taylor All Star Kids Low-Top Canvas",
    "brand": "Converse",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-CONV-083",
    "price": 2999,
    "mrp": 3499,
    "discountPct": 14,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-CONV-083-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-CONV-083-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-CONV-083-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-CONV-083-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-CONV-083-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-CONV-083-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-CONV-083-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Converse, Canvas, Under 4000",
    "storeDescription": "Converse Chuck Taylor All Star Kids Low-Top Canvas in White. Crafted with Canvas for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Converse Chuck Taylor All Star Kids Low-Top Canvas. Designed for kids in a versatile White finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Converse",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-084",
    "handle": "kids-daily-use-skechers-kids-skech-lite-light-up-casual-sneakers",
    "name": "Skechers Kids Skech-Lite Light-Up Casual Sneakers",
    "brand": "Skechers",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-SKEC-084",
    "price": 2699,
    "mrp": 3599,
    "discountPct": 25,
    "color": "Black/Blue",
    "colorHex": "#1A1A1A",
    "material": "Mesh/Synthetic",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-SKEC-084-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-SKEC-084-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-SKEC-084-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-SKEC-084-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-SKEC-084-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-SKEC-084-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-SKEC-084-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Skechers, Mesh/Synthetic, Under 4000",
    "storeDescription": "Skechers Kids Skech-Lite Light-Up Casual Sneakers in Black/Blue. Crafted with Mesh/Synthetic for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Skechers Kids Skech-Lite Light-Up Casual Sneakers. Designed for kids in a versatile Black/Blue finish with durable Mesh/Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-085",
    "handle": "kids-daily-use-adidas-grand-court-kids-hook-and-loop-sneakers",
    "name": "Adidas Grand Court Kids Hook-and-Loop Sneakers",
    "brand": "Adidas",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-ADID-085",
    "price": 2199,
    "mrp": 2999,
    "discountPct": 27,
    "color": "White/Green",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-ADID-085-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-ADID-085-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-ADID-085-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-ADID-085-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-ADID-085-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-ADID-085-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-ADID-085-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Adidas, Synthetic Leather, Under 4000",
    "storeDescription": "Adidas Grand Court Kids Hook-and-Loop Sneakers in White/Green. Crafted with Synthetic Leather for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Grand Court Kids Hook-and-Loop Sneakers. Designed for kids in a versatile White/Green finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-086",
    "handle": "kids-daily-use-puma-runner-v2-youth-sneakers",
    "name": "Puma Runner V2 Youth Sneakers",
    "brand": "Puma",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-PUMA-086",
    "price": 2078,
    "mrp": 2799,
    "discountPct": 26,
    "color": "Gray/Green",
    "colorHex": "#6B7280",
    "material": "Textile",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-PUMA-086-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-PUMA-086-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-PUMA-086-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-PUMA-086-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-PUMA-086-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-PUMA-086-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-PUMA-086-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Puma, Textile, Under 4000",
    "storeDescription": "Puma Runner V2 Youth Sneakers in Gray/Green. Crafted with Textile for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Puma Runner V2 Youth Sneakers. Designed for kids in a versatile Gray/Green finish with durable Textile construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "26% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-087",
    "handle": "kids-daily-use-bata-bubblegummers-kids-velcro-everyday-sneakers",
    "name": "Bata Bubblegummers Kids Velcro Everyday Sneakers",
    "brand": "Bata",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-BATA-087",
    "price": 899,
    "mrp": 1099,
    "discountPct": 18,
    "color": "Blue/Yellow",
    "colorHex": "#3B82F6",
    "material": "Canvas/Synthetic",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-BATA-087-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-BATA-087-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-BATA-087-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-BATA-087-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-BATA-087-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-BATA-087-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-BATA-087-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Bata, Canvas/Synthetic, Under 4000",
    "storeDescription": "Bata Bubblegummers Kids Velcro Everyday Sneakers in Blue/Yellow. Crafted with Canvas/Synthetic for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Bata Bubblegummers Kids Velcro Everyday Sneakers. Designed for kids in a versatile Blue/Yellow finish with durable Canvas/Synthetic construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Bata",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-088",
    "handle": "kids-daily-use-lee-cooper-kids-denim-canvas-casual-slip-ons",
    "name": "Lee Cooper Kids Denim & Canvas Casual Slip-Ons",
    "brand": "Lee Cooper",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-LEEC-088",
    "price": 1199,
    "mrp": 1699,
    "discountPct": 29,
    "color": "Indigo Denim",
    "colorHex": "#1E40AF",
    "material": "Denim Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-LEEC-088-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-LEEC-088-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-LEEC-088-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-LEEC-088-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-LEEC-088-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-LEEC-088-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-LEEC-088-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Lee Cooper, Denim Canvas, Under 4000",
    "storeDescription": "Lee Cooper Kids Denim & Canvas Casual Slip-Ons in Indigo Denim. Crafted with Denim Canvas for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Lee Cooper Kids Denim & Canvas Casual Slip-Ons. Designed for kids in a versatile Indigo Denim finish with durable Denim Canvas construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "29% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-089",
    "handle": "kids-daily-use-campus-kids-lightweight-everyday-walking-shoes",
    "name": "Campus Kids Lightweight Everyday Walking Shoes",
    "brand": "Campus",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-CAMP-089",
    "price": 999,
    "mrp": 1299,
    "discountPct": 23,
    "color": "Navy",
    "colorHex": "#1E3A8A",
    "material": "Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-CAMP-089-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-CAMP-089-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-CAMP-089-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-CAMP-089-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-CAMP-089-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-CAMP-089-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-CAMP-089-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Campus, Mesh, Under 4000",
    "storeDescription": "Campus Kids Lightweight Everyday Walking Shoes in Navy. Crafted with Mesh for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Campus Kids Lightweight Everyday Walking Shoes. Designed for kids in a versatile Navy finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "Campus",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-090",
    "handle": "kids-daily-use-asian-kids-breathable-everyday-knit-sneakers",
    "name": "Asian Kids Breathable Everyday Knit Sneakers",
    "brand": "Asian",
    "category": "kids",
    "subcategory": "daily-use",
    "categoryLabel": "Kids \u2022 Daily Use",
    "baseSku": "KDA-ASIA-090",
    "price": 699,
    "mrp": 999,
    "discountPct": 30,
    "color": "Grey",
    "colorHex": "#6B7280",
    "material": "Knit Mesh",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 10C",
        "sku": "KDA-ASIA-090-10C",
        "stock": 10
      },
      {
        "label": "UK 11C",
        "sku": "KDA-ASIA-090-11C",
        "stock": 10
      },
      {
        "label": "UK 12C",
        "sku": "KDA-ASIA-090-12C",
        "stock": 10
      },
      {
        "label": "UK 13C",
        "sku": "KDA-ASIA-090-13C",
        "stock": 10
      },
      {
        "label": "UK 1",
        "sku": "KDA-ASIA-090-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KDA-ASIA-090-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KDA-ASIA-090-3",
        "stock": 10
      }
    ],
    "totalStock": 80,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Daily Use, Asian, Knit Mesh, Under 4000",
    "storeDescription": "Asian Kids Breathable Everyday Knit Sneakers in Grey. Crafted with Knit Mesh for kids daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Asian Kids Breathable Everyday Knit Sneakers. Designed for kids in a versatile Grey finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 10C, UK 11C, UK 12C, UK 13C, UK 1, UK 2, UK 3). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-05.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-05.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-091",
    "handle": "unisex-formal-bata-unisex-classic-black-penny-loafers",
    "name": "Bata Unisex Classic Black Penny Loafers",
    "brand": "Bata",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-BATA-091",
    "price": 1499,
    "mrp": 1999,
    "discountPct": 25,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-BATA-091-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-BATA-091-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-BATA-091-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-BATA-091-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-BATA-091-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-BATA-091-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-BATA-091-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Bata, Synthetic Leather, Under 4000",
    "storeDescription": "Bata Unisex Classic Black Penny Loafers in Black. Crafted with Synthetic Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Unisex Classic Black Penny Loafers. Designed for unisex in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-06.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-06.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-092",
    "handle": "unisex-formal-bata-unisex-white-uniform-formal-lace-ups",
    "name": "Bata Unisex White Uniform Formal Lace-Ups",
    "brand": "Bata",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-BATA-092",
    "price": 799,
    "mrp": 999,
    "discountPct": 20,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "Canvas/Synthetic",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-BATA-092-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-BATA-092-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-BATA-092-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-BATA-092-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-BATA-092-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-BATA-092-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-BATA-092-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Bata, Canvas/Synthetic, Under 4000",
    "storeDescription": "Bata Unisex White Uniform Formal Lace-Ups in White. Crafted with Canvas/Synthetic for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Bata Unisex White Uniform Formal Lace-Ups. Designed for unisex in a versatile White finish with durable Canvas/Synthetic construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-093",
    "handle": "unisex-formal-red-tape-unisex-matte-black-classic-derby-shoes",
    "name": "Red Tape Unisex Matte Black Classic Derby Shoes",
    "brand": "Red Tape",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-REDT-093",
    "price": 1899,
    "mrp": 3999,
    "discountPct": 53,
    "color": "Matte Black",
    "colorHex": "#1A1A1A",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-REDT-093-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-REDT-093-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-REDT-093-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-REDT-093-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-REDT-093-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-REDT-093-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-REDT-093-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Red Tape, Genuine Leather, Under 4000",
    "storeDescription": "Red Tape Unisex Matte Black Classic Derby Shoes in Matte Black. Crafted with Genuine Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Red Tape Unisex Matte Black Classic Derby Shoes. Designed for unisex in a versatile Matte Black finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "53% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-03.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-03.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-094",
    "handle": "unisex-formal-mochi-unisex-round-toe-leather-formal-loafers",
    "name": "Mochi Unisex Round-Toe Leather Formal Loafers",
    "brand": "Mochi",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-MOCH-094",
    "price": 2490,
    "mrp": 2990,
    "discountPct": 17,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-MOCH-094-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-MOCH-094-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-MOCH-094-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-MOCH-094-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-MOCH-094-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-MOCH-094-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-MOCH-094-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Mochi, Leather, Under 4000",
    "storeDescription": "Mochi Unisex Round-Toe Leather Formal Loafers in Black. Crafted with Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Mochi Unisex Round-Toe Leather Formal Loafers. Designed for unisex in a versatile Black finish with durable Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Mochi",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-095",
    "handle": "unisex-formal-monkstory-statesman-patent-d-ring-formal-loafers",
    "name": "Monkstory Statesman Patent D-Ring Formal Loafers",
    "brand": "Monkstory",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-MONK-095",
    "price": 2620,
    "mrp": 3499,
    "discountPct": 25,
    "color": "Gloss Black",
    "colorHex": "#111827",
    "material": "Vegan Patent Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-MONK-095-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-MONK-095-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-MONK-095-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-MONK-095-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-MONK-095-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-MONK-095-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-MONK-095-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Monkstory, Vegan Patent Leather, Under 4000",
    "storeDescription": "Monkstory Statesman Patent D-Ring Formal Loafers in Gloss Black. Crafted with Vegan Patent Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Monkstory Statesman Patent D-Ring Formal Loafers. Designed for unisex in a versatile Gloss Black finish with durable Vegan Patent Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-096",
    "handle": "unisex-formal-hoversoul-scana-unisex-black-formal-loafers",
    "name": "Hoversoul Scana Unisex Black Formal Loafers",
    "brand": "Hoversoul",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-HOVE-096",
    "price": 1999,
    "mrp": 2999,
    "discountPct": 33,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Vegan Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-HOVE-096-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-HOVE-096-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-HOVE-096-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-HOVE-096-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-HOVE-096-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-HOVE-096-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-HOVE-096-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Hoversoul, Vegan Leather, Under 4000",
    "storeDescription": "Hoversoul Scana Unisex Black Formal Loafers in Black. Crafted with Vegan Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Hoversoul Scana Unisex Black Formal Loafers. Designed for unisex in a versatile Black finish with durable Vegan Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-06.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-06.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-097",
    "handle": "unisex-formal-liberty-unisex-classic-black-formal-slip-ons",
    "name": "Liberty Unisex Classic Black Formal Slip-Ons",
    "brand": "Liberty",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-LIBE-097",
    "price": 1299,
    "mrp": 1699,
    "discountPct": 24,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-LIBE-097-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-LIBE-097-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-LIBE-097-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-LIBE-097-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-LIBE-097-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-LIBE-097-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-LIBE-097-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Liberty, Synthetic Leather, Under 4000",
    "storeDescription": "Liberty Unisex Classic Black Formal Slip-Ons in Black. Crafted with Synthetic Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Liberty Unisex Classic Black Formal Slip-Ons. Designed for unisex in a versatile Black finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Liberty",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-03.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-03.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-098",
    "handle": "unisex-formal-action-unisex-soft-cushion-office-formal-shoes",
    "name": "Action Unisex Soft-Cushion Office Formal Shoes",
    "brand": "Action",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-ACTI-098",
    "price": 1199,
    "mrp": 1599,
    "discountPct": 25,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-ACTI-098-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-ACTI-098-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-ACTI-098-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-ACTI-098-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-ACTI-098-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-ACTI-098-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-ACTI-098-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Action, Synthetic, Under 4000",
    "storeDescription": "Action Unisex Soft-Cushion Office Formal Shoes in Black. Crafted with Synthetic for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Action Unisex Soft-Cushion Office Formal Shoes. Designed for unisex in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "25% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-02.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-02.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-099",
    "handle": "unisex-formal-lee-cooper-unisex-tan-smart-formal-loafers",
    "name": "Lee Cooper Unisex Tan Smart-Formal Loafers",
    "brand": "Lee Cooper",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-LEEC-099",
    "price": 2399,
    "mrp": 3299,
    "discountPct": 27,
    "color": "Tan",
    "colorHex": "#B5651D",
    "material": "Genuine Leather",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-LEEC-099-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-LEEC-099-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-LEEC-099-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-LEEC-099-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-LEEC-099-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-LEEC-099-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-LEEC-099-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, Lee Cooper, Genuine Leather, Under 4000",
    "storeDescription": "Lee Cooper Unisex Tan Smart-Formal Loafers in Tan. Crafted with Genuine Leather for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the Lee Cooper Unisex Tan Smart-Formal Loafers. Designed for unisex in a versatile Tan finish with durable Genuine Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-04.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-04.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-100",
    "handle": "unisex-formal-hrx-unisex-back-to-school-formal-shoes",
    "name": "HRX Unisex Back-to-School Formal Shoes",
    "brand": "HRX",
    "category": "unisex",
    "subcategory": "formal",
    "categoryLabel": "Unisex \u2022 Formal",
    "baseSku": "UFO-HRXX-100",
    "price": 999,
    "mrp": 1999,
    "discountPct": 50,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UFO-HRXX-100-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UFO-HRXX-100-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UFO-HRXX-100-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UFO-HRXX-100-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UFO-HRXX-100-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UFO-HRXX-100-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UFO-HRXX-100-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Formal, HRX, Synthetic, Under 4000",
    "storeDescription": "HRX Unisex Back-to-School Formal Shoes in Black. Crafted with Synthetic for unisex formal wear.",
    "longDescription": "Elevate your formal footwear collection with the HRX Unisex Back-to-School Formal Shoes. Designed for unisex in a versatile Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "50% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-01.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-01.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Top & Stitching",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Architectural Heel",
        "src": "assets/images/bestseller-5.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "PROD-101",
    "handle": "unisex-sports-adidas-duramo-sl-running-shoes",
    "name": "Adidas Duramo SL Running Shoes",
    "brand": "Adidas",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-ADID-101",
    "price": 3499,
    "mrp": 4999,
    "discountPct": 30,
    "color": "Core Black",
    "colorHex": "#1A1A1A",
    "material": "Mono Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-ADID-101-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-ADID-101-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-ADID-101-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-ADID-101-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-ADID-101-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-ADID-101-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-ADID-101-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Adidas, Mono Mesh, Under 4000",
    "storeDescription": "Adidas Duramo SL Running Shoes in Core Black. Crafted with Mono Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Duramo SL Running Shoes. Designed for unisex in a versatile Core Black finish with durable Mono Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-09.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-09.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-102",
    "handle": "unisex-sports-adidas-lite-racer-3-0-running-training-shoes",
    "name": "Adidas Lite Racer 3.0 Running & Training Shoes",
    "brand": "Adidas",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-ADID-102",
    "price": 2999,
    "mrp": 4599,
    "discountPct": 35,
    "color": "Grey/White",
    "colorHex": "#6B7280",
    "material": "Textile Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-ADID-102-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-ADID-102-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-ADID-102-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-ADID-102-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-ADID-102-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-ADID-102-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-ADID-102-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Adidas, Textile Mesh, Under 4000",
    "storeDescription": "Adidas Lite Racer 3.0 Running & Training Shoes in Grey/White. Crafted with Textile Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Adidas Lite Racer 3.0 Running & Training Shoes. Designed for unisex in a versatile Grey/White finish with durable Textile Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": true,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-103",
    "handle": "unisex-sports-puma-conduct-pro-unisex-running-shoes",
    "name": "Puma Conduct Pro Unisex Running Shoes",
    "brand": "Puma",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-PUMA-103",
    "price": 3299,
    "mrp": 4999,
    "discountPct": 34,
    "color": "Black/Lime",
    "colorHex": "#1A1A1A",
    "material": "Engineered Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-PUMA-103-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-PUMA-103-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-PUMA-103-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-PUMA-103-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-PUMA-103-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-PUMA-103-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-PUMA-103-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Puma, Engineered Mesh, Under 4000",
    "storeDescription": "Puma Conduct Pro Unisex Running Shoes in Black/Lime. Crafted with Engineered Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Conduct Pro Unisex Running Shoes. Designed for unisex in a versatile Black/Lime finish with durable Engineered Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "34% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-104",
    "handle": "unisex-sports-puma-softride-pro-unisex-cushioning-runners",
    "name": "Puma Softride Pro Unisex Cushioning Runners",
    "brand": "Puma",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-PUMA-104",
    "price": 3499,
    "mrp": 4999,
    "discountPct": 30,
    "color": "White/Black",
    "colorHex": "#FFFFFF",
    "material": "Knit Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-PUMA-104-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-PUMA-104-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-PUMA-104-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-PUMA-104-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-PUMA-104-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-PUMA-104-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-PUMA-104-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Puma, Knit Mesh, Under 4000",
    "storeDescription": "Puma Softride Pro Unisex Cushioning Runners in White/Black. Crafted with Knit Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Puma Softride Pro Unisex Cushioning Runners. Designed for unisex in a versatile White/Black finish with durable Knit Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-105",
    "handle": "unisex-sports-reebok-stride-runner-unisex-training-shoes",
    "name": "Reebok Stride Runner Unisex Training Shoes",
    "brand": "Reebok",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-REEB-105",
    "price": 2599,
    "mrp": 3999,
    "discountPct": 35,
    "color": "Navy/White",
    "colorHex": "#1E3A8A",
    "material": "Breathable Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-REEB-105-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-REEB-105-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-REEB-105-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-REEB-105-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-REEB-105-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-REEB-105-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-REEB-105-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Reebok, Breathable Mesh, Under 4000",
    "storeDescription": "Reebok Stride Runner Unisex Training Shoes in Navy/White. Crafted with Breathable Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Reebok Stride Runner Unisex Training Shoes. Designed for unisex in a versatile Navy/White finish with durable Breathable Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "35% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-106",
    "handle": "unisex-sports-asics-jolt-4-unisex-road-running-shoes",
    "name": "ASICS Jolt 4 Unisex Road Running Shoes",
    "brand": "ASICS",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-ASIC-106",
    "price": 3299,
    "mrp": 4499,
    "discountPct": 27,
    "color": "Black/Graphite",
    "colorHex": "#1A1A1A",
    "material": "Athletic Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-ASIC-106-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-ASIC-106-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-ASIC-106-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-ASIC-106-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-ASIC-106-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-ASIC-106-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-ASIC-106-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, ASICS, Athletic Mesh, Under 4000",
    "storeDescription": "ASICS Jolt 4 Unisex Road Running Shoes in Black/Graphite. Crafted with Athletic Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the ASICS Jolt 4 Unisex Road Running Shoes. Designed for unisex in a versatile Black/Graphite finish with durable Athletic Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "27% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-08.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-08.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-107",
    "handle": "unisex-sports-cultsport-cult-x1-unisex-training-shoes",
    "name": "Cultsport Cult X1 Unisex Training Shoes",
    "brand": "Cultsport",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-CULT-107",
    "price": 2799,
    "mrp": 3999,
    "discountPct": 30,
    "color": "Black/Orange",
    "colorHex": "#1A1A1A",
    "material": "Flyknit Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-CULT-107-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-CULT-107-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-CULT-107-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-CULT-107-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-CULT-107-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-CULT-107-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-CULT-107-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Cultsport, Flyknit Mesh, Under 4000",
    "storeDescription": "Cultsport Cult X1 Unisex Training Shoes in Black/Orange. Crafted with Flyknit Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Cultsport Cult X1 Unisex Training Shoes. Designed for unisex in a versatile Black/Orange finish with durable Flyknit Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "30% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-11.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-11.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-108",
    "handle": "unisex-sports-hrx-hrx-001-33-unisex-running-shoes",
    "name": "HRX HRX-001 33 Unisex Running Shoes",
    "brand": "HRX",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-HRXX-108",
    "price": 1149,
    "mrp": 2799,
    "discountPct": 59,
    "color": "Olive/Black",
    "colorHex": "#4D7C0F",
    "material": "Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-HRXX-108-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-HRXX-108-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-HRXX-108-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-HRXX-108-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-HRXX-108-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-HRXX-108-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-HRXX-108-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, HRX, Mesh, Under 4000",
    "storeDescription": "HRX HRX-001 33 Unisex Running Shoes in Olive/Black. Crafted with Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the HRX HRX-001 33 Unisex Running Shoes. Designed for unisex in a versatile Olive/Black finish with durable Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "59% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-10.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-10.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-109",
    "handle": "unisex-sports-sg-savage-spikes-1-0-unisex-cricket-shoes",
    "name": "SG Savage Spikes 1.0 Unisex Cricket Shoes",
    "brand": "SG",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-SGXX-109",
    "price": 1799,
    "mrp": 2499,
    "discountPct": 28,
    "color": "White/Blue",
    "colorHex": "#FFFFFF",
    "material": "PU/Mesh",
    "hsnCode": "640219",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-SGXX-109-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-SGXX-109-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-SGXX-109-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-SGXX-109-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-SGXX-109-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-SGXX-109-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-SGXX-109-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, SG, PU/Mesh, Under 4000",
    "storeDescription": "SG Savage Spikes 1.0 Unisex Cricket Shoes in White/Blue. Crafted with PU/Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the SG Savage Spikes 1.0 Unisex Cricket Shoes. Designed for unisex in a versatile White/Blue finish with durable PU/Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "28% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-12.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-12.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-110",
    "handle": "unisex-sports-lotto-brasil-select-unisex-court-sports-shoes",
    "name": "Lotto Brasil Select Unisex Court & Sports Shoes",
    "brand": "Lotto",
    "category": "unisex",
    "subcategory": "sports",
    "categoryLabel": "Unisex \u2022 Sports",
    "baseSku": "USP-LOTT-110",
    "price": 2199,
    "mrp": 3299,
    "discountPct": 33,
    "color": "White/Green",
    "colorHex": "#FFFFFF",
    "material": "Synthetic/Mesh",
    "hsnCode": "640411",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "USP-LOTT-110-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "USP-LOTT-110-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "USP-LOTT-110-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "USP-LOTT-110-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "USP-LOTT-110-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "USP-LOTT-110-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "USP-LOTT-110-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Sports, Lotto, Synthetic/Mesh, Under 4000",
    "storeDescription": "Lotto Brasil Select Unisex Court & Sports Shoes in White/Green. Crafted with Synthetic/Mesh for unisex sports wear.",
    "longDescription": "Elevate your sports footwear collection with the Lotto Brasil Select Unisex Court & Sports Shoes. Designed for unisex in a versatile White/Green finish with durable Synthetic/Mesh construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "33% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-07.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-07.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      },
      {
        "label": "Dynamic Knit",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Outsole & Grip",
        "src": "assets/images/runner-3.jpg"
      },
      {
        "label": "Court & Track",
        "src": "assets/images/runner-4.jpg"
      }
    ]
  },
  {
    "id": "PROD-111",
    "handle": "unisex-daily-use-converse-chuck-taylor-all-star-high-top-black",
    "name": "Converse Chuck Taylor All Star High Top Black",
    "brand": "Converse",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-CONV-111",
    "price": 3799,
    "mrp": 4299,
    "discountPct": 12,
    "color": "Black/White",
    "colorHex": "#1A1A1A",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-CONV-111-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-CONV-111-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-CONV-111-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-CONV-111-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-CONV-111-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-CONV-111-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-CONV-111-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Converse, Canvas, Under 4000",
    "storeDescription": "Converse Chuck Taylor All Star High Top Black in Black/White. Crafted with Canvas for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Converse Chuck Taylor All Star High Top Black. Designed for unisex in a versatile Black/White finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-112",
    "handle": "unisex-daily-use-converse-chuck-taylor-all-star-low-top-canvas",
    "name": "Converse Chuck Taylor All Star Low Top Canvas",
    "brand": "Converse",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-CONV-112",
    "price": 3499,
    "mrp": 3999,
    "discountPct": 13,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-CONV-112-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-CONV-112-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-CONV-112-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-CONV-112-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-CONV-112-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-CONV-112-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-CONV-112-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Converse, Canvas, Under 4000",
    "storeDescription": "Converse Chuck Taylor All Star Low Top Canvas in Black. Crafted with Canvas for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Converse Chuck Taylor All Star Low Top Canvas. Designed for unisex in a versatile Black finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-113",
    "handle": "unisex-daily-use-crocs-classic-clog",
    "name": "Crocs Classic Clog",
    "brand": "Crocs",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-CROC-113",
    "price": 2995,
    "mrp": 3495,
    "discountPct": 14,
    "color": "Black",
    "colorHex": "#1A1A1A",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-CROC-113-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-CROC-113-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-CROC-113-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-CROC-113-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-CROC-113-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-CROC-113-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-CROC-113-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Classic Clog in Black. Crafted with Croslite EVA for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Classic Clog. Designed for unisex in a versatile Black finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Crocs",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-114",
    "handle": "unisex-daily-use-crocs-crocband-clog",
    "name": "Crocs Crocband Clog",
    "brand": "Crocs",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-CROC-114",
    "price": 3295,
    "mrp": 3995,
    "discountPct": 18,
    "color": "White/Navy",
    "colorHex": "#FFFFFF",
    "material": "Croslite EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-CROC-114-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-CROC-114-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-CROC-114-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-CROC-114-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-CROC-114-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-CROC-114-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-CROC-114-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Crocs, Croslite EVA, Under 4000",
    "storeDescription": "Crocs Crocband Clog in White/Navy. Crafted with Croslite EVA for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Crocs Crocband Clog. Designed for unisex in a versatile White/Navy finish with durable Croslite EVA construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Crocs",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-115",
    "handle": "unisex-daily-use-reebok-courtswift-nectar-low-top-unisex-sneakers",
    "name": "Reebok Courtswift Nectar Low-Top Unisex Sneakers",
    "brand": "Reebok",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-REEB-115",
    "price": 2399,
    "mrp": 3999,
    "discountPct": 40,
    "color": "White/Beige",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-REEB-115-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-REEB-115-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-REEB-115-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-REEB-115-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-REEB-115-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-REEB-115-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-REEB-115-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Reebok, Synthetic Leather, Under 4000",
    "storeDescription": "Reebok Courtswift Nectar Low-Top Unisex Sneakers in White/Beige. Crafted with Synthetic Leather for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Reebok Courtswift Nectar Low-Top Unisex Sneakers. Designed for unisex in a versatile White/Beige finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "40% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-116",
    "handle": "unisex-daily-use-reebok-club-c-chester-synthetic-unisex-sneakers",
    "name": "Reebok Club C Chester Synthetic Unisex Sneakers",
    "brand": "Reebok",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-REEB-116",
    "price": 2399,
    "mrp": 3999,
    "discountPct": 40,
    "color": "Chalk White",
    "colorHex": "#F9FAFB",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-REEB-116-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-REEB-116-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-REEB-116-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-REEB-116-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-REEB-116-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-REEB-116-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-REEB-116-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Reebok, Synthetic, Under 4000",
    "storeDescription": "Reebok Club C Chester Synthetic Unisex Sneakers in Chalk White. Crafted with Synthetic for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Reebok Club C Chester Synthetic Unisex Sneakers. Designed for unisex in a versatile Chalk White finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "40% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-15.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-15.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-117",
    "handle": "unisex-daily-use-puma-smash-hog-synthetic-unisex-sneakers",
    "name": "Puma Smash HOG Synthetic Unisex Sneakers",
    "brand": "Puma",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-PUMA-117",
    "price": 1799,
    "mrp": 3999,
    "discountPct": 55,
    "color": "White/Black",
    "colorHex": "#FFFFFF",
    "material": "Synthetic",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-PUMA-117-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-PUMA-117-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-PUMA-117-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-PUMA-117-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-PUMA-117-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-PUMA-117-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-PUMA-117-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Puma, Synthetic, Under 4000",
    "storeDescription": "Puma Smash HOG Synthetic Unisex Sneakers in White/Black. Crafted with Synthetic for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Puma Smash HOG Synthetic Unisex Sneakers. Designed for unisex in a versatile White/Black finish with durable Synthetic construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "55% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-13.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-13.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-118",
    "handle": "unisex-daily-use-adidas-grand-court-2-0-leather-velcro-unisex",
    "name": "Adidas Grand Court 2.0 Leather Velcro Unisex",
    "brand": "Adidas",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-ADID-118",
    "price": 3599,
    "mrp": 4499,
    "discountPct": 20,
    "color": "White",
    "colorHex": "#FFFFFF",
    "material": "Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-ADID-118-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-ADID-118-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-ADID-118-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-ADID-118-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-ADID-118-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-ADID-118-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-ADID-118-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Adidas, Synthetic Leather, Under 4000",
    "storeDescription": "Adidas Grand Court 2.0 Leather Velcro Unisex in White. Crafted with Synthetic Leather for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Adidas Grand Court 2.0 Leather Velcro Unisex. Designed for unisex in a versatile White finish with durable Synthetic Leather construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Adidas",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-14.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-14.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-119",
    "handle": "unisex-daily-use-vans-asher-slip-on-checkerboard-unisex",
    "name": "Vans Asher Slip-On Checkerboard Unisex",
    "brand": "Vans",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-VANS-119",
    "price": 3499,
    "mrp": 3999,
    "discountPct": 13,
    "color": "Black/White Check",
    "colorHex": "#1A1A1A",
    "material": "Canvas",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-VANS-119-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-VANS-119-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-VANS-119-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-VANS-119-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-VANS-119-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-VANS-119-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-VANS-119-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Vans, Canvas, Under 4000",
    "storeDescription": "Vans Asher Slip-On Checkerboard Unisex in Black/White Check. Crafted with Canvas for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Vans Asher Slip-On Checkerboard Unisex. Designed for unisex in a versatile Black/White Check finish with durable Canvas construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "Vans",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-16.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-16.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "PROD-120",
    "handle": "unisex-daily-use-roadster-unisex-everyday-slip-on-clogs",
    "name": "Roadster Unisex Everyday Slip-On Clogs",
    "brand": "Roadster",
    "category": "unisex",
    "subcategory": "daily-use",
    "categoryLabel": "Unisex \u2022 Daily Use",
    "baseSku": "UDA-ROAD-120",
    "price": 799,
    "mrp": 1499,
    "discountPct": 47,
    "color": "Olive",
    "colorHex": "#4D7C0F",
    "material": "EVA",
    "hsnCode": "640199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 4",
        "sku": "UDA-ROAD-120-4",
        "stock": 10
      },
      {
        "label": "UK 5",
        "sku": "UDA-ROAD-120-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UDA-ROAD-120-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UDA-ROAD-120-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UDA-ROAD-120-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UDA-ROAD-120-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UDA-ROAD-120-10",
        "stock": 10
      }
    ],
    "totalStock": 95,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Daily Use, Roadster, EVA, Under 4000",
    "storeDescription": "Roadster Unisex Everyday Slip-On Clogs in Olive. Crafted with EVA for unisex daily use wear.",
    "longDescription": "Elevate your daily use footwear collection with the Roadster Unisex Everyday Slip-On Clogs. Designed for unisex in a versatile Olive finish with durable EVA construction. Available across standard Indian/UK sizes (UK 4, UK 5, UK 6, UK 7, UK 8, UK 9, UK 10). Priced under \u20b94,000 with easy returns.",
    "badge": "47% Off",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/catalog/shoe-17.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/catalog/shoe-17.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Cushion & Arch",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Weekend Walk",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "bs-3",
    "handle": "siena-suede-loafer",
    "name": "Siena Suede Loafer",
    "brand": "Atelier Siena",
    "category": "men",
    "subcategory": "semi-formal",
    "categoryLabel": "Men \u2022 Semi Formal",
    "baseSku": "MSF-SIEN-001",
    "price": 3499,
    "mrp": 4499,
    "discountPct": 22,
    "color": "Tobacco Suede",
    "colorHex": "#8B5A2B",
    "material": "Italian Suede",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MSF-SIEN-001-6",
        "stock": 12
      },
      {
        "label": "UK 7",
        "sku": "MSF-SIEN-001-7",
        "stock": 12
      },
      {
        "label": "UK 8",
        "sku": "MSF-SIEN-001-8",
        "stock": 12
      },
      {
        "label": "UK 9",
        "sku": "MSF-SIEN-001-9",
        "stock": 12
      },
      {
        "label": "UK 10",
        "sku": "MSF-SIEN-001-10",
        "stock": 12
      },
      {
        "label": "UK 11",
        "sku": "MSF-SIEN-001-11",
        "stock": 12
      }
    ],
    "totalStock": 72,
    "weightG": 820,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Semi Formal, Suede, Loafer",
    "storeDescription": "Unlined Italian suede penny loafer crafted for smart-casual evenings and relaxed tailoring.",
    "longDescription": "Hand-stitched in supple tobacco suede with a flexible Blake-stitched leather sole and cushioned heel cup.",
    "badge": "Top Rated",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-3.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "bs-6",
    "handle": "torino-cognac-low",
    "name": "Torino Cognac Low",
    "brand": "Torino Craft",
    "category": "men",
    "subcategory": "casual",
    "categoryLabel": "Men \u2022 Casual",
    "baseSku": "MCA-TORI-001",
    "price": 2899,
    "mrp": 3699,
    "discountPct": 22,
    "color": "Cognac",
    "colorHex": "#A0522D",
    "material": "Full-Grain Leather",
    "hsnCode": "640399",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MCA-TORI-001-6",
        "stock": 14
      },
      {
        "label": "UK 7",
        "sku": "MCA-TORI-001-7",
        "stock": 14
      },
      {
        "label": "UK 8",
        "sku": "MCA-TORI-001-8",
        "stock": 14
      },
      {
        "label": "UK 9",
        "sku": "MCA-TORI-001-9",
        "stock": 14
      },
      {
        "label": "UK 10",
        "sku": "MCA-TORI-001-10",
        "stock": 14
      },
      {
        "label": "UK 11",
        "sku": "MCA-TORI-001-11",
        "stock": 14
      }
    ],
    "totalStock": 84,
    "weightG": 790,
    "dimensionsCm": {
      "l": 31,
      "w": 20,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Casual, Leather, Low Top",
    "storeDescription": "Minimalist cognac leather court sneaker built for effortless weekend polish.",
    "longDescription": "Supple full-grain calfskin upper paired with a tonal Margom-style rubber cupsole and breathable leather lining.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-6.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/for-him.jpg"
      }
    ]
  },
  {
    "id": "mn-e1",
    "handle": "como-arch-comfort",
    "name": "Como Arch Comfort",
    "brand": "Como Lab",
    "category": "men",
    "subcategory": "ergonomic",
    "categoryLabel": "Men \u2022 Ergonomic",
    "baseSku": "MER-COMO-001",
    "price": 3199,
    "mrp": 3999,
    "discountPct": 20,
    "color": "Stone Grey",
    "colorHex": "#8C8C84",
    "material": "Engineered Knit & EVA",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "MER-COMO-001-6",
        "stock": 10
      },
      {
        "label": "UK 7",
        "sku": "MER-COMO-001-7",
        "stock": 10
      },
      {
        "label": "UK 8",
        "sku": "MER-COMO-001-8",
        "stock": 10
      },
      {
        "label": "UK 9",
        "sku": "MER-COMO-001-9",
        "stock": 10
      },
      {
        "label": "UK 10",
        "sku": "MER-COMO-001-10",
        "stock": 10
      },
      {
        "label": "UK 11",
        "sku": "MER-COMO-001-11",
        "stock": 10
      }
    ],
    "totalStock": 60,
    "weightG": 740,
    "dimensionsCm": {
      "l": 32,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Men, Ergonomic, Arch Support",
    "storeDescription": "Anatomical arch-support sneaker with dual-density zero-fatigue cushioning.",
    "longDescription": "Designed for all-day standing and walking with contoured heel stability and breathable 3D knit.",
    "badge": "Cloud Sole",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-4.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Outsole & Cushion",
        "src": "assets/images/runner-1.jpg"
      }
    ]
  },
  {
    "id": "wm-sf1",
    "handle": "capri-suede-loafer",
    "name": "Capri Suede Loafer",
    "brand": "Atelier Capri",
    "category": "women",
    "subcategory": "semi-formal",
    "categoryLabel": "Women \u2022 Semi Formal",
    "baseSku": "WSF-CAPR-001",
    "price": 3299,
    "mrp": 3999,
    "discountPct": 18,
    "color": "Sand Suede",
    "colorHex": "#C8B092",
    "material": "Soft Suede",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WSF-CAPR-001-3",
        "stock": 12
      },
      {
        "label": "UK 4",
        "sku": "WSF-CAPR-001-4",
        "stock": 12
      },
      {
        "label": "UK 5",
        "sku": "WSF-CAPR-001-5",
        "stock": 12
      },
      {
        "label": "UK 6",
        "sku": "WSF-CAPR-001-6",
        "stock": 12
      },
      {
        "label": "UK 7",
        "sku": "WSF-CAPR-001-7",
        "stock": 12
      },
      {
        "label": "UK 8",
        "sku": "WSF-CAPR-001-8",
        "stock": 12
      }
    ],
    "totalStock": 72,
    "weightG": 680,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Semi Formal, Suede",
    "storeDescription": "Supple sand suede loafer balancing tailored structure with glove-soft comfort.",
    "longDescription": "Crafted with a softly rounded almond toe, padded memory footbed, and flexible non-slip outsole.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-3.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Editorial View",
        "src": "assets/images/for-her.jpg"
      },
      {
        "label": "Heel & Detail",
        "src": "assets/images/bestseller-5.jpg"
      }
    ]
  },
  {
    "id": "wm-c1",
    "handle": "sorrento-court-sneaker",
    "name": "Sorrento Court Sneaker",
    "brand": "Sorrento",
    "category": "women",
    "subcategory": "casual",
    "categoryLabel": "Women \u2022 Casual",
    "baseSku": "WCA-SORR-001",
    "price": 2799,
    "mrp": 3499,
    "discountPct": 20,
    "color": "Ivory",
    "colorHex": "#F5F2EB",
    "material": "Nappa Leather",
    "hsnCode": "640399",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WCA-SORR-001-3",
        "stock": 14
      },
      {
        "label": "UK 4",
        "sku": "WCA-SORR-001-4",
        "stock": 14
      },
      {
        "label": "UK 5",
        "sku": "WCA-SORR-001-5",
        "stock": 14
      },
      {
        "label": "UK 6",
        "sku": "WCA-SORR-001-6",
        "stock": 14
      },
      {
        "label": "UK 7",
        "sku": "WCA-SORR-001-7",
        "stock": 14
      },
      {
        "label": "UK 8",
        "sku": "WCA-SORR-001-8",
        "stock": 14
      }
    ],
    "totalStock": 84,
    "weightG": 690,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Casual, Ivory, Court",
    "storeDescription": "Crisp ivory court sneaker with warm taupe suede heel tab.",
    "longDescription": "Minimalist Italian-inspired court silhouette with cushioned OrthoLite insole for effortless daily wear.",
    "badge": "Popular",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-1.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Editorial View",
        "src": "assets/images/for-her.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-6.jpg"
      }
    ]
  },
  {
    "id": "wm-e1",
    "handle": "lucca-ergonomic-runner",
    "name": "Lucca Ergonomic Runner",
    "brand": "Lucca",
    "category": "women",
    "subcategory": "ergonomic",
    "categoryLabel": "Women \u2022 Ergonomic",
    "baseSku": "WER-LUCC-001",
    "price": 2999,
    "mrp": 3799,
    "discountPct": 21,
    "color": "Sage Ivory",
    "colorHex": "#D6D8CE",
    "material": "Breathable Mesh & Bio-Foam",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 3",
        "sku": "WER-LUCC-001-3",
        "stock": 12
      },
      {
        "label": "UK 4",
        "sku": "WER-LUCC-001-4",
        "stock": 12
      },
      {
        "label": "UK 5",
        "sku": "WER-LUCC-001-5",
        "stock": 12
      },
      {
        "label": "UK 6",
        "sku": "WER-LUCC-001-6",
        "stock": 12
      },
      {
        "label": "UK 7",
        "sku": "WER-LUCC-001-7",
        "stock": 12
      },
      {
        "label": "UK 8",
        "sku": "WER-LUCC-001-8",
        "stock": 12
      }
    ],
    "totalStock": 72,
    "weightG": 640,
    "dimensionsCm": {
      "l": 29,
      "w": 19,
      "h": 11
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Women, Ergonomic, Arch Support",
    "storeDescription": "Sculpted ergonomic walker engineered for natural gait alignment.",
    "longDescription": "Features a rocker-geometry midsole that reduces forefoot pressure during long walks.",
    "badge": "Arch Support",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-4.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-2.jpg"
      },
      {
        "label": "Editorial View",
        "src": "assets/images/for-her.jpg"
      }
    ]
  },
  {
    "id": "kd-1",
    "handle": "junior-court-classic",
    "name": "Junior Court Classic",
    "brand": "ESG Junior",
    "category": "kids",
    "subcategory": "casual",
    "categoryLabel": "Kids \u2022 Casual",
    "baseSku": "KCA-JUNI-001",
    "price": 1299,
    "mrp": 1699,
    "discountPct": 24,
    "color": "Cloud White",
    "colorHex": "#F7F7F5",
    "material": "Soft Synthetic Leather",
    "hsnCode": "640299",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 1",
        "sku": "KCA-JUNI-001-1",
        "stock": 15
      },
      {
        "label": "UK 2",
        "sku": "KCA-JUNI-001-2",
        "stock": 15
      },
      {
        "label": "UK 3",
        "sku": "KCA-JUNI-001-3",
        "stock": 15
      },
      {
        "label": "UK 4",
        "sku": "KCA-JUNI-001-4",
        "stock": 15
      },
      {
        "label": "UK 5",
        "sku": "KCA-JUNI-001-5",
        "stock": 15
      }
    ],
    "totalStock": 75,
    "weightG": 520,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Casual, Classic",
    "storeDescription": "Easy-clean junior court sneaker built for playground durability.",
    "longDescription": "Flexible non-marking rubber sole with padded ankle collar for growing feet.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-1.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Play Profile",
        "src": "assets/images/runner-2.jpg"
      }
    ]
  },
  {
    "id": "kd-6",
    "handle": "junior-cloud-step",
    "name": "Junior Cloud Step",
    "brand": "ESG Junior",
    "category": "kids",
    "subcategory": "ergonomic",
    "categoryLabel": "Kids \u2022 Ergonomic",
    "baseSku": "KER-JUNI-006",
    "price": 1399,
    "mrp": 1799,
    "discountPct": 22,
    "color": "Sky & White",
    "colorHex": "#87CEEB",
    "material": "Mesh & Memory EVA",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 1",
        "sku": "KER-JUNI-006-1",
        "stock": 12
      },
      {
        "label": "UK 2",
        "sku": "KER-JUNI-006-2",
        "stock": 12
      },
      {
        "label": "UK 3",
        "sku": "KER-JUNI-006-3",
        "stock": 12
      },
      {
        "label": "UK 4",
        "sku": "KER-JUNI-006-4",
        "stock": 12
      },
      {
        "label": "UK 5",
        "sku": "KER-JUNI-006-5",
        "stock": 12
      }
    ],
    "totalStock": 60,
    "weightG": 480,
    "dimensionsCm": {
      "l": 24,
      "w": 16,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Kids, Ergonomic, Cloud Step",
    "storeDescription": "Featherlight ergonomic runner supporting healthy arch development.",
    "longDescription": "Breathable knit upper with shock-absorbing EVA midsole for active kids.",
    "badge": "Soft Foam",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-4.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-2.jpg"
      }
    ]
  },
  {
    "id": "bs-1",
    "handle": "milano-court-low",
    "name": "Milano Court Low",
    "brand": "Atelier Milano",
    "category": "unisex",
    "subcategory": "casual",
    "categoryLabel": "Unisex \u2022 Casual",
    "baseSku": "UCA-MILA-001",
    "price": 2999,
    "mrp": 3899,
    "discountPct": 23,
    "color": "Chalk & Sand",
    "colorHex": "#EAE4D7",
    "material": "Full-Grain Calfskin",
    "hsnCode": "640399",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 5",
        "sku": "UCA-MILA-001-5",
        "stock": 15
      },
      {
        "label": "UK 6",
        "sku": "UCA-MILA-001-6",
        "stock": 15
      },
      {
        "label": "UK 7",
        "sku": "UCA-MILA-001-7",
        "stock": 15
      },
      {
        "label": "UK 8",
        "sku": "UCA-MILA-001-8",
        "stock": 15
      },
      {
        "label": "UK 9",
        "sku": "UCA-MILA-001-9",
        "stock": 15
      },
      {
        "label": "UK 10",
        "sku": "UCA-MILA-001-10",
        "stock": 15
      }
    ],
    "totalStock": 90,
    "weightG": 760,
    "dimensionsCm": {
      "l": 31,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Casual, Court",
    "storeDescription": "Signature gender-neutral court sneaker with warm sand suede accents.",
    "longDescription": "Our flagship minimalist silhouette crafted for universal comfort and timeless wardrobe pairing.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-1.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-1.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-6.jpg"
      },
      {
        "label": "Lifestyle Editorial",
        "src": "assets/images/hero-gallery.jpg"
      }
    ]
  },
  {
    "id": "bs-4",
    "handle": "verona-sculpt-runner",
    "name": "Verona Sculpt Runner",
    "brand": "Verona Studio",
    "category": "unisex",
    "subcategory": "ergonomic",
    "categoryLabel": "Unisex \u2022 Ergonomic",
    "baseSku": "UER-VERO-004",
    "price": 3199,
    "mrp": 3999,
    "discountPct": 20,
    "color": "Stone & Ivory",
    "colorHex": "#D8D4C9",
    "material": "Sculpted Knit & TPU",
    "hsnCode": "640419",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 5",
        "sku": "UER-VERO-004-5",
        "stock": 12
      },
      {
        "label": "UK 6",
        "sku": "UER-VERO-004-6",
        "stock": 12
      },
      {
        "label": "UK 7",
        "sku": "UER-VERO-004-7",
        "stock": 12
      },
      {
        "label": "UK 8",
        "sku": "UER-VERO-004-8",
        "stock": 12
      },
      {
        "label": "UK 9",
        "sku": "UER-VERO-004-9",
        "stock": 12
      },
      {
        "label": "UK 10",
        "sku": "UER-VERO-004-10",
        "stock": 12
      }
    ],
    "totalStock": 72,
    "weightG": 730,
    "dimensionsCm": {
      "l": 31,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Ergonomic, Sculpt",
    "storeDescription": "Architectural sculpted runner engineered for zero-fatigue city miles.",
    "longDescription": "Responsive dual-density foam midsole paired with anatomical heel lock.",
    "badge": "Best Seller",
    "bestSeller": true,
    "sportsMode": false,
    "image": "assets/images/bestseller-4.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-4.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/runner-1.jpg"
      }
    ]
  },
  {
    "id": "ux-sf1",
    "handle": "siena-studio-loafer",
    "name": "Siena Studio Loafer",
    "brand": "Atelier Siena",
    "category": "unisex",
    "subcategory": "semi-formal",
    "categoryLabel": "Unisex \u2022 Semi Formal",
    "baseSku": "USF-SIEN-001",
    "price": 3399,
    "mrp": 4199,
    "discountPct": 19,
    "color": "Espresso Suede",
    "colorHex": "#5C4033",
    "material": "Brushed Suede",
    "hsnCode": "640359",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 5",
        "sku": "USF-SIEN-001-5",
        "stock": 10
      },
      {
        "label": "UK 6",
        "sku": "USF-SIEN-001-6",
        "stock": 10
      },
      {
        "label": "UK 7",
        "sku": "USF-SIEN-001-7",
        "stock": 10
      },
      {
        "label": "UK 8",
        "sku": "USF-SIEN-001-8",
        "stock": 10
      },
      {
        "label": "UK 9",
        "sku": "USF-SIEN-001-9",
        "stock": 10
      },
      {
        "label": "UK 10",
        "sku": "USF-SIEN-001-10",
        "stock": 10
      }
    ],
    "totalStock": 60,
    "weightG": 780,
    "dimensionsCm": {
      "l": 31,
      "w": 21,
      "h": 12
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Unisex, Semi Formal, Suede",
    "storeDescription": "Versatile brushed suede studio loafer for smart-casual dressing.",
    "longDescription": "Clean apron-toe profile with cushioned leather footbed.",
    "badge": "Studio Edit",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/bestseller-3.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-3.jpg"
      },
      {
        "label": "Side Profile",
        "src": "assets/images/bestseller-2.jpg"
      }
    ]
  },
  {
    "id": "bl-1",
    "handle": "full-grain-espresso-belt",
    "name": "Full-Grain Espresso Belt",
    "brand": "ESG Atelier",
    "category": "belts",
    "subcategory": "formal",
    "categoryLabel": "Belts \u2022 Italian Calfskin",
    "baseSku": "BLT-ESPR-001",
    "price": 1499,
    "mrp": 1999,
    "discountPct": 25,
    "color": "Espresso",
    "colorHex": "#3B281E",
    "material": "Full-Grain Calfskin",
    "hsnCode": "420330",
    "gstPct": 18,
    "sizes": [
      {
        "label": "85 cm",
        "sku": "BLT-ESPR-001-85",
        "stock": 15
      },
      {
        "label": "90 cm",
        "sku": "BLT-ESPR-001-90",
        "stock": 15
      },
      {
        "label": "95 cm",
        "sku": "BLT-ESPR-001-95",
        "stock": 15
      },
      {
        "label": "100 cm",
        "sku": "BLT-ESPR-001-100",
        "stock": 15
      },
      {
        "label": "105 cm",
        "sku": "BLT-ESPR-001-105",
        "stock": 15
      }
    ],
    "totalStock": 75,
    "weightG": 280,
    "dimensionsCm": {
      "l": 16,
      "w": 16,
      "h": 6
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Belts, Calfskin, Formal",
    "storeDescription": "Hand-burnished calfskin belt with solid brushed brass buckle.",
    "longDescription": "Color-matched to our formal leather footwear collection.",
    "badge": "Signature",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/bestseller-2.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-2.jpg"
      },
      {
        "label": "Detail",
        "src": "assets/images/bestseller-3.jpg"
      }
    ]
  },
  {
    "id": "bg-1",
    "handle": "atelier-weekender-holdall",
    "name": "Atelier Weekender Holdall",
    "brand": "ESG Atelier",
    "category": "bags",
    "subcategory": "daily-use",
    "categoryLabel": "Bags \u2022 Travel & Gym",
    "baseSku": "BAG-WEEK-001",
    "price": 3899,
    "mrp": 4999,
    "discountPct": 22,
    "color": "Warm Tan",
    "colorHex": "#9E6B43",
    "material": "Pebbled Leather & Canvas",
    "hsnCode": "420211",
    "gstPct": 18,
    "sizes": [
      {
        "label": "One Size",
        "sku": "BAG-WEEK-001-OS",
        "stock": 10
      }
    ],
    "totalStock": 10,
    "weightG": 1250,
    "dimensionsCm": {
      "l": 48,
      "w": 26,
      "h": 24
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Bags, Holdall, Travel",
    "storeDescription": "Structured weekender bag with dedicated ventilated shoe compartment.",
    "longDescription": "Designed for seamless gym-to-gallery carry with brass zippers and detachable shoulder strap.",
    "badge": "Limited",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/hero-gallery.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/hero-gallery.jpg"
      }
    ]
  },
  {
    "id": "sup-1",
    "handle": "cedar-shoe-trees-care-kit",
    "name": "Cedar Shoe Trees & Care Kit",
    "brand": "ESG Care",
    "category": "supplementary",
    "subcategory": "daily-use",
    "categoryLabel": "Supplementary \u2022 Shoe Care",
    "baseSku": "SUP-CARE-001",
    "price": 899,
    "mrp": 1199,
    "discountPct": 25,
    "color": "Natural Cedar",
    "colorHex": "#C19A6B",
    "material": "Aromatic Red Cedar",
    "hsnCode": "442199",
    "gstPct": 18,
    "sizes": [
      {
        "label": "UK 6",
        "sku": "SUP-CARE-001-6",
        "stock": 20
      },
      {
        "label": "UK 7",
        "sku": "SUP-CARE-001-7",
        "stock": 20
      },
      {
        "label": "UK 8",
        "sku": "SUP-CARE-001-8",
        "stock": 20
      },
      {
        "label": "UK 9",
        "sku": "SUP-CARE-001-9",
        "stock": 20
      },
      {
        "label": "UK 10",
        "sku": "SUP-CARE-001-10",
        "stock": 20
      }
    ],
    "totalStock": 100,
    "weightG": 650,
    "dimensionsCm": {
      "l": 30,
      "w": 14,
      "h": 10
    },
    "onSale": true,
    "qualifiesForReturns": true,
    "tags": "Supplementary, Shoe Care, Cedar",
    "storeDescription": "Aromatic cedar shoe trees with horsehair brush and conditioning balm.",
    "longDescription": "Preserves leather shape, absorbs moisture, and prevents creasing after every wear.",
    "badge": "Essential",
    "bestSeller": false,
    "sportsMode": false,
    "image": "assets/images/bestseller-3.jpg",
    "gallery": [
      {
        "label": "Primary View",
        "src": "assets/images/bestseller-3.jpg"
      }
    ]
  }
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
