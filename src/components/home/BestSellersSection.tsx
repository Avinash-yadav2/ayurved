"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function BestSellersSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === selectedCategory);
  }, [selectedCategory]);

  // 8 products initially (2 clean rows of 4), reveals remaining 4 on View More
  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);
  const hasMore = filteredProducts.length > 8 && !showAll;

  return (
    <section
      id="best-sellers"
      aria-labelledby="best-sellers-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Minimal Editorial Header */}
      <div className="flex flex-col items-center text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
          Classical Formulations
        </span>
        <h2
          id="best-sellers-heading"
          className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-wide text-ayurved-ink uppercase"
        >
          Best Sellers
        </h2>
        <div className="mt-3 h-[1.5px] w-12 bg-ayurved-maroon" />
      </div>

      {/* Minimal Underline Filter Tabs */}
      <div
        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-stone-200"
        role="tablist"
        aria-label="Filter best sellers by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => {
            setSelectedCategory("all");
            setShowAll(false);
          }}
          className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 -mb-[1px] ${
            selectedCategory === "all"
              ? "border-ayurved-maroon text-ayurved-maroon"
              : "border-transparent text-ayurved-muted hover:text-ayurved-ink"
          }`}
        >
          All ({PRODUCTS.length})
        </button>

        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.slug}
            onClick={() => {
              setSelectedCategory(cat.slug);
              setShowAll(false);
            }}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 -mb-[1px] ${
              selectedCategory === cat.slug
                ? "border-ayurved-maroon text-ayurved-maroon"
                : "border-transparent text-ayurved-muted hover:text-ayurved-ink"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 4-Column Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Sharp View More Button */}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="border border-ayurved-maroon bg-ayurved-maroon px-10 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-ayurved-maroon-dark"
          >
            View More
          </button>
        </div>
      )}
    </section>
  );
}