import type { Metadata } from "next";
import Link from "next/link";
import SpecialCruiseEnquiry from "@/components/SpecialCruiseEnquiry";
import { SITE_URL } from "@/lib/constants";

const title = "Four-Bedroom Houseboat in Alleppey | Kalappura";
const description = "Enquire about Kalappura’s new private four-bedroom houseboat in Alappuzha, Kerala. Get a tailored quote for families and groups, with availability and inclusions confirmed by our team.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/four-bedroom-houseboat" },
  openGraph: { type: "website", title, description, url: "/four-bedroom-houseboat" },
  twitter: { card: "summary", title, description },
};

export default function FourBedroomHouseboatPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Four-bedroom houseboat", item: SITE_URL + "/four-bedroom-houseboat" },
    ],
  };
  return (
    <main id="main-content" className="min-h-screen bg-sand-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header className="bg-gray-900 text-white px-5 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-gray-300">
            <Link href="/" className="hover:underline">Home</Link> / Four-bedroom houseboat
          </nav>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-400">Kalappura Houseboats · Alappuzha, Kerala</p>
          <h1 className="font-display max-w-3xl text-4xl font-bold leading-tight md:text-6xl">A four-bedroom houseboat for your group</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
            Share the Kerala backwaters with the people you love. Our newly introduced four-bedroom houseboat is an option for families, friends and group travellers looking to arrange a private cruise in Alleppey.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <SpecialCruiseEnquiry product="the four-bedroom houseboat in Alleppey" label="Request a group quote" />
            <Link href="/group-booking" className="rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">Explore group bookings</Link>
          </div>
          <p className="mt-4 text-sm text-gray-400">Enquiry only · Our team confirms occupancy, rates and availability before booking.</p>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900">Plan a cruise together</h2>
            <p className="mt-4 leading-relaxed text-gray-600">Four separate bedrooms can help a group plan a stay together instead of coordinating several independent overnight bookings. Ask us about the cabin layout, maximum permitted occupancy, common areas, boarding point and arrangements for children or older guests.</p>
            <p className="mt-4 leading-relaxed text-gray-600">Tell our team whether you are planning a family reunion, a celebration or a relaxed backwater holiday. We can discuss a suitable itinerary and the services available for your preferred dates.</p>
          </div>
          <aside className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-gray-900">What to confirm before booking</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-gray-600">
              <li>Travel dates, number of adults and children</li>
              <li>Bedroom layout and maximum guest capacity</li>
              <li>Meal plan, air-conditioning hours and facilities</li>
              <li>Route, boarding and disembarkation points</li>
              <li>Total price including applicable taxes, advance and cancellation terms</li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold text-gray-900">Frequently asked questions</h2>
          <dl className="mt-6 divide-y divide-gray-200">
            <div className="py-5"><dt className="font-semibold text-gray-900">How much does a four-bedroom houseboat cost?</dt><dd className="mt-2 text-gray-600">Rates depend on dates and the requested arrangements. Contact Kalappura for a total quote; the advertised rates for smaller boats do not automatically apply.</dd></div>
            <div className="py-5"><dt className="font-semibold text-gray-900">How many guests can stay on the boat?</dt><dd className="mt-2 text-gray-600">Our team will confirm the permitted capacity and sleeping arrangements for your group before reservation.</dd></div>
            <div className="py-5"><dt className="font-semibold text-gray-900">Can I reserve it online?</dt><dd className="mt-2 text-gray-600">For the four-bedroom boat, please enquire directly so we can confirm your dates and provide the exact booking terms.</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <SpecialCruiseEnquiry product="the four-bedroom houseboat in Alleppey" />
            <Link href="/houseboat-packages" className="font-medium text-gold-700 hover:underline">Compare existing packages</Link>
            <Link href="/kochi-to-alleppey-cruise" className="font-medium text-gold-700 hover:underline">Explore multi-day cruises</Link>
          </div>
        </div>
      </section>
      <footer className="border-t border-gray-200 bg-white px-5 py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-5 text-sm text-gray-600">
          <Link href="/" className="font-semibold hover:underline">Kalappura Houseboats &amp; Tours</Link>
          <Link href="/contact" className="hover:underline">Contact us</Link>
          <Link href="/houseboat-prices" className="hover:underline">Rates for existing boats</Link>
        </div>
      </footer>
    </main>
  );
}
