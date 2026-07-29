export interface CoffeeProduct {
  id: string;
  name: string;
  subtitle: string;
  origin: string;
  altitude: string;
  roastLevel: 'Light' | 'Medium-Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  roastScore: number; // 1-5 scale
  flavorNotes: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  description: string;
  processMethod: string;
  cuppingScore: number;
  category: 'single-origin' | 'blend' | 'espresso' | 'decaf';
  bestFor: string[];
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  productName: string;
  brewMethod: string;
}

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: 'ethiopian-yirgacheffe',
    name: 'Yirgacheffe Floral Reserve',
    subtitle: 'Washed Heirloom Single Origin',
    origin: 'Gedeo Zone, Ethiopia',
    altitude: '1,900 - 2,200m',
    roastLevel: 'Light',
    roastScore: 1.5,
    flavorNotes: ['Jasmine Blossom', 'Bergamot', 'Wild Blueberry', 'Honeyed Lemon'],
    price: 21.00,
    originalPrice: 24.00,
    rating: 4.95,
    reviewCount: 328,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800',
    badge: 'Bestseller',
    description: 'Directly sourced from high-altitude micro-lots in southern Ethiopia. Delicate, tea-like body with sparkling citrus acidity and intoxicating floral aromas.',
    processMethod: 'Washed & Sun-Dried on Raised Beds',
    cuppingScore: 89.5,
    category: 'single-origin',
    bestFor: ['Pour Over', 'Chemex', 'Aeropress', 'Drip']
  },
  {
    id: 'colombian-supremo-dark',
    name: 'Sierra Nevada Midnight',
    subtitle: 'Shade-Grown Organic Dark Roast',
    origin: 'Santa Marta, Colombia',
    altitude: '1,600 - 1,850m',
    roastLevel: 'Dark',
    roastScore: 4.8,
    flavorNotes: ['72% Dark Chocolate', 'Roasted Hazelnut', 'Toasted Brown Sugar', 'Smoky Oak'],
    price: 19.50,
    rating: 4.92,
    reviewCount: 412,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    badge: 'Customer Favorite',
    description: 'Deeply satisfying and velvet-smooth. Grown under native tree canopy in volcanic soil, producing rich chocolate notes with zero bitterness.',
    processMethod: 'Fully Washed & Slow Roasted',
    cuppingScore: 87.0,
    category: 'single-origin',
    bestFor: ['French Press', 'Espresso', 'Moka Pot', 'Cold Brew']
  },
  {
    id: 'aura-signature-blend',
    name: 'Aura Solstice Blend',
    subtitle: 'House Craft Espresso & Filter',
    origin: 'Guatemala & Sumatra Blend',
    altitude: '1,500 - 1,800m',
    roastLevel: 'Medium',
    roastScore: 3.0,
    flavorNotes: ['Salted Caramel', 'Ripe Cherry', 'Toasted Almond', 'Cacao Nibs'],
    price: 18.50,
    originalPrice: 22.00,
    rating: 4.88,
    reviewCount: 560,
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&q=80&w=800',
    badge: 'Award Winner',
    description: 'Our flagship signature roast. Harmoniously balances sweet red berries from Huehuetenango with earthy dark chocolate undertones from Sumatra.',
    processMethod: 'Hybrid Honey & Wet Hulled',
    cuppingScore: 88.0,
    category: 'blend',
    bestFor: ['Drip Machine', 'Espresso', 'Pour Over', 'Milk Drinks']
  },
  {
    id: 'guatemala-antigua-velvet',
    name: 'Antigua Volcanic Gold',
    subtitle: 'Volcanic Soil Organic Medium Roast',
    origin: 'Antigua Valley, Guatemala',
    altitude: '1,650m',
    roastLevel: 'Medium',
    roastScore: 2.8,
    flavorNotes: ['Milk Chocolate', 'Pecan Pie', 'Orange Zest', 'Maple Syrup'],
    price: 20.00,
    rating: 4.90,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800',
    badge: 'Organic Certified',
    description: 'Cultivated in rich volcanic ash surrounded by three volcanoes. Silky medium body with notes of warm spices, smooth caramel, and bright citrus finish.',
    processMethod: 'Washed Micro-Lot',
    cuppingScore: 88.5,
    category: 'single-origin',
    bestFor: ['Pour Over', 'Drip', 'Aeropress']
  },
  {
    id: 'sumatra-mandheling-bold',
    name: 'Sumatra Forest Mahogany',
    subtitle: 'Biodynamic Triple Picked Dark',
    origin: 'Gayo Highlands, Sumatra',
    altitude: '1,300 - 1,600m',
    roastLevel: 'Medium-Dark',
    roastScore: 4.2,
    flavorNotes: ['Pipe Tobacco', 'Dark Molasses', 'Cedarwood', 'Baker\'s Spice'],
    price: 20.50,
    rating: 4.86,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=800',
    badge: 'Direct Trade',
    description: 'Hand-harvested by smallholder women farmers. Viscous, heavy-bodied brew bursting with rustic spices, earthy cacao, and a prolonged sweet finish.',
    processMethod: 'Giling Basah (Wet Hulled)',
    cuppingScore: 86.8,
    category: 'single-origin',
    bestFor: ['French Press', 'Cold Brew', 'Espresso']
  },
  {
    id: 'swiss-water-decaf',
    name: 'Cusco Mountain Decaf',
    subtitle: '100% Chemical-Free Swiss Water Process',
    origin: 'Cusco Region, Peru',
    altitude: '1,700m',
    roastLevel: 'Medium',
    roastScore: 3.2,
    flavorNotes: ['Golden Honey', 'Toasted Graham Cracker', 'Vanilla Bean', 'Red Apple'],
    price: 19.00,
    rating: 4.91,
    reviewCount: 144,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=80&w=800',
    badge: '99.9% Caffeine-Free',
    description: 'Decaffeinated using pure mountain water without chemicals. Preserves 100% of the coffee\'s native organic sweetness, plum notes, and velvety texture.',
    processMethod: 'Swiss Water Processed',
    cuppingScore: 86.0,
    category: 'decaf',
    bestFor: ['Evening Drip', 'Late Night Espresso', 'French Press']
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Elena Rostova',
    location: 'Portland, OR',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '2 days ago',
    title: 'An absolute ritual upgrade!',
    comment: 'The Yirgacheffe floral notes literally fill my entire kitchen every morning. You can smell the incredible freshness the moment you open the valve seal. Best coffee purchase I’ve made in years.',
    verifiedBuyer: true,
    productName: 'Yirgacheffe Floral Reserve',
    brewMethod: 'Chemex Pour-Over'
  },
  {
    id: 'rev-2',
    author: 'Marcus Vance',
    location: 'Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '1 week ago',
    title: 'Zero bitterness, pure dark chocolate bliss',
    comment: 'I usually get acid reflux from dark roasts, but Sierra Nevada Midnight is unbelievably smooth. It brews the richest, thickest French press I’ve ever tasted. Converted subscriber for life.',
    verifiedBuyer: true,
    productName: 'Sierra Nevada Midnight',
    brewMethod: 'French Press'
  },
  {
    id: 'rev-3',
    author: 'Sophia Chen',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '2 weeks ago',
    title: 'The subscription is seamless and ultra-fresh',
    comment: 'Received my bag 3 days after roasting date! The crema on the Aura Solstice Blend when pulled on my espresso machine is rich tiger-striped perfection. Incredible customer care too.',
    verifiedBuyer: true,
    productName: 'Aura Solstice Blend',
    brewMethod: 'Home Espresso Machine'
  }
];

export const SUSTAINABILITY_PILLARS = [
  {
    id: 'direct-trade',
    title: '100% Direct & Fair Trade',
    description: 'We pay 45% above Fair Trade minimums directly to smallholder farming cooperatives in Ethiopia, Colombia, and Peru.',
    icon: 'Handshake'
  },
  {
    id: 'shade-grown',
    title: 'Shade-Grown & Organic',
    description: 'Nurtured under native forest canopy, preserving migratory bird habitats and eliminating synthetic pesticides.',
    icon: 'Trees'
  },
  {
    id: 'small-batch',
    title: 'Solar Small-Batch Roasting',
    description: 'Roasted daily in 15kg bellwether solar-powered roasters to lock in delicate, peak flavor profiles with near-zero emissions.',
    icon: 'Sun'
  },
  {
    id: 'compostable-packaging',
    title: 'Compostable Kraft Packaging',
    description: '100% plant-based plant-wax lined bags with biodegradable degassing valves that return completely to the soil.',
    icon: 'Leaf'
  }
];
