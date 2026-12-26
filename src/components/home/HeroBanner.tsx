"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Leaf,
  Award,
  Truck,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/heroBanners";

const AUTOPLAY_MS = 2800;

export default function HeroBanner() {
  const total = HERO_SLIDES.length;
  // Clone first slide at the end for seamless infinite forward loop
  const extendedSlides = [...HERO_SLIDES, HERO_SLIDES[0]];

  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activeDotIndex = current % total;

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrent((prev) => (prev >= total ? 1 : prev + 1));
  }, [total]);

  const prevSlide = useCallback(() => {
    setIsTransitioning(true);
    setCurrent((prev) => (prev <= 0 ? total - 1 : prev - 1));
  }, [total]);

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setCurrent(index);
  };

  // Seamless invisible reset when reaching the cloned slide at the end
  const handleTransitionEnd = () => {
    if (current === total) {
      setIsTransitioning(false);
      setCurrent(0);
    }
  };

  // Auto-play every 2.8 seconds (pauses on hover/touch)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) nextSlide();
    else if (diff < -45) prevSlide();
    touchStartX.current = null;
    setIsPaused(false);
  };

  const scrollToNextSection = () => {
    const el = document.getElementById("best-sellers");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Featured Ayurvedic Offers and Formulations"
      className="relative w-full bg-ayurved-ivory"
    >
      {/* Single Semantic H1 for 100% On-Page SEO */}
      <h1 className="sr-only">
        Ayurved — 100% Authentic AYUSH Certified Ayurvedic Medicines, Herbal Juices, Shilajit &amp; Vaidya Consultation
      </h1>

      {/* Main Slider Viewport */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Promotional Banners"
      >
        {/* Slides Track */}
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${
            isTransitioning
              ? "transition-transform duration-700 ease-in-out"
              : "transition-none"
          }`}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {extendedSlides.map((slide, index) => {
            const isActive = index === current;
            return (
              <div
                key={`${slide.id}-${index}`}
                className="relative w-full shrink-0 aspect-[16/10] sm:aspect-[21/9] lg:aspect-[1920/680] max-h-[620px] overflow-hidden bg-stone-100"
                aria-hidden={!isActive}
              >
                {/* Full-Clarity Banner Image (No Opacity / No Overlay) */}
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="100vw"
                  quality={95}
                  className="object-cover object-right sm:object-center"
                />

                {/* Editorial Content Overlay on Left Negative Space */}
                <div className="absolute inset-0 z-10 mx-auto flex max-w-7xl items-center px-5 sm:px-8 lg:px-12">
                  <div className="max-w-xs sm:max-w-md lg:max-w-lg">
                    {slide.badge && (
                      <span className="inline-block border-l-2 border-ayurved-maroon bg-white px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-maroon">
                        {slide.badge}
                      </span>
                    )}

                    <p className="mt-3 font-serif text-xl sm:text-3xl lg:text-[40px] font-bold leading-[1.18] text-ayurved-ink">
                      {slide.headline}
                    </p>

                    <div className="mt-5 sm:mt-7 flex items-center gap-3">
                      <Link
                        href={slide.ctaHref}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex items-center gap-2.5 bg-ayurved-maroon px-5 py-2.5 sm:px-7 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-colors duration-200 hover:bg-ayurved-maroon-dark"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sharp Solid Desktop Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center border border-stone-200 bg-white text-ayurved-ink shadow-sm transition-colors duration-200 hover:border-ayurved-maroon hover:bg-ayurved-maroon hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center border border-stone-200 bg-white text-ayurved-ink shadow-sm transition-colors duration-200 hover:border-ayurved-maroon hover:bg-ayurved-maroon hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Minimal Bar Indicators (Bottom Right) */}
        <div
          className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 lg:right-12 z-20 flex items-center gap-2"
          role="tablist"
          aria-label="Choose a banner slide"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={activeDotIndex === idx}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => goToSlide(idx)}
              className={`h-[3px] transition-all duration-300 ${
                activeDotIndex === idx
                  ? "w-10 bg-ayurved-maroon"
                  : "w-4 bg-stone-400 hover:bg-ayurved-ink"
              }`}
            />
          ))}
        </div>

        {/* Slide Counter (Bottom Left on Desktop) */}
        <div className="hidden sm:flex absolute bottom-6 left-8 lg:left-12 z-20 items-center gap-1.5 text-[11px] font-semibold tracking-widest text-ayurved-ink">
          <span className="text-ayurved-maroon">0{activeDotIndex + 1}</span>
          <span>/</span>
          <span>0{total}</span>
        </div>
      </div>

      {/* Sharp Overlapping Scroll Down Button */}
      <div className="relative z-20 flex justify-center -mt-5">
        <button
          type="button"
          onClick={scrollToNextSection}
          aria-label="Scroll to Best Sellers"
          className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-ayurved-ink shadow-sm transition-colors duration-200 hover:border-ayurved-maroon hover:text-ayurved-maroon"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* Minimal Architectural E-E-A-T Trust Strip */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y sm:divide-y-0 lg:divide-x divide-stone-200 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-3.5 py-5 lg:pr-6">
            <ShieldCheck className="h-5 w-5 shrink-0 text-ayurved-maroon" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                AYUSH &amp; GMP Certified
              </p>
              <p className="mt-0.5 text-[11px] text-ayurved-muted">Lab-tested purity</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 lg:px-6">
            <Leaf className="h-5 w-5 shrink-0 text-ayurved-maroon" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                100% Classical Herbs
              </p>
              <p className="mt-0.5 text-[11px] text-ayurved-muted">Zero harmful chemicals</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 lg:px-6">
            <Award className="h-5 w-5 shrink-0 text-ayurved-maroon" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                Vaidya Formulated
              </p>
              <p className="mt-0.5 text-[11px] text-ayurved-muted">Authentic Ayurvedic texts</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-5 lg:pl-6">
            <Truck className="h-5 w-5 shrink-0 text-ayurved-maroon" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                Pan-India Delivery
              </p>
              <p className="mt-0.5 text-[11px] text-ayurved-muted">Free shipping above ₹499</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}