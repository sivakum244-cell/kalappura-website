import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SpecialCruiseEnquiry from "@/components/SpecialCruiseEnquiry";
import { SITE_URL } from "@/lib/constants";

const title = "Kochi to Alleppey Houseboat Cruise | 6-Day Kerala Journey";
const description = "Enquire about a proposed 5-night, 6-day Kerala backwater cruise from Kochi to Alleppey with Kalappura Houseboats. Request the detailed route, dates and tailored quote.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/kochi-to-alleppey-cruise" },
  openGraph: { type: "website", title, description, url: "/kochi-to-alleppey-cruise", images: [{ url: "/images/gallery/drone-1.jpg", alt: "A houseboat on the Kerala backwaters" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/gallery/drone-1.jpg"] },
};

export default function KochiToAlleppeyCruisePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Kochi to Alleppey cruise", item: SITE_URL + "/kochi-to-alleppey-cruise" },
    ],
  };
  return (
    <main id="main-content" className="min-h-screen bg-sand-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header className="bg-gray-900 text-white px-5 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-gray-300">
            <Link href="/" className="hover:underline">Home</Link> / Multi-day cruise
          </nav>
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-400">5 nights · 6 days · Proposed route</p>
              <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">Kochi to Alleppey houseboat cruise</h1>
              <p className="mt-5 text-lg leading-relaxed text-gray-300">Discover a slower way to explore Kerala. Enquire about a proposed extended backwater journey from Kochi to Alappuzha, planned for travellers who want more time on the water than a single overnight trip.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <SpecialCruiseEnquiry product="the 5-night, 6-day Kochi to Alleppey cruise" label="Request the itinerary & quote" />
                <Link href="/overnight-houseboat" className="rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">Compare overnight stays</Link>
              </div>
              <p className="mt-4 text-sm text-gray-400">Enquiry only · The final route, dates, inclusions and pricing are subject to confirmation.</p>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src="/images/gallery/drone-1.jpg" alt="Houseboat cruising the Alleppey backwaters in Kerala" fill sizes="(max-width: 768px) 100vw, 48vw" className="object-cover" priority />
              </div>
              <figcaption className="mt-2 text-xs text-gray-300">The backwaters of Alleppey, Kerala.</figcaption>
            </figure>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 py-14 md:py-20">
        <h2 className="font-display text-3xl font-bold text-gray-900">A longer journey through Kerala’s backwaters</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">The proposed five-night cruise is designed around a Kochi-to-Alleppey journey. Unlike an overnight loop, an extended trip gives travellers more time to appreciate waterways, village landscapes and everyday life along the backwaters. Ask for the detailed itinerary, including confirmed stops, shore activities and any transfers.</p>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { title: "Kochi", text: "Request the exact starting point, boarding time and any required transfer arrangements." },
            { title: "Kerala backwaters", text: "Discuss planned waterways, overnight anchorages, meals and the daily pace with our team." },
            { title: "Alappuzha", text: "Confirm the final disembarkation point, arrival time and onward travel options." },
          ].map((step) => (
            <li key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-gray-500">This is a route overview, not a confirmed day-by-day sailing schedule. Navigation and stops depend on waterway conditions and operational approval.</p>
      </section>
      <section className="bg-white px-5 py-14">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900">What to ask for in your itinerary</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-gray-600">
              <li>Detailed day-by-day route and proposed boarding times</li>
              <li>Boat type, cabin arrangements and guest capacity</li>
              <li>Meals, amenities and air-conditioning schedule</li>
              <li>Included and optional activities, transfers and entry fees</li>
              <li>Total quote, taxes, payment schedule and cancellation terms</li>
            </ul>
          </div>
          <aside className="rounded-2xl bg-sand-50 p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-gray-900">Plan your Kerala cruise</h2>
            <p className="my-4 leading-relaxed text-gray-600">Share your preferred travel dates, party size and any special interests. Our team will confirm whether the journey can be offered on those dates and prepare the route and all-inclusive quote details.</p>
            <SpecialCruiseEnquiry product="the 5-night, 6-day Kochi to Alleppey cruise" />
          </aside>
        </div>
      </section>
      <section className="border-t border-gray-200 bg-sand-50 px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold text-gray-900">Explore more houseboat experiences</h2>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium text-gold-700">
            <Link href="/four-bedroom-houseboat" className="hover:underline">Four-bedroom houseboat</Link>
            <Link href="/houseboat-packages" className="hover:underline">Standard overnight packages</Link>
            <Link href="/alleppey-backwaters" className="hover:underline">Alleppey backwaters guide</Link>
            <Link href="/how-to-reach" className="hover:underline">How to reach Alleppey</Link>
            <Link href="/contact" className="hover:underline">Contact Kalappura</Link>
          </div>
        </div>
      </section>
      <footer className="border-t border-gray-200 bg-white p-5 text-sm text-gray-600">
        <div className="mx-auto max-w-5xl"><Link href="/" className="font-semibold hover:underline">Kalappura Houseboats &amp; Tours</Link></div>
      </footer>
    </main>
  );
}
