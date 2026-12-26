import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { SITE_CONFIG, getCallUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description:
    "The Ayurvedic formulation or page you are looking for could not be found. Explore our classical formulations or contact our support desk.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste! I was looking for a page/product on your website and need assistance."
  )}`;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:py-24 text-center">
        {/* Sharp Editorial 404 Header */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ayurved-gold">
          Error 404
        </p>

        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-ayurved-ink">
          Page Not Found
        </h1>

        <div className="mx-auto mt-4 h-[1.5px] w-12 bg-ayurved-maroon" />

        <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-ayurved-muted">
          The page or formulation you are looking for may have been moved or is no
          longer available. Return to our homepage or browse our authentic Ayurvedic
          categories below.
        </p>

        {/* Primary Recovery CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-ayurved-maroon px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ayurved-maroon-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/product"
            className="inline-flex items-center gap-2 border border-ayurved-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ayurved-ink transition-colors hover:bg-ayurved-ink hover:text-white"
          >
            <span>Browse All Products</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Helpful Category Links (Reduces Bounce Rate & Preserves Crawl Equity) */}
        <div className="mt-14 border-t border-stone-200 pt-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ayurved-muted">
            Popular Formulations
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/product?category=${cat.slug}`}
                className="border border-stone-200 bg-ayurved-ivory/60 px-4 py-2 text-xs font-medium text-ayurved-ink transition-colors hover:border-ayurved-maroon hover:text-ayurved-maroon"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Direct Support Strip */}
        <div className="mt-10 border border-stone-200 bg-ayurved-ivory/50 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <p className="font-serif text-sm font-semibold text-ayurved-ink">
              Looking for a specific Ayurvedic medicine?
            </p>
            <p className="text-xs text-ayurved-muted mt-0.5">
              Call or WhatsApp our Varanasi desk directly at {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-700 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={getCallUrl()}
              className="inline-flex items-center gap-1.5 bg-ayurved-maroon px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-ayurved-maroon-dark transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}