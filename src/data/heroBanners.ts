export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  headline: string;
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/banners/banner-1.png",
    alt: "Authentic Ayurvedic Medicines, Herbal Oils, Shilajit, Amla and Ashwagandha Formulations",
    headline: "Authentic Ayurvedic Medicines & Herbal Formulations — Up to 40% Off",
    ctaLabel: "Shop Bestsellers",
    ctaHref: "/product",
    badge: "Up to 40% Off",
  },
  {
    id: "slide-2",
    image: "/banners/banner-2.png",
    alt: "Classical Chyawanprash, Pure Honey, Amla, Giloy and Saffron Immunity Boosters",
    headline: "Daily Immunity & Vitality with Classical Ayurvedic Rasayana",
    ctaLabel: "Explore Immunity",
    ctaHref: "/product?concern=immunity",
    badge: "Immunity Care",
  },
  {
    id: "slide-3",
    image: "/banners/banner-3.png",
    alt: "Consult Certified Ayurvedic Vaidya Online for Personalized Holistic Treatment",
    headline: "Personalized Healing — Consult Certified Ayurvedic Vaidyas Online",
    ctaLabel: "Consult Vaidya",
    ctaHref: "/consult",
    badge: "Free Consultation",
  },
];