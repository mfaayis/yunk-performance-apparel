export interface ColorVariant {
  id: string;
  name: string;
  hex: string;
  image: string;
  filterClass?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'T-Shirts' | 'Tanks' | 'Bottoms' | 'Accessories';
  price: number;
  gsm: string;
  fabric: string;
  description: string;
  isNew?: boolean;
  variants: ColorVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  variantId: string;
  variantName: string;
  variantHex: string;
  size: SizeOption;
  price: number;
  quantity: number;
  image: string;
}

export type SizeOption = 'S' | 'M' | 'L' | 'XL';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  heroImage: string;
  thumbImage: string;
  thumbType?: 'photo' | 'hydrophobic';
  objectPosition: string;
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  rating: number;
  verifiedItem: string;
}

export interface SocialPost {
  id: string;
  image: string;
  type?: 'photo' | 'hydrophobic';
  objectPosition: string;
  imageClass?: string;
  caption: string;
  likes: string;
  productId: string;
}

export const ASSETS = {
  heroAthlete: '/src/assets/images/hero_yunk_athlete_v2_1796730502648.jpg',
  heroStretchSeries: '/assets/aistudio/image_d0404c70.png',
  teeCrimson: '/src/assets/images/product_tee_crimson_1796723991772.jpg',
  teeCobalt: '/src/assets/images/product_tee_cobalt_1796723993297.jpg',
  teeOlive: '/src/assets/images/product_tee_olive_1796723994520.jpg',
  techMesh: '/src/assets/images/tech_stretch_mesh_1796724011902.jpg',
  storyGym: '/src/assets/images/story_gym_athlete_1796723997993.jpg',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'stretch-reveal',
    indexLabel: '01 / 03',
    title: 'Stretch-Reveal Architecture',
    caption: 'Dynamic side-seam micro-mesh panels expand in motion to release heat.',
    heroImage: ASSETS.heroAthlete,
    thumbImage: ASSETS.techMesh,
    thumbType: 'photo',
    objectPosition: '50% 8%',
  },
  {
    id: 'athletic-contour',
    indexLabel: '02 / 03',
    title: 'Sculpted Athletic Fit',
    caption: 'Ergonomic shoulder mapping built for unrestricted overhead mobility.',
    heroImage: ASSETS.storyGym,
    thumbImage: ASSETS.teeCrimson,
    thumbType: 'photo',
    objectPosition: 'center 20%',
  },
  {
    id: 'hydrophobic-dry',
    indexLabel: '03 / 03',
    title: 'Hydrophobic Quick-Dry',
    caption: 'Micro-capillary yarns pull sweat away in seconds to keep weight near zero.',
    heroImage: ASSETS.techMesh,
    thumbImage: ASSETS.techMesh,
    thumbType: 'hydrophobic',
    objectPosition: 'center center',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'perf-tee-crimson',
    name: 'Performance Tee',
    subtitle: 'Crimson Core Edition',
    category: 'T-Shirts',
    price: 1499,
    gsm: '175 GSM',
    fabric: '88% Micro-Polyester · 12% Elastane',
    description:
      'Engineered with stretch-reveal crimson micro-mesh gussets along the torso and flatlock ergonomic seams. Designed to breathe through heavy compound sets and stay sharp post-session.',
    isNew: true,
    variants: [
      {
        id: 'obsidian-crimson',
        name: 'Obsidian / Crimson',
        hex: '#111111',
        image: ASSETS.teeCrimson,
      },
      {
        id: 'crimson-flare',
        name: 'Crimson Red',
        hex: '#C81D25',
        image: ASSETS.teeCrimson,
        filterClass: 'saturate-125 contrast-105',
      },
      {
        id: 'ash-silver',
        name: 'Chalk Grey',
        hex: '#C4C4C4',
        image: ASSETS.teeCobalt,
        filterClass: 'grayscale brightness-105',
      },
    ],
  },
  {
    id: 'perf-tee-cobalt',
    name: 'Performance Tee',
    subtitle: 'Midnight Cobalt Edition',
    category: 'T-Shirts',
    price: 1499,
    gsm: '175 GSM',
    fabric: '88% Micro-Polyester · 12% Elastane',
    description:
      'Zero-distraction athletic silhouette featuring deep midnight cobalt ventilation channels, four-way recovery knit, and anti-odour silver-ion treatment.',
    isNew: true,
    variants: [
      {
        id: 'midnight-cobalt',
        name: 'Midnight Cobalt',
        hex: '#1D3557',
        image: ASSETS.teeCobalt,
      },
      {
        id: 'graphite-slate',
        name: 'Graphite',
        hex: '#4A4E54',
        image: ASSETS.teeCobalt,
        filterClass: 'saturate-50 contrast-105',
      },
      {
        id: 'mist-grey',
        name: 'Mist Grey',
        hex: '#C4C4C4',
        image: ASSETS.teeCrimson,
        filterClass: 'grayscale brightness-110',
      },
    ],
  },
  {
    id: 'perf-tee-olive',
    name: 'Performance Tee',
    subtitle: 'Tactical Olive Edition',
    category: 'T-Shirts',
    price: 1499,
    gsm: '175 GSM',
    fabric: '88% Micro-Polyester · 12% Elastane',
    description:
      'Contrasting tactical moss raglan sleeves paired with a matte obsidian chest chassis. Built for outdoor conditioning, lifting, and daily movement.',
    variants: [
      {
        id: 'tactical-olive',
        name: 'Tactical Olive',
        hex: '#3F4B2B',
        image: ASSETS.teeOlive,
      },
      {
        id: 'moss-slate',
        name: 'Deep Moss',
        hex: '#555E44',
        image: ASSETS.teeOlive,
        filterClass: 'contrast-110 brightness-95',
      },
      {
        id: 'stone-grey',
        name: 'Stone Grey',
        hex: '#C4C4C4',
        image: ASSETS.teeOlive,
        filterClass: 'grayscale brightness-105',
      },
    ],
  },
  {
    id: 'aero-compression-tee',
    name: 'Aero Compression Tee',
    subtitle: 'Second-Skin Support',
    category: 'T-Shirts',
    price: 1799,
    gsm: '190 GSM',
    fabric: '82% Nylon · 18% Lycra Sport',
    description:
      'High-modulus compression knit stabilizes major upper-body muscle groups while laser-perforated side ribs open dynamically under flexion.',
    isNew: true,
    variants: [
      {
        id: 'crimson-pulse',
        name: 'Obsidian / Crimson',
        hex: '#C81D25',
        image: ASSETS.heroAthlete,
      },
      {
        id: 'cobalt-pulse',
        name: 'Obsidian / Cobalt',
        hex: '#1D3557',
        image: ASSETS.teeCobalt,
      },
      {
        id: 'stealth-black',
        name: 'Stealth Black',
        hex: '#18181B',
        image: ASSETS.teeCrimson,
        filterClass: 'grayscale contrast-115',
      },
    ],
  },
  {
    id: 'kinetic-tank',
    name: 'Kinetic Training Tank',
    subtitle: 'Drop-Arm Mobility Cut',
    category: 'Tanks',
    price: 1299,
    gsm: '155 GSM',
    fabric: '90% Micro-Polyester · 10% Elastane',
    description:
      'Featherweight breathable training tank engineered with raw-edge bonded armholes and rapid-evaporation micro-mesh back panel.',
    variants: [
      {
        id: 'obsidian-red',
        name: 'Obsidian / Red',
        hex: '#111111',
        image: ASSETS.storyGym,
      },
      {
        id: 'olive-core',
        name: 'Tactical Olive',
        hex: '#3F4B2B',
        image: ASSETS.teeOlive,
      },
    ],
  },
  {
    id: 'motion-shorts',
    name: 'Motion 7" Shorts',
    subtitle: '4-Way Stretch Woven',
    category: 'Bottoms',
    price: 1699,
    gsm: '165 GSM',
    fabric: '86% Recycled Poly · 14% Spandex',
    description:
      'Laser-hemmed training shorts with concealed zip pockets, zero-bounce phone sleeve, and stretch-reveal side vents.',
    variants: [
      {
        id: 'matte-black',
        name: 'Matte Black',
        hex: '#111111',
        image: ASSETS.techMesh,
      },
      {
        id: 'deep-navy',
        name: 'Midnight Navy',
        hex: '#1D3557',
        image: ASSETS.teeCobalt,
      },
    ],
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    quote:
      '“The fit is perfect and the fabric feels premium. Easily my go-to gym tee.”',
    author: 'Arjun M.',
    rating: 5,
    verifiedItem: 'Performance Tee — Crimson',
  },
  {
    id: 'rev-2',
    quote:
      '“Lightweight, breathable and looks way better than regular gym wear.”',
    author: 'Kevin P.',
    rating: 5,
    verifiedItem: 'Performance Tee — Cobalt',
  },
  {
    id: 'rev-3',
    quote:
      '“The stretch design is a game changer. Comfort and style in one.”',
    author: 'Rohan S.',
    rating: 5,
    verifiedItem: 'Performance Tee — Olive',
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'soc-1',
    image: ASSETS.storyGym,
    objectPosition: '28% 72%',
    imageClass: 'scale-125 contrast-115 saturate-50',
    caption: 'Heavy iron, zero distraction. Grip locked in before the top set.',
    likes: '2,840',
    productId: 'perf-tee-crimson',
  },
  {
    id: 'soc-2',
    image: ASSETS.teeCrimson,
    objectPosition: '50% 42%',
    imageClass: 'scale-110 contrast-105',
    caption: 'Sculpted raglan geometry meets stretch-reveal crimson paneling.',
    likes: '3,412',
    productId: 'perf-tee-crimson',
  },
  {
    id: 'soc-3',
    image: ASSETS.storyGym,
    objectPosition: '50% 35%',
    imageClass: 'contrast-110',
    caption: 'Built for the quiet hours between sets. Movement beyond the gym.',
    likes: '4,105',
    productId: 'perf-tee-crimson',
  },
  {
    id: 'soc-4',
    image: ASSETS.techMesh,
    type: 'hydrophobic',
    objectPosition: '50% 50%',
    caption: 'Hydrophobic quick-dry finish tested at 175 GSM. Beads sweat instantly.',
    likes: '1,986',
    productId: 'perf-tee-cobalt',
  },
  {
    id: 'soc-5',
    image: ASSETS.heroAthlete,
    objectPosition: '70% 22%',
    imageClass: 'scale-110',
    caption: 'Built differently. Drop 01 Performance Essentials live now.',
    likes: '5,290',
    productId: 'perf-tee-crimson',
  },
];

export const SIZE_GUIDE = [
  { size: 'S', chest: '36–38"', length: '27.0"', shoulder: '16.8"' },
  { size: 'M', chest: '38–40"', length: '28.0"', shoulder: '17.6"' },
  { size: 'L', chest: '40–42"', length: '29.0"', shoulder: '18.4"' },
  { size: 'XL', chest: '42–44"', length: '30.0"', shoulder: '19.2"' },
];

export const FAQS = [
  {
    q: 'How does the stretch-reveal fabric work?',
    a: 'Our proprietary twin-layer knit locks an ultra-fine crimson, cobalt, or olive perforated micro-mesh beneath a matte obsidian outer weave. As your shoulders and lats flex under load, the outer ribs expand to vent heat and reveal the colour layer underneath.',
  },
  {
    q: 'How should I pick my size in the Performance Tee?',
    a: 'The Performance Tee is tailored to an athletic taper through the chest and waist with stretch shoulder panels. Take your true size for a sharp athletic fit, or size up one for a looser everyday drape.',
  },
  {
    q: 'What is your shipping and return policy?',
    a: 'Orders over ₹1,999 ship free express across India (2–4 business days). Unworn items with tags attached can be exchanged or returned free within 14 days of delivery.',
  },
  {
    q: 'How do I wash YUNK technical fabrics?',
    a: 'Machine wash cold inside-out with mild detergent and hang dry. Avoid fabric softeners or high-heat tumble drying to preserve the hydrophobic quick-dry treatment.',
  },
];

export const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`;
