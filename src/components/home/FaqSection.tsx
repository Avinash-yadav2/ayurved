import { Plus, Minus, Phone, MessageCircle } from "lucide-react";
import { LEFT_FAQS, RIGHT_FAQS, ALL_HOME_FAQS, HomeFaqItem } from "@/data/faqs";
import { SITE_CONFIG, getCallUrl } from "@/config/site";

function FaqAccordionItem({ item, index }: { item: HomeFaqItem; index: number }) {
  return (
    <details className="group border-b border-stone-200 bg-white open:bg-ayurved-ivory/40 transition-colors">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 px-4 sm:px-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-ayurved-maroon">
        <span className="flex items-start gap-3">
          <span className="mt-0.5 text-[11px] font-semibold tracking-wider text-ayurved-gold shrink-0">
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="font-serif text-[15px] sm:text-base font-semibold leading-snug text-ayurved-ink group-hover:text-ayurved-maroon transition-colors">
            {item.question}
          </h3>
        </span>

        <span className="mt-0.5 shrink-0 text-ayurved-maroon" aria-hidden="true">
          <Plus className="h-4 w-4 group-open:hidden" />
          <Minus className="hidden h-4 w-4 group-open:block" />
        </span>
      </summary>

      <div className="faq-answer px-4 pb-5 pl-11 sm:px-5 sm:pl-12 text-sm leading-relaxed text-ayurved-muted">
        {item.answer}
      </div>
    </details>
  );
}

export default function FaqSection() {
  // 100% SEO + AEO + GEO + VEO Structured Data
  const faqSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.baseUrl}/#faq`,
        mainEntity: ALL_HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.baseUrl}/#webpage`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".faq-answer"],
        },
      },
    ],
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Namaste! I have a question regarding your Ayurvedic formulations."
  )}`;

  return (
    <section
      id="faqs"
      aria-labelledby="faq-section-heading"
      className="bg-white border-b border-stone-200"
    >
      {/* Secure JSON-LD Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20 lg:px-8">
        {/* Minimal Centered Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
            Ayurveda Knowledge Desk
          </span>
          <h2
            id="faq-section-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl font-bold tracking-wide text-ayurved-ink uppercase"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-3 h-[1.5px] w-12 bg-ayurved-maroon" />
          <p className="mt-3 text-sm text-ayurved-muted">
            Clear, Vaidya-verified answers on formulation purity, dosage, consultation, and direct ordering.
          </p>
        </div>

        {/* 2-Column Grid: 6 Left + 6 Right */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column (6 FAQs) */}
          <div className="border-t border-x border-stone-200">
            <div className="border-b border-stone-200 bg-ayurved-ivory px-4 py-3 sm:px-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ayurved-maroon">
                Formulations, Purity &amp; Usage
              </p>
            </div>
            <div>
              {LEFT_FAQS.map((item, idx) => (
                <FaqAccordionItem key={item.id} item={item} index={idx + 1} />
              ))}
            </div>
          </div>

          {/* Right Column (6 FAQs) */}
          <div className="border-t border-x border-stone-200">
            <div className="border-b border-stone-200 bg-ayurved-ivory px-4 py-3 sm:px-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ayurved-maroon">
                Ordering, Vaidya Consultation &amp; Delivery
              </p>
            </div>
            <div>
              {RIGHT_FAQS.map((item, idx) => (
                <FaqAccordionItem key={item.id} item={item} index={idx + 7} />
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Direct Support Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border border-stone-200 bg-ayurved-ivory/60 px-6 py-5 sm:flex-row">
          <div>
            <p className="font-serif text-base font-semibold text-ayurved-ink">
              Still have a question about a herb or dosage?
            </p>
            <p className="mt-0.5 text-xs text-ayurved-muted">
              Speak directly with our Ayurvedic support desk at {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={getCallUrl()}
              className="inline-flex items-center gap-2 bg-ayurved-maroon px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-ayurved-maroon-dark"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneRaw}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}