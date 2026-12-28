"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export default function StickyMobileBar() {
  const number = SITE_CONFIG.whatsapp.replace(/\D/g, "");
  return (
    <nav aria-label="Quick contact and booking" className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-3 pt-2 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] backdrop-blur md:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
      <div className="mx-auto grid max-w-md grid-cols-[0.7fr_1fr_1.2fr] gap-2">
        <a href={`tel:${SITE_CONFIG.phone}`} className="flex min-h-12 items-center justify-center rounded-xl border border-gray-200 px-2 py-2 text-sm font-semibold text-gray-800">Call</a>
        <a href={`https://wa.me/${number}?text=${encodeURIComponent("Hello Kalappura! I would like to enquire about a houseboat.")}`} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-2 py-2 text-sm font-semibold text-white">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
        <Link href="/booking" className="flex min-h-12 items-center justify-center rounded-xl bg-amber-700 px-2 py-2 text-center text-sm font-semibold text-white">Book / Enquire</Link>
      </div>
    </nav>
  );
}
