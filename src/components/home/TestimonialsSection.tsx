import Link from "next/link";
import { Quote, CheckCircle2, ArrowUpRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SITE_CONFIG } from "@/config/site";

export default function TestimonialsSection() {
  // Structured Data for SEO & E-E-A-T
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.baseUrl,
    review: TESTIMONIALS.map((item) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: item.name,
      },
      datePublished: item.datePublished,
      reviewBody: item.quote,
      itemReviewed: {
        "@type": "Product",
        name: item.productName,
        url: `${SITE_CONFIG.baseUrl}/product/${item.productSlug}`,
      },
    })),
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-ayurved-ivory/50 border-b border-stone-200"
    >
      {/* Secure JSON-LD Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        {/* Minimal Centered Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
            Verified Experiences
          </span>
          <h2
            id="testimonials-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-wide text-ayurved-ink uppercase"
          >
            Customer Testimonials
          </h2>
          <div className="mt-3 h-[1.5px] w-12 bg-ayurved-maroon" />
        </div>

        {/* Sharp 3-Column Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between border border-stone-200 bg-white p-6 transition-colors duration-200 hover:border-stone-400"
            >
              <div>
                <Quote
                  className="h-5 w-5 text-ayurved-gold/70"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 text-sm leading-relaxed text-ayurved-ink/90">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-stone-200 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-serif text-sm font-semibold text-ayurved-ink">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-ayurved-muted">{item.city}</p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified
                  </span>
                </div>

                {/* Internal SEO Link to Reviewed Product */}
                <Link
                  href={`/product/${item.productSlug}`}
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-ayurved-maroon hover:underline underline-offset-4"
                >
                  <span>{item.productName}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}