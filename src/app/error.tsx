"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft, Phone } from "lucide-react";
import { SITE_CONFIG, getCallUrl } from "@/config/site";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-24 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ayurved-gold">
          Something Went Wrong
        </p>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
          We Encountered an Unexpected Error
        </h1>

        <div className="mx-auto mt-4 h-[1.5px] w-12 bg-ayurved-maroon" />

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-ayurved-muted">
          We apologize for the inconvenience. Please try refreshing the page, or return
          to the homepage. If the issue persists, you can reach our team directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 bg-ayurved-maroon px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ayurved-maroon-dark"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-ayurved-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ayurved-ink transition-colors hover:bg-ayurved-ink hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6">
          <a
            href={getCallUrl()}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ayurved-maroon hover:underline"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Need help? Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}