import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, getCallUrl } from "@/config/site";
import { PRODUCT_CATEGORIES } from "@/data/products";

export default function Footer() {
  const currentYear = 2026;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.baseUrl,
    logo: `${SITE_CONFIG.baseUrl}/logo.png`,
    telephone: [
      `+91-${SITE_CONFIG.phoneRaw}`,
      `+91-${SITE_CONFIG.secondaryPhoneRaw}`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: "IN",
    },
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste! I would like to enquire about your Ayurvedic formulations."
  )}`;

  return (
    <footer className="border-t border-stone-200 bg-ayurved-ivory text-ayurved-ink">
      {/* Local SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand, Logo & Trust */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Ayurved Home">
              <Image
                src="/logo.png"
                alt="Ayurved Official Logo"
                width={200}
                height={68}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ayurved-muted">
              Authentic AYUSH &amp; GMP-certified Ayurvedic formulations crafted from
              classical texts for daily immunity, digestion, joint relief, and holistic
              family wellness.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-ayurved-ink">
              <ShieldCheck
                className="h-4 w-4 text-ayurved-maroon shrink-0"
                aria-hidden="true"
              />
              <span>100% Pure &amp; Lab-Tested Classical Herbs</span>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-ayurved-ink">
              Formulations
            </h2>
            <div className="mt-2 h-[1.5px] w-8 bg-ayurved-maroon" />
            <ul className="mt-5 space-y-2.5 text-sm text-ayurved-muted">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/product?category=${cat.slug}`}
                    className="transition-colors hover:text-ayurved-maroon"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links & Legal */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-ayurved-ink">
              Explore
            </h2>
            <div className="mt-2 h-[1.5px] w-8 bg-ayurved-maroon" />
            <ul className="mt-5 space-y-2.5 text-sm text-ayurved-muted">
              <li>
                <Link
                  href="/product"
                  className="hover:text-ayurved-maroon transition-colors"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-ayurved-maroon transition-colors"
                >
                  Ayurveda Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/#faqs"
                  className="hover:text-ayurved-maroon transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-ayurved-maroon transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-ayurved-maroon transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Varanasi Location */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-ayurved-ink">
              Contact &amp; Clinic
            </h2>
            <div className="mt-2 h-[1.5px] w-8 bg-ayurved-maroon" />

            <address className="mt-5 space-y-4 not-italic text-sm text-ayurved-muted">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-ayurved-maroon"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  {SITE_CONFIG.address.street},<br />
                  {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-ayurved-maroon"
                  aria-hidden="true"
                />
                <div className="flex flex-col space-y-1">
                  <a
                    href={getCallUrl(SITE_CONFIG.phoneRaw)}
                    className="font-medium text-ayurved-ink hover:text-ayurved-maroon transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={getCallUrl(SITE_CONFIG.secondaryPhoneRaw)}
                    className="font-medium text-ayurved-ink hover:text-ayurved-maroon transition-colors"
                  >
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-emerald-800"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-ayurved-maroon text-ayurved-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-stone-200/90">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-stone-400/60">|</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}