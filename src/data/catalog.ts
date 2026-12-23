export interface Product {
  id: string;
  name: string;
  format: string;
  category: "skin" | "immunity" | "hair" | "mind" | "joint";
  dosha: "vata" | "pitta" | "kapha";
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  benefit: string;
  ingredients: string;
  usage: string;
}

export interface RitualKit {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  mrp: number;
  badge: string;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "kumkumadi-tailam",
    name: "Kumkumadi Tailam",
    format: "Facial Oil · 30 ml",
    category: "skin",
    dosha: "pitta",
    price: 1190,
    mrp: 1350,
    rating: 4.9,
    reviews: 312,
    image: "/images/kumkumadi-oil.jpg",
    benefit: "Illuminates dull skin, evens tone & restores overnight radiance.",
    ingredients: "Kashmiri Saffron, Red Sandalwood, Manjistha, Vetiver, Lotus Stamen",
    usage: "Warm 2–3 drops between palms and press gently onto damp skin every night.",
  },
  {
    id: "chyawanprash-special",
    name: "Chyawanprash Special",
    format: "Avaleha · 500 g",
    category: "immunity",
    dosha: "kapha",
    price: 395,
    mrp: 450,
    rating: 4.8,
    reviews: 540,
    image: "/images/chyawanprash-jar.jpg",
    benefit: "Fresh Amla & 42 classical herbs for year-round immunity and energy.",
    ingredients: "Fresh Forest Amla, Ashwagandha, Giloy, Pippali, Cardamom, Pure Cow Ghee",
    usage: "Take 1 teaspoon each morning with warm milk or lukewarm water.",
  },
  {
    id: "bhringrajasava-tonic",
    name: "Bhringrajasava Elixir",
    format: "Fermented Tonic · 450 ml",
    category: "hair",
    dosha: "pitta",
    price: 280,
    mrp: 310,
    rating: 4.7,
    reviews: 198,
    image: "/images/herbal-tonic.jpg",
    benefit: "Nourishes hair follicles from within & supports resilient scalp vitality.",
    ingredients: "Bhringraj, Haritaki, Pippali, Nutmeg, Clove, Dhataki Flowers",
    usage: "Mix 15 ml with an equal measure of water twice daily after meals.",
  },
  {
    id: "ashwagandha-tablets",
    name: "Ashwagandha Ghanvati",
    format: "Tablets · 60 Count",
    category: "mind",
    dosha: "vata",
    price: 340,
    mrp: 380,
    rating: 4.9,
    reviews: 425,
    image: "/images/ashwagandha-tablets.jpg",
    benefit: "Adaptogenic root extract for calm nervous balance & restful sleep.",
    ingredients: "Standardized Nagori Ashwagandha Root Extract (500 mg per tablet)",
    usage: "Take 1 tablet with warm milk or water after dinner.",
  },
  {
    id: "mahanarayan-balm",
    name: "Mahanarayan Relief Balm",
    format: "Herbal Balm · 50 g",
    category: "joint",
    dosha: "vata",
    price: 420,
    mrp: 480,
    rating: 4.8,
    reviews: 274,
    image: "/images/mahanarayan-balm.jpg",
    benefit: "Fast-absorbing botanical balm for soothing stiff joints & sore muscles.",
    ingredients: "Shatavari, Bala, Dashamoola, Camphor, Eucalyptus & Sesame Base",
    usage: "Massage gently onto affected joints or muscles twice daily.",
  },
  {
    id: "triphala-tablets",
    name: "Triphala Gut Tablets",
    format: "Tablets · 60 Count",
    category: "immunity",
    dosha: "kapha",
    price: 225,
    mrp: 250,
    rating: 4.7,
    reviews: 388,
    image: "/images/ashwagandha-tablets.jpg",
    benefit: "Gentle non-habit-forming digestive cleanse & metabolic support.",
    ingredients: "Amalaki, Bibhitaki, Haritaki in classical 1:1:1 ratio",
    usage: "Take 1–2 tablets with lukewarm water before bedtime.",
  },
  {
    id: "neelibhringadi-oil",
    name: "Neelibhringadi Hair Oil",
    format: "Scalp Tailam · 100 ml",
    category: "hair",
    dosha: "pitta",
    price: 360,
    mrp: 400,
    rating: 4.8,
    reviews: 249,
    image: "/images/kumkumadi-oil.jpg",
    benefit: "Cools the scalp, reduces seasonal shedding & restores natural shine.",
    ingredients: "Neeli Indigo Leaf, Bhringraj, Amla, Yashtimadhu, Cold-Pressed Coconut",
    usage: "Massage into scalp 45 minutes before washing, twice a week.",
  },
  {
    id: "brahmi-ghrita-calm",
    name: "Brahmi Calm Elixir",
    format: "Botanical Tonic · 200 ml",
    category: "mind",
    dosha: "vata",
    price: 460,
    mrp: 520,
    rating: 4.8,
    reviews: 164,
    image: "/images/herbal-tonic.jpg",
    benefit: "Supports mental clarity, focus & serene evening decompression.",
    ingredients: "Brahmi, Shankhpushpi, Vacha, Jatamansi, Tulsi Extract",
    usage: "Take 10 ml diluted in warm water in the morning or evening.",
  },
];

export const RITUALS: RitualKit[] = [
  {
    id: "ritual-immunity",
    name: "Seasonal Immunity Ritual",
    subtitle: "Chyawanprash Special + Triphala Gut Tablets",
    price: 540,
    mrp: 700,
    badge: "Save 23%",
    image: "/images/chyawanprash-jar.jpg",
    description: "Morning cellular nourishment paired with gentle nightly digestive balance.",
  },
  {
    id: "ritual-radiance",
    name: "Luminous Evening Ritual",
    subtitle: "Kumkumadi Tailam + Neelibhringadi Hair Oil",
    price: 1340,
    mrp: 1750,
    badge: "Save 23%",
    image: "/images/kumkumadi-oil.jpg",
    description: "Classical saffron skin infusion paired with cooling botanical scalp care.",
  },
  {
    id: "ritual-calm",
    name: "Deep Rest & Recovery Kit",
    subtitle: "Ashwagandha Ghanvati + Mahanarayan Relief Balm",
    price: 660,
    mrp: 860,
    badge: "Save 23%",
    image: "/images/mahanarayan-balm.jpg",
    description: "Release physical tension and invite calm, restorative sleep every night.",
  },
];

export const DOSHA_DATA = {
  vata: {
    title: "Grounding Vata Ritual",
    summary:
      "Vata thrives on warmth, regularity, and nourishing oils. Focus on calming the nervous system and easing evening physical stiffness.",
    products: ["ashwagandha-tablets", "mahanarayan-balm"],
  },
  pitta: {
    title: "Cooling Pitta Ritual",
    summary:
      "Pitta benefits from cooling botanicals like Saffron, Manjistha, and Bhringraj that soothe heat, clarify skin, and fortify hair roots.",
    products: ["kumkumadi-tailam", "neelibhringadi-oil"],
  },
  kapha: {
    title: "Energizing Kapha Ritual",
    summary:
      "Kapha responds best to light, warming herbs and digestive tonics that kindle Agni, lift lethargy, and strengthen seasonal resilience.",
    products: ["chyawanprash-special", "triphala-tablets"],
  },
} as const;

export const HERO_SLIDES = [
  {
    image: "/images/hero-apothecary.jpg",
    alt: "Shree Baidyanath classical Ayurvedic apothecary with amber vessels, tulsi, ashwagandha roots, and brass mortar",
    eyebrow: "Classical Ayurveda · Since 1917",
    titleTop: "Rooted in Classical Wisdom.",
    titleAccent: "Crafted for Everyday Vitality.",
    desc: "Authentic small-batch Ayurvedic formulations prepared strictly as per ancient texts, pairing traceable Indian botanicals with modern clinical purity.",
    primaryText: "Explore Formulations",
    primaryHref: "#formulations",
  },
  {
    image: "/images/hero-ritual.jpg",
    alt: "Serene morning Ayurvedic ritual with warm herbal infusion and botanical oil on linen",
    eyebrow: "Daily Dinacharya Rituals",
    titleTop: "Pure Botanical Rituals.",
    titleAccent: "For Calm, Rest & Balance.",
    desc: "Thoughtfully paired oils, elixirs, and herbal extracts crafted to turn everyday self-care into a grounding Ayurvedic practice.",
    primaryText: "Shop Daily Rituals",
    primaryHref: "#rituals",
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
