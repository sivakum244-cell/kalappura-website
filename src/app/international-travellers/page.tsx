import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SpecialCruiseEnquiry from "@/components/SpecialCruiseEnquiry";
import { SITE_URL } from "@/lib/constants";

const title = "Kerala Houseboat Holidays for International Travellers | Kalappura";
const description = "Planning a Kerala backwater holiday from abroad? Compare private overnight houseboats and extended cruise enquiries, and learn what to confirm before arriving in Alleppey.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/international-travellers" },
  openGraph: {
    type: "website", title, description, url: "/international-travellers",
    images: [{ url: "/images/gallery/drone-1.jpg", alt: "Traditional houseboat on Kerala backwaters" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/gallery/drone-1.jpg"] },
};

const options = [
  { title: "Private overnight houseboat", text: "A shorter backwater stay for visitors fitting Alleppey into a wider Kerala itinerary. Compare the cabin sizes and the available meal and air-conditioning packages.", href: "/overnight-houseboat", link: "Explore overnight stays" },
  { title: "Family and group travel", text: "Choose from existing one-, two- and three-bedroom boats, or request a quote for our new four-bedroom option. Confirm the permitted capacity before reserving.", href: "/four-bedroom-houseboat", link: "Explore four-bedroom enquiries" },
  { title: "A longer backwater journey", text: "Ask about the proposed five-night, six-day Kochi-to-Alleppey route. Dates, stops, transfers and inclusions are confirmed individually.", href: "/kochi-to-alleppey-cruise", link: "Explore the extended cruise" },
];

const questions = [
  { title: "Arrival and boarding", text: "Send us your expected arrival time and where you will be staying before the cruise. Our team can confirm your boarding point and discuss whether transfer arrangements are available." },
  { title: "What your quote includes", text: "Ask for the total cost in Indian rupees, applicable taxes, meals, air-conditioning hours, transfers and optional activities. Confirm the advance, balance and cancellation terms in writing." },
  { title: "Cabins and dietary preferences", text: "Share your preferred bedroom layout, group size, dietary needs and any accessibility requirements before confirming. The team can explain what is suitable on the requested boat." },
  { title: "Departure and onward travel", text: "Confirm disembarkation time and location before booking an onward flight or train. Allow a suitable buffer for travel and operational changes." },
];

export default function InternationalTravellersPage() {
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "International travellers", item: SITE_URL + "/international-travellers" },
    ],
  };
  return (
    <main id="main-content" className="min-h-screen bg-sand-50 text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header className="bg-gray-900 px-5 py-12 text-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-300"><Link href="/" className="hover:underline">Home</Link> / International travellers</nav>
          <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gold-400">Alappuzha · Kerala, India</p>
              <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">Plan your Kerala houseboat holiday from abroad</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">Make the backwaters part of your India journey. Compare Kalappura's private overnight boats and proposed extended trips, then speak directly with our team before finalising your itinerary.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <SpecialCruiseEnquiry product="a Kerala houseboat holiday as an international traveller" label="Request a personalised quote" />
                <Link href="/how-to-reach" className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10">Arrival and boarding guide</Link>
              </div>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src="/images/gallery/drone-1.jpg" alt="Houseboat cruising through the Alleppey backwaters" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" priority />
              </div>
              <figcaption className="mt-2 text-xs text-gray-300">Alleppey backwaters, Kerala.</figcaption>
            </figure>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="font-display text-3xl font-bold">Choose your backwater experience</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {options.map(option => <article key={option.href} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-xl font-semibold">{option.title}</h3>
            <p className="my-4 flex-1 leading-relaxed text-gray-600">{option.text}</p>
            <Link href={option.href} className="font-semibold text-emerald-700 underline underline-offset-4">{option.link}</Link>
          </article>)}
        </div>
      </section>
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold">Before you reserve your houseboat</h2>
          <p className="mt-3 text-gray-600">Use this checklist to coordinate your cruise with the rest of your Kerala trip.</p>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {questions.map(item => <article key={item.title} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{item.text}</p>
            </article>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-4 text-sm font-medium text-emerald-700">
            <Link href="/houseboat-packages" className="underline">Compare packages</Link>
            <Link href="/houseboat-prices" className="underline">Published rates for existing boats</Link>
            <Link href="/how-to-reach" className="underline">Getting to Alleppey</Link>
            <Link href="/cancellation-refund" className="underline">Cancellation policy</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="rounded-2xl bg-emerald-50 p-6 md:p-10">
          <h2 className="font-display text-2xl font-bold">Speak directly with the Kalappura team</h2>
          <p className="my-4 max-w-2xl leading-relaxed text-gray-700">Send your approximate travel dates, number of adults and children, preferred boat and whether you need an overnight or multi-day trip. We can discuss the options and confirm the booking conditions before you commit.</p>
          <SpecialCruiseEnquiry product="an international Kerala houseboat holiday" label="Enquire on WhatsApp" />
          <p className="mt-4 text-sm text-gray-600">An enquiry is not a confirmed reservation. The proposed multi-day cruise and the new four-bedroom boat require individual confirmation.</p>
        </div>
      </section>
      <footer className="border-t border-gray-200 bg-white px-5 py-6"><div className="mx-auto flex max-w-5xl flex-wrap gap-5 text-sm"><Link href="/" className="font-semibold hover:underline">Kalappura Houseboats &amp; Tours</Link><Link href="/contact" className="hover:underline">Contact</Link><Link href="/privacy" className="hover:underline">Privacy policy</Link></div></footer>
    </main>
  );
}
