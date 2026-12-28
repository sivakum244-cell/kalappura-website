import Link from "next/link";

export default function FeaturedCruises() {
  return (
    <section className="bg-white px-5 py-12 md:py-16" aria-labelledby="featured-cruises-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="featured-cruises-title" className="font-display text-3xl font-bold text-gray-900 text-center md:text-4xl">
          Discover more Kerala houseboat experiences
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-gray-600">Planning a larger group holiday or a longer backwater journey? Speak to our team for tailored dates, arrangements and prices.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl bg-sand-50 p-6 md:p-8 border border-gray-200">
            <p className="mb-2 text-sm font-semibold text-gold-700">For families and groups</p>
            <h3 className="font-display text-2xl font-bold text-gray-900">New four-bedroom houseboat</h3>
            <p className="my-4 flex-1 text-gray-600 leading-relaxed">Enquire about our newly introduced four-bedroom boat, cabin layout and available dates.</p>
            <Link href="/four-bedroom-houseboat" className="self-start rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Explore the four-bedroom boat</Link>
          </article>
          <article className="flex flex-col rounded-2xl bg-gray-900 p-6 md:p-8 text-white">
            <p className="mb-2 text-sm font-semibold text-gold-400">5 nights · 6 days</p>
            <h3 className="font-display text-2xl font-bold">Kochi to Alleppey cruise</h3>
            <p className="my-4 flex-1 text-gray-300 leading-relaxed">Explore our proposed multi-day backwater journey. Request the detailed itinerary and a tailored quote.</p>
            <Link href="/kochi-to-alleppey-cruise" className="self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gold-50">Explore the extended cruise</Link>
          </article>
        </div>
        <p className="mt-6 text-center text-sm text-gray-600">Visiting Kerala from overseas? <Link href="/international-travellers" className="font-semibold text-emerald-700 underline underline-offset-4">Read our international traveller planning guide</Link>.</p>
      </div>
    </section>
  );
}
