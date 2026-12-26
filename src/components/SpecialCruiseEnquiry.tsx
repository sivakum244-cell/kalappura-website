"use client";

import { SITE_CONFIG } from "@/lib/constants";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function SpecialCruiseEnquiry({
  product,
  label = "Enquire on WhatsApp",
}: {
  product: string;
  label?: string;
}) {
  const number = SITE_CONFIG.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent(
    "Hello Kalappura! I am interested in " + product +
    ". Please share available dates, the total quote and inclusions. My travel dates and group size are: "
  );

  return (
    <a
      href={"https://wa.me/" + number + "?text=" + message}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("contact_click", { method: "whatsapp", product })}
      className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
    >
      {label} <span className="ml-2" aria-hidden="true">↗</span>
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
