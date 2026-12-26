import { Suspense } from "react";
import type { Metadata } from "next";
import ProductCatalogClient from "@/components/product/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Shop Authentic Ayurvedic Medicines & Herbal Products",
  description:
    "Browse 100% AYUSH-certified Ayurvedic medicines, Shilajit, Chyawanprash, Herbal Juices, Oils, and Churnas. Order directly via WhatsApp or Call.",
};

interface ProductPageProps {
  searchParams: Promise<{
    category?: string;
    concern?: string;
    q?: string;
  }>;
}

async function ProductCatalogWrapper({ searchParams }: ProductPageProps) {
  const params = await searchParams;

  return (
    <ProductCatalogClient
      initialCategory={params.category ?? "all"}
      initialConcern={params.concern ?? "all"}
      initialQuery={params.q ?? ""}
    />
  );
}

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-20 w-full animate-pulse border border-stone-200 bg-ayurved-ivory/60" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-96 animate-pulse border border-stone-200 bg-stone-100"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductCatalogPage({ searchParams }: ProductPageProps) {
  return (
    <div className="bg-white">
      <div className="border-b border-stone-200 bg-ayurved-ivory/60 py-10 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
            Ayurvedic Formulations &amp; Remedies
          </h1>
          <p className="mt-2 text-sm text-ayurved-muted">
            Filter by category, health concern, or herb. Direct WhatsApp &amp; phone enquiry available for every product.
          </p>
        </div>
      </div>

      <Suspense fallback={<CatalogFallback />}>
        <ProductCatalogWrapper searchParams={searchParams} />
      </Suspense>
    </div>
  );
}