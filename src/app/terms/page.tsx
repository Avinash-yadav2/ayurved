import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ordering Ayurvedic formulations and consultations from ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-stone-200 bg-ayurved-ivory/60 py-12 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs uppercase tracking-widest text-ayurved-muted">
            Last Updated: December 2026
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8 text-sm leading-relaxed text-ayurved-ink/90">
        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            1. Ayurvedic Wellness Disclaimer
          </h2>
          <p className="mt-2 text-ayurved-muted">
            All formulations listed on {SITE_CONFIG.name} are classical Ayurvedic
            preparations intended to support general wellness and balance. Results may vary
            from person to person. Pregnant or nursing women and individuals with chronic
            medical conditions should consult a qualified Ayurvedic Vaidya or physician
            before use.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            2. Orders &amp; Pricing
          </h2>
          <p className="mt-2 text-ayurved-muted">
            Orders are currently accepted directly via WhatsApp and phone enquiry on{" "}
            <strong className="text-ayurved-ink">{SITE_CONFIG.phoneDisplay}</strong> and{" "}
            <strong className="text-ayurved-ink">{SITE_CONFIG.secondaryPhoneDisplay}</strong>.
            Prices shown are inclusive of applicable taxes and subject to change without
            prior notice.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            3. Shipping &amp; Returns
          </h2>
          <p className="mt-2 text-ayurved-muted">
            Dispatched orders typically arrive within 3 to 6 working days across India.
            In the rare event of a damaged or incorrect item, please share an unboxing
            photo on WhatsApp within 48 hours of delivery for a prompt replacement.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            4. Jurisdiction
          </h2>
          <p className="mt-2 text-ayurved-muted">
            All disputes are subject to the jurisdiction of courts in Varanasi, Uttar Pradesh.
            Registered address: {SITE_CONFIG.address.full}.
          </p>
        </section>
      </div>
    </div>
  );
}