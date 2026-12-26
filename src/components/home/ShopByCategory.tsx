"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function ShopByCategory() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayedProducts = useMemo(() => {
    if (activeCategory === "all") {
      // All par 4 curated products (1 clean row)
      return PRODUCTS.slice(0, 4);
    }
    return PRODUCTS.filter((p) => p.categorySlug === activeCategory).slice(0, 4);
  }, [activeCategory]);

  const viewAllHref =
    activeCategory === "all"
      ? "/product"
      : `/product?category=${activeCategory}`;

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="border-t border-b border-stone-200 bg-ayurved-ivory/50"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
            Explore By Formulation
          </span>
          <h2
            id="shop-by-category-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-wide text-ayurved-ink uppercase"
          >
            Shop by Category
          </h2>
          <div className="mt-3 h-[1.5px] w-12 bg-ayurved-maroon" />
        </div>

        {/* Circular / Rounded Category Selector (All + Categories) */}
        <div
          role="tablist"
          aria-label="Select Ayurvedic Category"
          className="mt-10 flex items-start justify-start gap-6 overflow-x-auto pb-4 sm:justify-center sm:gap-8 lg:gap-10"
        >
          {/* ALL Circle */}
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className="group flex shrink-0 flex-col items-center w-20 sm:w-24 focus:outline-none"
          >
            <div
              className={`relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 transition-all duration-300 ${
                activeCategory === "all"
                  ? "border-ayurved-maroon ring-2 ring-ayurved-maroon/25 ring-offset-2"
                  : "border-stone-200 group-hover:border-ayurved-gold"
              }`}
            >
              <Image
                src="/banners/banner-1.png"
                alt="All Ayurvedic Products"
                fill
                sizes="96px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <span
              className={`mt-3 text-center text-xs font-semibold tracking-wide transition-colors ${
                activeCategory === "all"
                  ? "text-ayurved-maroon"
                  : "text-ayurved-ink group-hover:text-ayurved-maroon"
              }`}
            >
              All
            </span>
          </button>

          {/* Individual Category Circles */}
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.slug)}
                className="group flex shrink-0 flex-col items-center w-20 sm:w-24 focus:outline-none"
              >
                <div
                  className={`relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? "border-ayurved-maroon ring-2 ring-ayurved-maroon/25 ring-offset-2"
                      : "border-stone-200 group-hover:border-ayurved-gold"
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={`${cat.name} Ayurvedic Formulations`}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span
                  className={`mt-3 text-center text-xs font-semibold leading-tight tracking-wide transition-colors ${
                    isActive
                      ? "text-ayurved-maroon"
                      : "text-ayurved-ink group-hover:text-ayurved-maroon"
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Category Product Grid (4 Columns) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Centered View All Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 border border-ayurved-ink bg-transparent px-10 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ayurved-ink transition-colors hover:bg-ayurved-ink hover:text-white"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}