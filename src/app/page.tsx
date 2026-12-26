import HeroBanner from "@/components/home/HeroBanner";
import BestSellersSection from "@/components/home/BestSellersSection";
import ShopByCategory from "@/components/home/ShopByCategory";
import AboutSection from "@/components/home/AboutSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BestSellersSection />
      <ShopByCategory />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}