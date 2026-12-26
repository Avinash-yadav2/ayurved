"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

interface ProductCatalogClientProps {
  initialCategory?: string;
  initialConcern?: string;
  initialQuery?: string;
}

const CONCERNS = [
  { label: "All Concerns", slug: "all" },
  { label: "Immunity & Energy", slug: "immunity" },
  { label: "Digestion & Gut", slug: "digestion" },
  { label: "Joint & Bone Care", slug: "joint-care" },
  { label: "Diabetes & Sugar", slug: "diabetes" },
  { label: "Hair & Skin", slug: "hair-skin" },
  { label: "Stress & Sleep", slug: "stress-sleep" },
];

export default function ProductCatalogClient({
  initialCategory = "all",
  initialConcern = "all",
  initialQuery = "",
}: ProductCatalogClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [concern, setConcern] = useState(initialConcern);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      const matchCat = category === "all" || p.categorySlug === category;
      const matchConcern = concern === "all" || p.concernSlug === concern;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keyIngredients.some((i) => i.toLowerCase().includes(q));

      return matchCat && matchConcern && matchQuery;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, concern, query, sortBy]);

  const resetFilters = () => {
    setCategory("all");
    setConcern("all");
    setQuery("");
    setSortBy("featured");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-stone-200 bg-ayurved-ivory/70 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ayurved-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Shilajit, Chyawanprash, Amla, Joint Oil..."
              className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-ayurved-ink focus:border-ayurved-maroon focus:outline-none"
            />
          </div>

          {/* Category Select */}
          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by Category"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-ayurved-ink focus:border-ayurved-maroon focus:outline-none"
            >
              <option value="all">All Categories</option>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Concern Select */}
          <div className="md:col-span-2">
            <select
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              aria-label="Filter by Health Concern"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-ayurved-ink focus:border-ayurved-maroon focus:outline-none"
            >
              {CONCERNS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
              aria-label="Sort products"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-ayurved-ink focus:border-ayurved-maroon focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Results Count */}
        <div className="mt-3 flex items-center justify-between text-xs text-ayurved-muted">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Showing <strong className="text-ayurved-ink">{filtered.length}</strong> authentic formulations
          </span>

          {(category !== "all" || concern !== "all" || query) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-medium text-ayurved-maroon hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <p className="font-serif text-xl font-semibold text-ayurved-ink">
            No formulations matched your filter
          </p>
          <p className="mt-2 text-sm text-ayurved-muted">
            Try clearing your search or explore all our classical Ayurvedic products.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-ayurved-maroon px-6 py-2.5 text-sm font-semibold text-white hover:bg-ayurved-maroon-dark"
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
}