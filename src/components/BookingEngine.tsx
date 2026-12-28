"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export default function BookingEngine({ showHeading = true }: { showHeading?: boolean }) {
  const number = SITE_CONFIG.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent("Hello Kalappura! I'd like to check houseboat availability for my travel dates and group size.");
  return (
    <div className="w-full rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
      {showHeading && (
        <div className="mb-5">
          <h3 className="font-display text-xl font-bold text-white">Plan your houseboat stay</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">Choose your boat, dates and guests in our booking enquiry. Our team will confirm availability and the total quote.</p>
        </div>
      )}
      <div className="space-y-3">
        <Link href="/booking" className="block w-full rounded-xl bg-amber-700 px-4 py-4 text-center text-sm font-bold text-white shadow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Start booking enquiry</Link>
        <a href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noopener noreferrer" className="block w-full rounded-xl border border-white/40 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Ask about availability on WhatsApp <span aria-hidden="true">↗</span></a>
        <a href="#rooms" className="block py-2 text-center text-sm font-medium text-white/90 underline underline-offset-4">Compare houseboats</a>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-white/70">Existing overnight packages from ₹15,000 per room per night + GST. Final price and booking terms are confirmed by our team.</p>
    </div>
  );
}
