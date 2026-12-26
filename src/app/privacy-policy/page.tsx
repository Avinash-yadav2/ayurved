import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} — how we protect your contact details, enquiries, and consultation information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-stone-200 bg-ayurved-ivory/60 py-12 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs uppercase tracking-widest text-ayurved-muted">
            Last Updated: December 2026
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8 text-sm leading-relaxed text-ayurved-ink/90">
        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            1. Information We Collect
          </h2>
          <p className="mt-2 text-ayurved-muted">
            When you contact us via WhatsApp, phone call, or consultation enquiry, we may
            collect your name, phone number, delivery address, and basic wellness concerns
            shared voluntarily by you to fulfill your order or provide Ayurvedic guidance.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            2. How We Use Your Information
          </h2>
          <p className="mt-2 text-ayurved-muted">
            Your information is used solely to confirm product availability, coordinate
            delivery, and offer personalized Vaidya consultation. We do not sell, rent, or
            trade your personal data to third-party marketers.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            3. Data Security &amp; Confidentiality
          </h2>
          <p className="mt-2 text-ayurved-muted">
            All health-related enquiries and order records are kept strictly confidential
            and accessible only to authorized team members handling your request.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-bold text-ayurved-ink">
            4. Contact Us
          </h2>
          <p className="mt-2 text-ayurved-muted">
            For any privacy-related questions or data removal requests, contact us at{" "}
            <strong className="text-ayurved-ink">{SITE_CONFIG.phoneDisplay}</strong> or{" "}
            <strong className="text-ayurved-ink">{SITE_CONFIG.secondaryPhoneDisplay}</strong>,
            or visit us at {SITE_CONFIG.address.full}.
          </p>
        </section>
      </div>
    </div>
  );
}