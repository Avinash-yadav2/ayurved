export interface Testimonial {
  id: string;
  name: string;
  city: string;
  productName: string;
  productSlug: string;
  quote: string;
  datePublished: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Rajeshwar Tiwari",
    city: "Varanasi, UP",
    productName: "Pure Himalayan Shilajit Resin",
    productSlug: "pure-himalayan-shilajit-resin",
    quote:
      "Within three weeks of daily use with warm milk, my afternoon fatigue reduced noticeably. The resin dissolves cleanly without any grit — you can immediately tell it is genuine.",
    datePublished: "2026-11-18",
  },
  {
    id: "rev-2",
    name: "Meenakshi Sharma",
    city: "Lucknow, UP",
    productName: "Mahanarayan Joint Relief Oil",
    productSlug: "mahanarayan-joint-relief-oil",
    quote:
      "Ordered this for my mother's knee stiffness after speaking to their team on WhatsApp. Gentle warm massage twice a day has made her morning walks much more comfortable.",
    datePublished: "2026-11-24",
  },
  {
    id: "rev-3",
    name: "Anand Verma",
    city: "Prayagraj, UP",
    productName: "Classical Kesar Chyawanprash",
    productSlug: "classical-kesar-chyawanprash",
    quote:
      "Rich aroma of real Amla, Desi Ghee, and spices — not overly sweet like commercial jars. Our entire family takes one spoon every morning during winter.",
    datePublished: "2026-12-02",
  },
  {
    id: "rev-4",
    name: "Sunita Agarwal",
    city: "Jaipur, RJ",
    productName: "Organic Triphala Churna",
    productSlug: "triphala-digestive-churna",
    quote:
      "Very finely milled and gentle on the stomach. Unlike harsh powders, it regulates digestion naturally without causing any discomfort or dependency.",
    datePublished: "2026-12-06",
  },
  {
    id: "rev-5",
    name: "Dr. Pradeep Mishra",
    city: "Kanpur, UP",
    productName: "Karela Jamun Sugar Care Juice",
    productSlug: "karela-jamun-sugar-care-juice",
    quote:
      "Zero added sugar and authentic bitter taste of fresh herbs. Paired with a balanced diet, it has been a reliable addition to my daily morning routine.",
    datePublished: "2026-12-11",
  },
  {
    id: "rev-6",
    name: "Kavita Singh",
    city: "Patna, BR",
    productName: "Mahabhringraj Ayurvedic Hair Oil",
    productSlug: "mahabhringraj-ayurvedic-hair-oil",
    quote:
      "Pure sesame oil base with a calming herbal scent. Hair fall reduced noticeably in a month and it also helps me sleep better after a scalp massage.",
    datePublished: "2026-12-15",
  },
];