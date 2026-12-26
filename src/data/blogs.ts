export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  image: string;
  relatedProductSlug: string;
  relatedProductName: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-identify-pure-himalayan-shilajit-resin",
    title: "How to Identify Pure Himalayan Shilajit Resin: 4 Simple Home Tests",
    excerpt:
      "Learn how to distinguish authentic Surya Tapi purified Himalayan Shilajit from synthetic powders using simple water, temperature, and flame checks.",
    category: "Rasayana & Vitality",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    author: "Ayurveda Editorial Desk",
    image: "/banners/banner-1.png",
    relatedProductSlug: "pure-himalayan-shilajit-resin",
    relatedProductName: "Pure Himalayan Shilajit Resin",
    sections: [
      {
        heading: "Why Purity Matters in Shilajit",
        paragraphs: [
          "Authentic Himalayan Shilajit forms over centuries from decomposed alpine medicinal plants compressed between high-altitude rock layers. Raw Shilajit must be purified traditionally (Shodhana) using Triphala decoction to remove impurities while preserving fulvic acid and 84+ trace minerals.",
          "Low-grade market substitutes often mix charcoal, bitumen, or humic fillers that offer no health benefit and may irritate digestion.",
        ],
      },
      {
        heading: "Simple Ways to Check Purity at Home",
        paragraphs: [
          "1. Solubility Test: Drop a pea-sized portion into lukewarm water or milk. Pure Shilajit dissolves completely within a couple of minutes, turning the liquid golden-brown with zero sandy sediment.",
          "2. Pliability Test: Pure resin turns soft and sticky in warm hands, and becomes firm and brittle when placed in a refrigerator.",
        ],
      },
      {
        heading: "Best Way to Consume Daily",
        paragraphs: [
          "For optimal absorption, dissolve 250–500mg in lukewarm A2 milk or warm water once daily in the morning. Always choose AYUSH & GMP-certified, lab-tested batches.",
        ],
      },
    ],
  },
  {
    slug: "ayurvedic-daily-routine-for-strong-immunity",
    title: "Dinacharya: 5 Classical Ayurvedic Habits to Build Year-Round Immunity",
    excerpt:
      "Discover how simple morning rituals—warm water, fresh Amla, and classical Kesar Chyawanprash—strengthen Ojas and protect against seasonal fatigue.",
    category: "Immunity & Lifestyle",
    publishedAt: "2026-12-15",
    readTime: "5 min read",
    author: "Ayurveda Editorial Desk",
    image: "/banners/banner-2.png",
    relatedProductSlug: "classical-kesar-chyawanprash",
    relatedProductName: "Classical Kesar Chyawanprash",
    sections: [
      {
        heading: "Understanding Ojas in Ayurveda",
        paragraphs: [
          "In classical Ayurveda, immunity is governed by Ojas—the refined essence of healthy digestion (Agni) and balanced Doshas. When digestion is sluggish, toxins (Ama) accumulate and weaken natural defense.",
        ],
      },
      {
        heading: "Five Practical Morning Habits",
        paragraphs: [
          "Start your day with a glass of lukewarm water to awaken digestive fire, followed by 30ml of cold-pressed Amla & Giloy juice on an empty stomach.",
          "Take 1 teaspoon of Classical Kesar Chyawanprash with warm milk to nourish respiratory strength and sustain energy throughout the day.",
        ],
      },
    ],
  },
  {
    slug: "natural-ayurvedic-relief-for-joint-stiffness-and-vata",
    title: "Managing Knee & Joint Stiffness Naturally with Vata-Balancing Ayurveda",
    excerpt:
      "Why joint pain worsens during winter and how warm Abhyanga massage with Mahanarayan Oil supports mobility and comfort.",
    category: "Joint & Bone Care",
    publishedAt: "2026-12-20",
    readTime: "4 min read",
    author: "Ayurveda Editorial Desk",
    image: "/banners/banner3.png",
    relatedProductSlug: "mahanarayan-joint-relief-oil",
    relatedProductName: "Mahanarayan Joint Relief Oil",
    sections: [
      {
        heading: "The Connection Between Vata Dosha and Joint Pain",
        paragraphs: [
          "Ayurveda attributes dryness, cracking, and stiffness in knees and lower back to aggravated Vata Dosha. Cold weather, irregular meals, and sedentary hours further dry out joint lubrication.",
        ],
      },
      {
        heading: "How Warm Oil Massage (Abhyanga) Helps",
        paragraphs: [
          "Gently massaging warm Mahanarayan Joint Relief Oil over affected knees, shoulders, and lower back for 10 minutes twice daily improves local circulation and calms aggravated Vata.",
          "Pair external massage with warm, freshly cooked meals and consult a Vaidya if stiffness persists.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}