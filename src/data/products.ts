export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  categorySlug: string;
  concernSlug: string;
  price: number;
  mrp: number;
  packSize: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  image: string;
  shortDescription: string;
  description: string;
  keyIngredients: string[];
  benefits: string[];
  dosage: string;
  isBestSeller?: boolean;
  faqs: ProductFAQ[];
}

export interface CategoryItem {
  name: string;
  slug: string;
  tagline: string;
  count: number;
  image: string;
}

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    name: "Chyawanprash",
    slug: "chyawanprash",
    tagline: "Daily Immunity",
    count: 2,
    image: "/banners/banner-2.png",
  },
  {
    name: "Ayurvedic Juices",
    slug: "juices",
    tagline: "Pure Herbal Ras",
    count: 3,
    image: "/banners/banner-1.png",
  },
  {
    name: "Churnas & Powders",
    slug: "churnas",
    tagline: "Digestive & Detox",
    count: 2,
    image: "/banners/banner-2.png",
  },
  {
    name: "Tablets & Capsules",
    slug: "tablets",
    tagline: "Targeted Relief",
    count: 2,
    image: "/banners/banner-1.png",
  },
  {
    name: "Ayurvedic Oils",
    slug: "oils",
    tagline: "Hair & Joint Care",
    count: 2,
    image: "/banners/banner-2.png",
  },
  {
    name: "Syrups & Tonics",
    slug: "syrups",
    tagline: "Classical Asava",
    count: 1,
    image: "/banners/banner-1.png",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "pure-himalayan-shilajit-resin",
    name: "Pure Himalayan Shilajit Resin",
    subtitle: "80%+ Fulvic Acid • Gold-Grade Mineral Resin",
    category: "Chyawanprash & Rasayana",
    categorySlug: "chyawanprash",
    concernSlug: "immunity",
    price: 899,
    mrp: 1199,
    packSize: "20g Glass Jar",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 214,
    image: "/banners/banner-1.png",
    shortDescription:
      "Lab-tested Himalayan Shilajit resin for natural stamina, strength, and cellular vitality.",
    description:
      "Sourced from high-altitude Himalayan rocks above 16,000 ft, our Pure Himalayan Shilajit Resin is traditionally purified using Triphala decoction (Surya Tapi process) to retain 84+ trace minerals and fulvic acid.",
    keyIngredients: [
      "100% Pure Himalayan Shilajit Resin",
      "Natural Fulvic Acid",
      "84+ Trace Minerals",
    ],
    benefits: [
      "Boosts natural energy, stamina, and daily vitality",
      "Supports healthy testosterone and muscle recovery",
      "Enhances nutrient absorption and reduces fatigue",
    ],
    dosage:
      "Dissolve a pea-sized portion (250–500mg) in lukewarm milk or water once daily.",
    isBestSeller: true,
    faqs: [
      {
        question: "Is this Himalayan Shilajit lab-tested for heavy metals?",
        answer:
          "Yes, every batch is AYUSH & GMP certified and third-party lab tested for purity and heavy metal safety.",
      },
      {
        question: "How long does one 20g jar last?",
        answer:
          "With daily recommended usage of 250–300mg, one 20g jar lasts approximately 60 days.",
      },
    ],
  },
  {
    id: "prod-2",
    slug: "classical-kesar-chyawanprash",
    name: "Classical Kesar Chyawanprash",
    subtitle: "45+ Ayurvedic Herbs & Kashmiri Saffron",
    category: "Chyawanprash & Rasayana",
    categorySlug: "chyawanprash",
    concernSlug: "immunity",
    price: 445,
    mrp: 525,
    packSize: "1 kg Jar",
    badge: "Save 15%",
    rating: 4.8,
    reviewCount: 342,
    image: "/banners/banner-2.png",
    shortDescription:
      "Traditional Charaka Samhita formulation enriched with fresh Amla, Desi Ghee, and Kesar.",
    description:
      "Slow-cooked in brass vessels using fresh green Amla pulp, A2 Desi Cow Ghee, forest honey, and 45+ rejuvenating herbs to build year-round respiratory and immune strength for the entire family.",
    keyIngredients: [
      "Fresh Amla Pulp",
      "Kashmiri Kesar",
      "Ashwagandha",
      "Giloy",
      "Pippali",
      "A2 Cow Ghee",
    ],
    benefits: [
      "Strengthens innate immunity against seasonal changes",
      "Supports respiratory health and stamina",
      "Safe for children above 5 years and senior citizens",
    ],
    dosage: "1 to 2 teaspoons daily with warm milk, preferably in the morning.",
    isBestSeller: true,
    faqs: [
      {
        question: "Can Chyawanprash be taken in summer?",
        answer:
          "Yes, 1 teaspoon daily with lukewarm water or milk is suitable year-round.",
      },
    ],
  },
  {
    id: "prod-3",
    slug: "cold-pressed-amla-giloy-juice",
    name: "Cold-Pressed Amla & Giloy Juice",
    subtitle: "Natural Vitamin C • No Added Sugar",
    category: "Ayurvedic Juices",
    categorySlug: "juices",
    concernSlug: "immunity",
    price: 299,
    mrp: 375,
    packSize: "1 Litre Bottle",
    badge: "Save 20%",
    rating: 4.7,
    reviewCount: 189,
    image: "/banners/banner-1.png",
    shortDescription:
      "Raw cold-pressed Pratapgarh Amla blended with Neem-grown Giloy stem extract.",
    description:
      "Crafted without artificial colors or refined sugar, this potent herbal ras combines the antioxidant power of wild Indian Gooseberry (Amla) with Amrita (Giloy) for immunity, liver detox, and radiant skin.",
    keyIngredients: [
      "Fresh Pratapgarh Amla",
      "Neem-Grown Giloy Stem",
      "Tulsi Extract",
    ],
    benefits: [
      "Rich natural source of Vitamin C and antioxidants",
      "Supports healthy metabolism and blood purification",
      "Promotes hair strength and clear skin",
    ],
    dosage:
      "Mix 30ml juice with 30ml lukewarm water and consume empty stomach every morning.",
    isBestSeller: true,
    faqs: [
      {
        question: "Is this juice suitable for diabetics?",
        answer:
          "Yes, it contains zero added sugar and is safe for diabetic individuals.",
      },
    ],
  },
  {
    id: "prod-4",
    slug: "karela-jamun-sugar-care-juice",
    name: "Karela Jamun Sugar Care Juice",
    subtitle: "Blood Sugar Balance & Pancreatic Support",
    category: "Ayurvedic Juices",
    categorySlug: "juices",
    concernSlug: "diabetes",
    price: 329,
    mrp: 399,
    packSize: "1 Litre Bottle",
    badge: "Save 18%",
    rating: 4.8,
    reviewCount: 156,
    image: "/banners/banner-1.png",
    shortDescription:
      "Pure bitter gourd and Jamun seed juice for healthy glycemic balance and digestion.",
    description:
      "Cold-pressed from fresh organic Karela and Jamun seeds, this classical herbal juice naturally supports healthy blood glucose levels, improves insulin sensitivity, and aids liver detoxification.",
    keyIngredients: [
      "Fresh Karela (Bitter Gourd)",
      "Jamun Seed Extract",
      "Gudmar",
      "Methi",
    ],
    benefits: [
      "Helps maintain healthy blood sugar levels naturally",
      "Supports pancreatic function and lipid metabolism",
      "Aids gentle liver cleansing and gut balance",
    ],
    dosage: "30ml diluted in a glass of water twice daily before meals.",
    isBestSeller: true,
    faqs: [
      {
        question: "Can I take this alongside my regular medication?",
        answer:
          "Consult our Ayurvedic Vaidya on 9473521779 before combining with prescription medicines.",
      },
    ],
  },
  {
    id: "prod-5",
    slug: "mahabhringraj-ayurvedic-hair-oil",
    name: "Mahabhringraj Ayurvedic Hair Oil",
    subtitle: "Reduces Hair Fall • Deep Scalp Nourishment",
    category: "Ayurvedic Oils",
    categorySlug: "oils",
    concernSlug: "hair-skin",
    price: 249,
    mrp: 299,
    packSize: "200 ml Bottle",
    badge: "Popular",
    rating: 4.8,
    reviewCount: 278,
    image: "/banners/banner-2.png",
    shortDescription:
      "Traditional Taila Pak Vidhi hair oil with Bhringraj, Brahmi, Amla, and pure Sesame Oil.",
    description:
      "Prepared using the authentic Ayurvedic Taila Pak process over 72 hours, Mahabhringraj Oil penetrates deep into hair follicles to control hair fall, delay premature greying, and soothe stress.",
    keyIngredients: [
      "Bhringraj",
      "Brahmi",
      "Amla",
      "Manjistha",
      "Pure Cold-Pressed Sesame Oil",
    ],
    benefits: [
      "Visibly reduces hair fall and strengthens roots",
      "Calms scalp irritation and promotes sound sleep",
      "100% mineral-oil and paraben free",
    ],
    dosage:
      "Massage gently onto scalp for 10 minutes before bedtime; wash next morning.",
    isBestSeller: true,
    faqs: [
      {
        question: "Does it contain mineral oil or artificial fragrance?",
        answer: "No, it is 100% pure sesame-oil based with natural herbal aroma.",
      },
    ],
  },
  {
    id: "prod-6",
    slug: "ashwagandha-ksm-gold-capsules",
    name: "Ashwagandha Root Extract Capsules",
    subtitle: "Stress Relief, Deep Sleep & Strength",
    category: "Tablets & Capsules",
    categorySlug: "tablets",
    concernSlug: "stress-sleep",
    price: 399,
    mrp: 499,
    packSize: "60 Veg Capsules",
    badge: "Save 20%",
    rating: 4.9,
    reviewCount: 198,
    image: "/banners/banner-1.png",
    shortDescription:
      "High-potency 500mg Nagori Ashwagandha root extract for stress balance and stamina.",
    description:
      "Standardized to 5% withanolides from pure Nagori Ashwagandha roots (no leaves), these vegetarian capsules help lower cortisol, support restful sleep, and boost physical endurance.",
    keyIngredients: ["500mg Pure Nagori Ashwagandha Root Extract"],
    benefits: [
      "Reduces daily stress, anxiety, and mental fatigue",
      "Promotes deep, restorative sleep naturally",
      "Enhances physical strength and recovery",
    ],
    dosage: "1 capsule twice daily after meals with warm milk or water.",
    isBestSeller: true,
    faqs: [
      {
        question: "Are these capsules 100% vegetarian?",
        answer: "Yes, they use plant-based HPMC vegetarian capsule shells.",
      },
    ],
  },
  {
    id: "prod-7",
    slug: "triphala-digestive-churna",
    name: "Organic Triphala Churna",
    subtitle: "Gentle Gut Detox & Regular Digestion",
    category: "Churnas & Powders",
    categorySlug: "churnas",
    concernSlug: "digestion",
    price: 165,
    mrp: 195,
    packSize: "200g Jar",
    badge: "Essential",
    rating: 4.7,
    reviewCount: 231,
    image: "/banners/banner-2.png",
    shortDescription:
      "Balanced blend of Amalaki, Bibhitaki, and Haritaki for daily bowel regularity.",
    description:
      "Finely milled from shade-dried Haritaki, Bibhitaki, and Amalaki in classical Ayurvedic proportions, Triphala Churna gently cleanses the digestive tract without causing dependency.",
    keyIngredients: ["Amalaki (Amla)", "Haritaki (Harad)", "Bibhitaki (Baheda)"],
    benefits: [
      "Relieves chronic constipation, gas, and bloating",
      "Improves gut microbiome and nutrient absorption",
      "Non-habit forming gentle daily detox",
    ],
    dosage: "1 teaspoon (3–5g) with lukewarm water at bedtime.",
    isBestSeller: true,
    faqs: [
      {
        question: "Is Triphala habit-forming?",
        answer:
          "No, unlike harsh laxatives, Triphala tones the digestive tract gently and is non-habit forming.",
      },
    ],
  },
  {
    id: "prod-8",
    slug: "mahanarayan-joint-relief-oil",
    name: "Mahanarayan Joint Relief Oil",
    subtitle: "Fast-Absorbing Relief for Knee & Back Pain",
    category: "Ayurvedic Oils",
    categorySlug: "oils",
    concernSlug: "joint-care",
    price: 279,
    mrp: 340,
    packSize: "200 ml Bottle",
    badge: "Save 18%",
    rating: 4.8,
    reviewCount: 164,
    image: "/banners/banner-1.png",
    shortDescription:
      "Classical 30+ herb Vata-balancing massage oil for stiff joints, arthritis, and muscle soreness.",
    description:
      "Formulated with Ashwagandha, Shatavari, Rasna, Dashmool, and Camphor in pure Sesame oil, Mahanarayan Oil improves local circulation and eases joint stiffness and muscular fatigue.",
    keyIngredients: [
      "Dashmool",
      "Ashwagandha",
      "Shatavari",
      "Bala",
      "Rasna",
      "Pure Sesame Oil",
    ],
    benefits: [
      "Eases knee pain, lower back stiffness, and joint inflammation",
      "Lubricates joints and improves daily mobility",
      "Ideal for seniors and active lifestyles",
    ],
    dosage:
      "Warm slightly and massage gently over affected joints twice daily.",
    isBestSeller: true,
    faqs: [
      {
        question: "Can it be used for frozen shoulder and neck stiffness?",
        answer:
          "Yes, warm massage with Mahanarayan Oil is highly effective for Vata-related muscle and joint stiffness.",
      },
    ],
  },
  {
    id: "prod-9",
    slug: "aloe-vera-amla-glow-juice",
    name: "Pure Aloe Vera Fiber Juice",
    subtitle: "Gut Soothing, Hydration & Skin Radiance",
    category: "Ayurvedic Juices",
    categorySlug: "juices",
    concernSlug: "hair-skin",
    price: 269,
    mrp: 325,
    packSize: "1 Litre Bottle",
    badge: "Save 17%",
    rating: 4.6,
    reviewCount: 112,
    image: "/banners/banner-2.png",
    shortDescription:
      "Pulpy Thar Desert Aloe Vera inner leaf juice for acidity relief and natural skin glow.",
    description:
      "Extracted within 4 hours of harvest from mature organic Aloe Barbadensis leaves, this fiber-rich juice cools Pitta, soothes hyperacidity, and hydrates skin from within.",
    keyIngredients: ["99% Pure Organic Aloe Vera Pulp & Juice"],
    benefits: [
      "Soothes acidity, heartburn, and sluggish digestion",
      "Deeply hydrates skin and supports collagen health",
      "Aids healthy weight management",
    ],
    dosage: "30ml mixed with equal water twice daily before meals.",
    isBestSeller: true,
    faqs: [
      {
        question: "Does it contain aloin?",
        answer:
          "No, we strictly use inner leaf gel so it is gentle on the stomach.",
      },
    ],
  },
  // --- 3 Additional Products Revealed on "View More" ---
  {
    id: "prod-10",
    slug: "hingwashtak-gas-acidity-churna",
    name: "Hingwashtak Digestive Churna",
    subtitle: "Instant Relief from Bloating & Indigestion",
    category: "Churnas & Powders",
    categorySlug: "churnas",
    concernSlug: "digestion",
    price: 149,
    mrp: 175,
    packSize: "100g Jar",
    badge: "New",
    rating: 4.8,
    reviewCount: 94,
    image: "/banners/banner-1.png",
    shortDescription:
      "Classical roasted Asafoetida (Hing) & Trikatu spice blend to kindle digestive fire (Agni).",
    description:
      "Made with pure ghee-roasted Hing, Jeera, Ajwain, Sunthi, and Saindhav Lavana, Hingwashtak Churna provides quick comfort from heaviness after meals, gas, and abdominal bloating.",
    keyIngredients: [
      "Roasted Hing",
      "Trikatu (Ginger, Black Pepper, Pippali)",
      "Jeera",
      "Ajwain",
      "Rock Salt",
    ],
    benefits: [
      "Relieves gas, bloating, and post-meal heaviness",
      "Stimulates healthy appetite and digestion",
      "100% natural kitchen-safe Ayurvedic spices",
    ],
    dosage:
      "Half teaspoon with warm water or mixed in the first bite of meal.",
    isBestSeller: false,
    faqs: [
      {
        question: "Can it be taken daily after heavy meals?",
        answer:
          "Yes, half a teaspoon with lukewarm water after meals aids smooth digestion.",
      },
    ],
  },
  {
    id: "prod-11",
    slug: "brahmi-shankhpushpi-memory-tablets",
    name: "Brahmi & Shankhpushpi Tablets",
    subtitle: "Sharp Focus, Calm Mind & Memory Support",
    category: "Tablets & Capsules",
    categorySlug: "tablets",
    concernSlug: "stress-sleep",
    price: 319,
    mrp: 380,
    packSize: "60 Tablets",
    badge: "Save 16%",
    rating: 4.7,
    reviewCount: 83,
    image: "/banners/banner-2.png",
    shortDescription:
      "Classical Medhya Rasayana herbs to enhance concentration, memory, and mental clarity.",
    description:
      "Combining pure Brahmi and Shankhpushpi extracts, these tablets nourish the nervous system, reduce exam or work burnout, and support sharper recall for students and professionals.",
    keyIngredients: ["Brahmi Extract", "Shankhpushpi", "Jatamansi", "Vacha"],
    benefits: [
      "Improves focus, memory retention, and mental alertness",
      "Calms overthinking and mental restlessness",
      "Non-drowsy daytime cognitive support",
    ],
    dosage: "1 tablet twice daily after meals with lukewarm milk or water.",
    isBestSeller: false,
    faqs: [
      {
        question: "Is it safe for students?",
        answer:
          "Yes, it is a classical Medhya Rasayana ideal for students and working professionals.",
      },
    ],
  },
  {
    id: "prod-12",
    slug: "dashmoolarishta-restorative-tonic",
    name: "Classical Dashmoolarishta Tonic",
    subtitle: "Post-Recovery Strength & Women's Wellness",
    category: "Syrups & Tonics",
    categorySlug: "syrups",
    concernSlug: "joint-care",
    price: 235,
    mrp: 280,
    packSize: "450 ml Bottle",
    badge: "Classical",
    rating: 4.8,
    reviewCount: 127,
    image: "/banners/banner-1.png",
    shortDescription:
      "Naturally fermented 10-root Ayurvedic Arishta for deep recovery, energy, and Vata balance.",
    description:
      "Prepared via traditional Sandhana (natural fermentation) using ten potent Ayurvedic roots (Dashmool) and 50+ supporting herbs, Dashmoolarishta restores vitality, eases body ache, and supports postpartum recovery.",
    keyIngredients: [
      "Dashmool (10 Classical Roots)",
      "Ashwagandha",
      "Draksha",
      "Giloy",
      "Jaggery",
    ],
    benefits: [
      "Restores physical strength after weakness or fatigue",
      "Supports women's hormonal and postpartum recovery",
      "Balances aggravated Vata and relieves body ache",
    ],
    dosage:
      "15–20ml mixed with equal quantity of water twice daily after meals.",
    isBestSeller: false,
    faqs: [
      {
        question: "Why should Arishta be mixed with water?",
        answer:
          "Diluting with equal water ensures gentle absorption and balanced taste.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getSuggestedProducts(
  currentProduct: Product,
  limit = 4
): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) =>
      p.slug !== currentProduct.slug &&
      (p.categorySlug === currentProduct.categorySlug ||
        p.concernSlug === currentProduct.concernSlug)
  );
  const others = PRODUCTS.filter(
    (p) =>
      p.slug !== currentProduct.slug &&
      !sameCategory.some((sc) => sc.slug === p.slug)
  );
  return [...sameCategory, ...others].slice(0, limit);
}