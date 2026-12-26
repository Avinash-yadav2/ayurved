export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LEFT_FAQS: HomeFaqItem[] = [
  {
    id: "faq-1",
    question: "Are all your Ayurvedic medicines AYUSH and GMP certified?",
    answer:
      "Yes, every Ayurvedic formulation is manufactured in AYUSH-approved and GMP-certified facilities. Each batch undergoes strict lab testing for herbal purity, potency, and heavy-metal safety before packaging.",
  },
  {
    id: "faq-2",
    question: "How can I check if Himalayan Shilajit resin is pure?",
    answer:
      "Pure Himalayan Shilajit dissolves completely in lukewarm water or milk without leaving sandy residue, turns pliable when warm, and hardens when chilled. Our Shilajit is Surya Tapi purified with Triphala and lab-tested for 80%+ fulvic acid.",
  },
  {
    id: "faq-3",
    question: "Can I take Ayurvedic medicines alongside my regular allopathic medicines?",
    answer:
      "Most classical Ayurvedic rasayanas and herbal juices can be taken safely with a 45 to 60-minute gap from allopathic medicines. However, for chronic conditions like diabetes, thyroid, or hypertension, we recommend a quick free consultation with our Vaidya first.",
  },
  {
    id: "faq-4",
    question: "Are your herbal juices and churnas safe for diabetic patients?",
    answer:
      "Yes, our Karela Jamun Juice, Amla Giloy Juice, and Triphala Churna contain zero added refined sugar, artificial colors, or synthetic flavors, making them suitable for diabetic and health-conscious individuals.",
  },
  {
    id: "faq-5",
    question: "How long does it take to see results from Ayurvedic formulations?",
    answer:
      "Ayurveda works on balancing root doshas rather than masking symptoms. Digestive churnas and joint oils often provide comfort within 7 to 14 days, while immunity, hair, and vitality formulations show noticeable results in 4 to 8 weeks of consistent use.",
  },
  {
    id: "faq-6",
    question: "Do your Ayurvedic hair and joint oils contain mineral oil or parabens?",
    answer:
      "No, all our classical oils—including Mahabhringraj Hair Oil and Mahanarayan Joint Relief Oil—are prepared via traditional Taila Pak Vidhi using 100% pure cold-pressed sesame oil and whole herbs, completely free from mineral oil and parabens.",
  },
];

export const RIGHT_FAQS: HomeFaqItem[] = [
  {
    id: "faq-7",
    question: "How do I place an order without online payment on the website?",
    answer:
      "You can order directly by clicking the WhatsApp Enquiry or Call button on any product page, or by reaching our desk at 9473521779. Our team confirms availability, shares exact pricing, and dispatches your order quickly.",
  },
  {
    id: "faq-8",
    question: "How can I book a free consultation with an Ayurvedic Vaidya?",
    answer:
      "You can book a free consultation by calling or messaging 9473521779 on WhatsApp, or via our Consult Vaidya page. Share your health concern, age, and current routine to receive personalized classical Ayurvedic guidance.",
  },
  {
    id: "faq-9",
    question: "Do you deliver Ayurvedic products across all cities in India?",
    answer:
      "Yes, we offer reliable pan-India shipping across metro cities, tier-2 towns, and rural pin codes. Orders above ₹499 qualify for free delivery, and most parcels arrive within 3 to 6 working days.",
  },
  {
    id: "faq-10",
    question: "Can Chyawanprash be consumed by children and senior citizens?",
    answer:
      "Yes, Classical Kesar Chyawanprash is safe for children above 5 years, adults, and senior citizens. Take half a teaspoon for children and 1 to 2 teaspoons for adults daily with warm milk.",
  },
  {
    id: "faq-11",
    question: "How should I store Ayurvedic juices, churnas, and resins at home?",
    answer:
      "Store churnas, tablets, and Shilajit resin in a cool, dry place away from direct sunlight with the lid tightly closed. Refrigerate Ayurvedic juices after opening and consume them within 30 days for maximum freshness.",
  },
  {
    id: "faq-12",
    question: "Do you accept bulk orders for clinics, wellness centers, or families?",
    answer:
      "Yes, we supply bulk and recurring family wellness orders directly from our fresh batches. Contact our team on WhatsApp or call 9473521779 for wholesale pricing and custom dispatch timelines.",
  },
];

export const ALL_HOME_FAQS: HomeFaqItem[] = [...LEFT_FAQS, ...RIGHT_FAQS];