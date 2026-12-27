export type ShoeCategory = 'sneaker' | 'formal' | 'sandal' | 'kids';

export interface ShoeColour {
  name: string;
  hex: string;
  bgTint: string;
  image: string;
}

export interface SizeStock {
  uk: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  category: ShoeCategory;
  price: number; // INR
  isSample: boolean;
  shortLine: string;
  colours: ShoeColour[];
  sizes: SizeStock[];
}

export const SHOP_CONFIG = {
  name: 'ELITE SHOE GALLERY',
  area: 'T. Nagar',
  city: 'Chennai',
  address: '42 Pondy Bazaar Road, T. Nagar, Chennai 600017',
  hours: 'Open daily, 10:00 AM to 9:30 PM',
  phone: '+91 98400 00000',
  whatsappDigits: '919840000000',
  mapUrl: 'https://maps.google.com/?q=Pondy+Bazaar+T+Nagar+Chennai',
};

export const PRODUCTS: Product[] = [
  // Sneakers (2)
  {
    id: 'snk-marina-low',
    name: 'Marina Court Low',
    category: 'sneaker',
    price: 2499,
    isSample: true,
    shortLine: 'Sample pair · Breathable canvas & cupsole',
    colours: [
      { name: 'Chalk White', hex: '#EFECE4', bgTint: '#EAE5D9', image: '/shoes/marina-chalk.png' },
      { name: 'Signal Orange', hex: '#FF5A1F', bgTint: '#F5E1D8', image: '/shoes/marina-orange.png' },
      { name: 'Court Green', hex: '#1F6F50', bgTint: '#DCE8E2', image: '/shoes/marina-green.png' },
    ],
    sizes: [
      { uk: 5, stock: 2 },
      { uk: 6, stock: 5 },
      { uk: 7, stock: 4 },
      { uk: 8, stock: 0 },
      { uk: 9, stock: 6 },
      { uk: 10, stock: 3 },
      { uk: 11, stock: 1 },
    ],
  },
  {
    id: 'snk-besant-runner',
    name: 'Besant Dawn Runner',
    category: 'sneaker',
    price: 3499,
    isSample: true,
    shortLine: 'Sample pair · Dual density EVA morning trainer',
    colours: [
      { name: 'Evening Ink', hex: '#17161A', bgTint: '#E2E0E5', image: '/shoes/besant-ink.png' },
      { name: 'Signal Orange', hex: '#FF5A1F', bgTint: '#F7E3DA', image: '/shoes/besant-orange.png' },
    ],
    sizes: [
      { uk: 5, stock: 0 },
      { uk: 6, stock: 3 },
      { uk: 7, stock: 7 },
      { uk: 8, stock: 5 },
      { uk: 9, stock: 2 },
      { uk: 10, stock: 0 },
      { uk: 11, stock: 4 },
    ],
  },

  // Formals (2)
  {
    id: 'frm-mylapore-loafer',
    name: 'Mylapore Penny Loafer',
    category: 'formal',
    price: 2999,
    isSample: true,
    shortLine: 'Sample pair · Cushioned collar for long office hours',
    colours: [
      { name: 'Kraft Tan', hex: '#C9A77C', bgTint: '#EFE6D8', image: '/shoes/mylapore-tan.png' },
      { name: 'Espresso Ink', hex: '#2B2420', bgTint: '#E5E0DC', image: '/shoes/mylapore-ink.png' },
    ],
    sizes: [
      { uk: 5, stock: 1 },
      { uk: 6, stock: 4 },
      { uk: 7, stock: 0 },
      { uk: 8, stock: 6 },
      { uk: 9, stock: 4 },
      { uk: 10, stock: 2 },
      { uk: 11, stock: 0 },
    ],
  },
  {
    id: 'frm-adyar-derby',
    name: 'Adyar Wedding Derby',
    category: 'formal',
    price: 3299,
    isSample: true,
    shortLine: 'Sample pair · Clean almond toe for evening functions',
    colours: [
      { name: 'Midnight Ink', hex: '#17161A', bgTint: '#DFDEE4', image: '/shoes/adyar-ink.png' },
      { name: 'Burnished Cognac', hex: '#9A5B32', bgTint: '#EDE1D8', image: '/shoes/adyar-cognac.png' },
      { name: 'Kraft Sand', hex: '#C9A77C', bgTint: '#EFE8DB', image: '/shoes/adyar-sand.png' },
    ],
    sizes: [
      { uk: 5, stock: 0 },
      { uk: 6, stock: 2 },
      { uk: 7, stock: 5 },
      { uk: 8, stock: 4 },
      { uk: 9, stock: 0 },
      { uk: 10, stock: 3 },
      { uk: 11, stock: 2 },
    ],
  },

  // Sandals (2)
  {
    id: 'snd-katpadi-slide',
    name: 'Bazaar Arch Slide',
    category: 'sandal',
    price: 1199,
    isSample: true,
    shortLine: 'Sample pair · Contoured footbed for humid evenings',
    colours: [
      { name: 'Court Green', hex: '#1F6F50', bgTint: '#DCE8E2', image: '/shoes/bazaar-green.png' },
      { name: 'Kraft Tan', hex: '#C9A77C', bgTint: '#EFE7DA', image: '/shoes/bazaar-tan.png' },
    ],
    sizes: [
      { uk: 5, stock: 5 },
      { uk: 6, stock: 8 },
      { uk: 7, stock: 6 },
      { uk: 8, stock: 3 },
      { uk: 9, stock: 0 },
      { uk: 10, stock: 2 },
      { uk: 11, stock: 1 },
    ],
  },
  {
    id: 'snd-guindy-strap',
    name: 'Guindy Cross Sandal',
    category: 'sandal',
    price: 1499,
    isSample: true,
    shortLine: 'Sample pair · Soft padded straps with grip tread',
    colours: [
      { name: 'Evening Ink', hex: '#17161A', bgTint: '#E2E0E5', image: '/shoes/guindy-ink.png' },
      { name: 'Signal Orange', hex: '#FF5A1F', bgTint: '#F6E3DA', image: '/shoes/guindy-orange.png' },
    ],
    sizes: [
      { uk: 5, stock: 4 },
      { uk: 6, stock: 0 },
      { uk: 7, stock: 5 },
      { uk: 8, stock: 4 },
      { uk: 9, stock: 3 },
      { uk: 10, stock: 0 },
      { uk: 11, stock: 2 },
    ],
  },

  // Kids (2)
  {
    id: 'kds-junior-dash',
    name: 'Junior Dash Velcro',
    category: 'kids',
    price: 999,
    isSample: true,
    shortLine: 'Sample pair · Easy twin strap for school & play',
    colours: [
      { name: 'Signal Orange', hex: '#FF5A1F', bgTint: '#F7E3DA', image: '/shoes/junior-orange.png' },
      { name: 'Chalk White', hex: '#EAE6DC', bgTint: '#EDEAE0', image: '/shoes/junior-chalk.png' },
    ],
    sizes: [
      { uk: 5, stock: 6 },
      { uk: 6, stock: 4 },
      { uk: 7, stock: 3 },
      { uk: 8, stock: 0 },
      { uk: 9, stock: 2 },
      { uk: 10, stock: 0 },
      { uk: 11, stock: 0 },
    ],
  },
  {
    id: 'kds-mini-breeze',
    name: 'Mini Breeze Clog',
    category: 'kids',
    price: 799,
    isSample: true,
    shortLine: 'Sample pair · Featherlight rinseable daily slip-on',
    colours: [
      { name: 'Court Green', hex: '#1F6F50', bgTint: '#DCE8E2', image: '/shoes/mini-green.png' },
      { name: 'Kraft Sand', hex: '#C9A77C', bgTint: '#EFE7DA', image: '/shoes/mini-sand.png' },
      { name: 'Evening Ink', hex: '#17161A', bgTint: '#E2E0E5', image: '/shoes/mini-ink.png' },
    ],
    sizes: [
      { uk: 5, stock: 7 },
      { uk: 6, stock: 5 },
      { uk: 7, stock: 0 },
      { uk: 8, stock: 4 },
      { uk: 9, stock: 3 },
      { uk: 10, stock: 0 },
      { uk: 11, stock: 0 },
    ],
  },
];
