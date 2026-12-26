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

export default async function ProductCatalogPage({ searchParams }: ProductPageProps) {
  const params = await searchParams;

  return (
    <div className="bg-white">
      <div className="border-b border-stone-200 bg-ayurved-ivory/60 py-10 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
            Ayurvedic Formulations & Remedies
          </h1>
          <p className="mt-2 text-sm text-ayurved-muted">
            Filter by category, health concern, or herb. Direct WhatsApp & phone enquiry available for every product.
          </p>
        </div>
      </div>

      <ProductCatalogClient
        initialCategory={params.category ?? "all"}
        initialConcern={params.concern ?? "all"}
        initialQuery={params.q ?? ""}
      />
    </div>
  );
}