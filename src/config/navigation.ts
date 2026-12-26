export interface NavSubItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Shop All",
    href: "/product",
  },
  {
    label: "Categories",
    href: "/product",
    children: [
      {
        label: "Chyawanprash & Rasayana",
        href: "/product?category=chyawanprash",
        description: "Classical immunity & daily vitality jams",
      },
      {
        label: "Ayurvedic Juices & Ras",
        href: "/product?category=juices",
        description: "Amla, Aloe Vera, Giloy & Karela Jamun",
      },
      {
        label: "Churnas & Herbal Powders",
        href: "/product?category=churnas",
        description: "Triphala, Ashwagandha & digestive blends",
      },
      {
        label: "Tablets, Vatis & Capsules",
        href: "/product?category=tablets",
        description: "Targeted classical & modern formulations",
      },
      {
        label: "Ayurvedic Oils & Balms",
        href: "/product?category=oils",
        description: "Mahanarayan, Bhringraj & joint relief oils",
      },
      {
        label: "Syrups, Asava & Arishta",
        href: "/product?category=syrups",
        description: "Fermented classical tonics for deep healing",
      },
    ],
  },
  {
    label: "Health Concerns",
    href: "/concerns",
    children: [
      {
        label: "Immunity & Energy",
        href: "/product?concern=immunity",
        description: "Daily defense & natural stamina boosters",
      },
      {
        label: "Digestion & Gut Health",
        href: "/product?concern=digestion",
        description: "Acidity, constipation & liver care",
      },
      {
        label: "Joint & Bone Care",
        href: "/product?concern=joint-care",
        description: "Arthritis, knee pain & mobility support",
      },
      {
        label: "Diabetes & Sugar Care",
        href: "/product?concern=diabetes",
        description: "Blood sugar balance & metabolic health",
      },
      {
        label: "Hair & Skin Wellness",
        href: "/product?concern=hair-skin",
        description: "Hair fall control & natural radiance",
      },
      {
        label: "Stress & Better Sleep",
        href: "/product?concern=stress-sleep",
        description: "Calm mind, adaptogens & restful sleep",
      },
    ],
  },
  {
    label: "Consult Vaidya",
    href: "/consult",
  },
  {
    label: "Our Heritage",
    href: "/about",
  },
  {
    label: "Ayurveda Guide",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];