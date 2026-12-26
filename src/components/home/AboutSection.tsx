import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Leaf, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heritage-heading"
      className="bg-white border-b border-stone-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sharp Editorial Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-stone-200 bg-ayurved-ivory">
              <Image
                src="/banners/banner3.png"
                alt="Senior Ayurvedic Vaidya reviewing classical herbal formulations in a traditional apothecary"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-right"
              />
              {/* Subtle Architectural Caption Strip */}
              <div className="absolute bottom-0 left-0 bg-white/95 border-t border-r border-stone-200 px-4 py-2.5 backdrop-blur-xs">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ayurved-maroon">
                  Rooted in Classical Ayurveda
                </p>
              </div>
            </div>
          </div>

          {/* Right: Minimal E-E-A-T Content */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
              Our Heritage & Philosophy
            </span>

            <h2
              id="about-heritage-heading"
              className="mt-2 font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold leading-snug text-ayurved-ink"
            >
              Authentic Ayurvedic Formulations, Crafted with Purity & Precision
            </h2>

            <div className="mt-4 h-[1.5px] w-12 bg-ayurved-maroon" />

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ayurved-muted">
              Every formulation we prepare follows time-tested principles from classical
              Ayurvedic texts like <em>Charaka Samhita</em> and <em>Sushruta Samhita</em>.
              From ethically harvested Himalayan Shilajit and fresh Pratapgarh Amla to
              slow-cooked herbal oils, we preserve the natural potency of raw herbs without
              synthetic fillers or shortcuts.
            </p>

            <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-ayurved-muted">
              Guided by experienced Ayurvedic Vaidyas and manufactured in AYUSH & GMP-certified
              facilities, each batch undergoes strict quality testing so your family receives
              safe, reliable holistic wellness every day.
            </p>

            {/* Minimal 3-Column E-E-A-T Pillars */}
            <div className="mt-7 grid grid-cols-1 gap-4 border-y border-stone-200 py-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ayurved-maroon" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                    AYUSH & GMP
                  </p>
                  <p className="mt-0.5 text-xs text-ayurved-muted">
                    Lab-tested purity
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-ayurved-maroon" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                    100% Pure Herbs
                  </p>
                  <p className="mt-0.5 text-xs text-ayurved-muted">
                    Zero harsh chemicals
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-ayurved-maroon" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ayurved-ink">
                    Vaidya Guided
                  </p>
                  <p className="mt-0.5 text-xs text-ayurved-muted">
                    Classical texts
                  </p>
                </div>
              </div>
            </div>

            {/* Sharp Editorial CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-ayurved-maroon px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ayurved-maroon-dark"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="/consult"
                className="inline-flex items-center gap-2 border border-ayurved-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ayurved-ink transition-colors hover:bg-ayurved-ink hover:text-white"
              >
                <span>Consult a Vaidya</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}