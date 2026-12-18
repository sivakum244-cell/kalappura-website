// ============================================================================
// NEW BLOG BATCH 14 — 20 articles (places, culture, food, seasonal, experiences)
// Run: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/blog-batch-14-seed.ts
//
// NOTE — general, practical guidance only. All 20 topics were checked against
// the database (192 published posts at the time of writing) so none repeat an
// existing article. Visitor-site details (opening hours, entry fees, temple
// customs) are framed as "confirm before you go", historical details are kept
// to widely recorded facts, and extras (sadya on request, day cruises for
// shoots) are framed as "ask us" rather than promised.
// ============================================================================

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const PILLAR = "/blog/kerala-houseboat-guide";
const UPDATED = "Last updated: November 2026";

const articles = [
  // 1 ────────────────────────────────────────────────────────────────────────
  {
    slug: "kumarakom-bird-sanctuary-guide",
    title: "Kumarakom Bird Sanctuary: A Guide from the Alleppey Backwaters",
    excerpt:
      "Kumarakom Bird Sanctuary on the banks of Vembanad Lake is one of the best birdwatching spots in Kerala. Here's when to go, what you'll see, and how to combine it with an Alleppey houseboat stay.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "travel",
    tags: "Kumarakom Bird Sanctuary, birdwatching Kerala, migratory birds Vembanad, heronry Kerala, Kumarakom from Alleppey, backwater birds",
    content: `
<p><em>${UPDATED}</em></p>
<p>On the eastern bank of Vembanad Lake, around the village of Kumarakom, lies one of Kerala's best-known birdwatching spots. Herons, darters, cormorants and waterfowl nest and feed among the mangroves and lagoons there, and between November and February the numbers swell with migratory visitors. It pairs naturally with a houseboat trip, since both are experiences of the same lake.</p>

<h2>Where It Is</h2>
<p>The sanctuary sits near Kumarakom village in Kottayam district, roughly 30 km from Alleppey by road, across the lake. Travellers usually reach it from Kottayam town or Kumarakom jetty. For how the two destinations compare for a houseboat stay, read our <a href="/blog/alleppey-vs-kumarakom-houseboat-which-to-book">Alleppey vs Kumarakom guide</a>.</p>

<h2>Why Birdwatchers Love It</h2>
<ul>
<li><strong>A long-established heronry.</strong> Waterbirds nest in colonies here, so you see them at close range, building nests and feeding chicks in season.</li>
<li><strong>Wetland plus woodland.</strong> The mix of lagoon, mangrove and rubber plantations attracts both waterbirds and woodland species like owls and flycatchers.</li>
<li><strong>Migratory season.</strong> Birds from colder regions join the residents in the cooler months, roughly November to February.</li>
</ul>
<p>For the species you're likely to spot from the boat itself, see our <a href="/blog/alleppey-backwater-wildlife-birdwatching">backwater wildlife guide</a>.</p>

<h2>Commonly Seen Birds</h2>
<ul>
<li>Little cormorants and Indian darters, drying their wings on bare branches</li>
<li>Purple herons, grey herons and pond herons</li>
<li>Egrets of several kinds, stalking the shallows</li>
<li>Black-crowned night herons in the shaded channels</li>
<li>Kingfishers, bee-eaters and drongos along the edges</li>
<li>Darters and open-billed storks, depending on the season</li>
</ul>

<h2>Visiting the Sanctuary</h2>
<p>There is a walking route through the sanctuary, and local operators also run boat trips on the surrounding lagoons. Opening hours, entry fees and boat arrangements are set locally and can change, so check current details before you plan your visit. Early morning, soon after opening, is the best time: more birds, cooler air, softer light.</p>

<h2>Pairing It With Your Houseboat Trip</h2>
<ul>
<li><strong>Before or after your cruise:</strong> with one night on the houseboat, most guests add the sanctuary as a half-day trip from Kumarakom or Kottayam side, on the day before check-in or the day after check-out.</li>
<li><strong>A different island angle:</strong> another bird-rich spot on the same lake is Pathiramanal. Read our <a href="/blog/pathiramanal-island-vembanad-lake-guide">Pathiramanal guide</a>.</li>
<li><strong>On the lake itself:</strong> your houseboat cruises open Vembanad, so you'll see lake birds from the deck without any extra effort. See our <a href="/vembanad-lake-houseboat">Vembanad Lake houseboat page</a>.</li>
</ul>
<p>If you'd like help timing a sanctuary visit around your stay, <a href="/contact">ask us</a> when booking.</p>

<h2>Tips for a Better Visit</h2>
<ul>
<li>Arrive early; birds quiet down by mid-morning.</li>
<li>Bring binoculars or a camera with zoom, and a hat and water.</li>
<li>Walk slowly and keep voices low.</li>
<li>Wear muted colours and comfortable, closed shoes.</li>
<li>Don't use playback calls to lure birds; let them come to you.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can the houseboat stop at Kumarakom Bird Sanctuary?</h3>
<p>Our standard cruise route stays around the Alleppey side of the lake. The sanctuary is best visited as a separate trip on the Kumarakom side.</p>

<h3>When is the best time for migratory birds?</h3>
<p>Roughly November to February, which is also the most comfortable season for a houseboat trip. See our <a href="/blog/best-time-alleppey-houseboat">best time to visit guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Cruise the same lake the birds call home</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and keep your binoculars on the deck.</p>
`,
  },

  // 2 ────────────────────────────────────────────────────────────────────────
  {
    slug: "krishnapuram-palace-kayamkulam-guide",
    title: "Krishnapuram Palace: The Travancore Palace Near Alleppey Worth a Detour",
    excerpt:
      "About 30 km south of Alleppey, the 18th-century Krishnapuram Palace houses one of Kerala's largest murals. Here's what to see, how to get there, and how to fit it around a houseboat trip.",
    coverImage: "/images/gallery/interior-1.jpg",
    category: "culture",
    tags: "Krishnapuram Palace, Kayakulam palace Kerala, Gajendra Moksha mural, Travancore palace, museums near Alleppey, Kerala heritage",
    content: `
<p><em>${UPDATED}</em></p>
<p>Most visitors to Alleppey come for water and boats. But half an hour south of town there's a piece of Kerala's royal past: Krishnapuram Palace, a Travancore-era palace at Kayamkulam that now works as a museum. It makes a satisfying half-day detour on either side of a houseboat stay.</p>

<h2>A Short History</h2>
<p>The palace is associated with the rulers of Travancore in the 18th century, and with Marthanda Varma, the king who expanded Travancore's power along this coast. Built in the traditional Kerala style, with steep roofs, inner courtyards and long verandas, it was later restored and is now maintained as an archaeological museum.</p>
<p>For how the whole region grew around canals and trade, read our <a href="/blog/alleppey-venice-of-the-east-history">short history of Alleppey</a>.</p>

<h2>What You'll See</h2>
<ul>
<li><strong>The Gajendra Moksha mural.</strong> The palace is best known for this large wall painting, one of the biggest murals in Kerala, showing a legend of an elephant devoted to the god Vishnu.</li>
<li><strong>Kerala architecture.</strong> Gabled roofs, dormer windows, narrow staircases and a pond in the grounds.</li>
<li><strong>Exhibits.</strong> Coins, sculptures, paintings and household items collected from the region, including artefacts connected to the Kayamkulam area's past.</li>
<li><strong>A quiet garden</strong> with shade, unusual for the busy coastal towns around it.</li>
</ul>

<h2>Getting There</h2>
<p>The palace is at Kayamkulam, roughly 30 km south of Alleppey by road, about an hour's drive depending on traffic. Taxis are easy to arrange from Alleppey town, and the route runs along the coast highway. If you're heading onward toward Kollam or Trivandrum after your houseboat stay, the palace is a convenient stop on the way.</p>
<p>For routes in and around Alleppey generally, see our <a href="/blog/how-to-reach-alleppey-houseboat">how to reach guide</a>.</p>

<h2>Fitting It Around Your Houseboat Trip</h2>
<ul>
<li><strong>Day of arrival:</strong> visit the palace in the morning, then return to Alleppey for the 12 PM houseboat check-in. Leave a good margin for traffic.</li>
<li><strong>Day of departure:</strong> after the 9 AM check-out and breakfast, drive south and spend the afternoon at the palace.</li>
<li><strong>Combined day trip:</strong> Krishnapuram Palace pairs well with the backwater villages of the Kayamkulam side.</li>
</ul>
<p>Looking for more ideas? See our <a href="/blog/alleppey-tourism-places-near-houseboat">guide to places near your houseboat</a>.</p>

<h2>Visitor Tips</h2>
<ul>
<li>Opening days and hours, entry fees and photography rules change from time to time, so confirm current details before you set out.</li>
<li>The floors and staircases can be dim; watch your step.</li>
<li>Dress comfortably; there's walking involved, mostly under shade.</li>
<li>Allow one to two hours for a relaxed visit.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is the palace suitable for children?</h3>
<p>Yes. The mural, the building itself and the garden are all interesting for a short visit; just hold younger children's hands on the staircases.</p>

<h3>Can I visit the palace and Marari Beach on the same day?</h3>
<p>They're in different directions from Alleppey (the palace south, Marari north), so doing both in one day is rushed. Pick one, or spread them across two days. Read our <a href="/blog/marari-beach-and-alleppey-houseboat">Marari Beach guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Add a piece of history to your water holiday</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and plan a palace detour around it.</p>
`,
  },

  // 3 ────────────────────────────────────────────────────────────────────────
  {
    slug: "ambalappuzha-temple-pal-payasam-guide",
    title: "Ambalappuzha Temple and Its Famous Pal Payasam: A Visitor's Guide",
    excerpt:
      "The Sri Krishna temple at Ambalappuzha is famous for its sweet pal payasam and its legend of a chess game paid out in grains of rice. Here's the story, the etiquette, and how to fit a visit around your houseboat trip.",
    coverImage: "/images/gallery/food-1.jpg",
    category: "culture",
    tags: "Ambalappuzha temple, pal payasam, Sri Krishna temple Kerala, temple near Alleppey, payasam prasadam, Kerala temples",
    content: `
<p><em>${UPDATED}</em></p>
<p>About 15 km south of Alleppey stands one of Kerala's beloved temples, the Sri Krishna temple at Ambalappuzha. Pilgrims come for the deity, but travellers remember the prasadam: a slow-cooked milk and rice sweet called pal payasam, served warm, that people travel long distances to taste.</p>

<h2>The Legend of the Payasam</h2>
<p>A popular local legend explains the offering. A king, proud of his chess, challenged a travelling sage to a game and asked him to name his prize. The sage asked for a modest-sounding gift: one grain of rice on the first square of the board, doubled on every square after. The king agreed, then realised the doubling grew past all the rice in his kingdom. The sage turned out to be the deity in disguise, and in settlement the king promised to feed payasam to temple visitors forever. It's a story, not history, but it's retold with affection at the temple, and the payasam is served to this day.</p>

<h2>The Temple and Its Connections</h2>
<ul>
<li><strong>The deity</strong> is worshipped as Unnikrishna, the child Krishna, and the temple's festivals draw large local crowds.</li>
<li><strong>Champakulam Moolam boat race.</strong> The temple is linked to the oldest snake boat race in Kerala: tradition holds that the idol for the temple was brought by water in procession, a journey the race commemorates each year. Read our <a href="/blog/kerala-snake-boat-race-calendar">boat race calendar</a>.</li>
<li><strong>Ottan thullal</strong>, a satirical performing art said to have been born at this temple when a performer was sidelined from another form of dance, is part of the region's cultural memory.</li>
</ul>

<h2>Visiting the Temple</h2>
<ul>
<li>Dress modestly, covering shoulders and knees, and remove footwear before the inner areas, as at all Kerala temples.</li>
<li>Temples in Kerala have their own customs about which areas non-Hindu visitors may enter. Ask at the entrance, or check the temple's current visitor information, and follow whatever the staff advise.</li>
<li>Pooja timings, festival dates and payasam distribution hours change through the year; confirm locally before planning your day around them.</li>
<li>The payasam is the famous offering here; it's typically available at set times and can run out, so ask early.</li>
</ul>

<h2>Fitting It Around Your Houseboat Trip</h2>
<ul>
<li><strong>On arrival day:</strong> leave Alleppey town early, visit the temple in the late morning, and return for the 12 PM check-in.</li>
<li><strong>On departure day:</strong> after breakfast and the 9 AM check-out, drive south to the temple before continuing to your next stop.</li>
<li><strong>With the boat race season:</strong> if you're timing your trip around Champakulam Moolam in June or July, the temple and the race are part of the same story.</li>
</ul>
<p>For more places near your cruise, see our <a href="/blog/alleppey-tourism-places-near-houseboat">nearby attractions guide</a>, and for the food of the region, our <a href="/blog/kerala-sadya-banana-leaf-feast-guide">Kerala sadya guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Can I buy the payasam to take away?</h3>
<p>The temple has, at times, made payasam available to take away in tins or containers. Ask on the day; availability changes.</p>

<h3>Is photography allowed inside?</h3>
<p>Usually not inside the inner temple. Follow the signage and the staff's guidance.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Save room for dessert</h3>
<p><a href="/booking">Book your Alleppey houseboat</a>, and add a temple visit on either side of your cruise.</p>
`,
  },

  // 4 ────────────────────────────────────────────────────────────────────────
  {
    slug: "aranmula-kannadi-metal-mirror-guide",
    title: "Aranmula Kannadi: The Story of Kerala's Famous Metal Mirror",
    excerpt:
      "The Aranmula kannadi is a handmade metal-alloy mirror with no glass or silvering, produced by a small hereditary community in Kerala. Here's why it's special, how to spot an authentic one, and how to plan a visit.",
    coverImage: "/images/gallery/interior-1.jpg",
    category: "culture",
    tags: "Aranmula kannadi, Kerala metal mirror, Aranmula mirror craft, GI tag Kerala crafts, Kerala souvenirs, Aranmula village",
    content: `
<p><em>${UPDATED}</em></p>
<p>Among Kerala's crafts, few are as distinctive as the Aranmula kannadi: a mirror made entirely of a polished metal alloy, with no glass and no silver backing. The reflection comes from the metal surface itself, so the image has a depth and warmth that glass mirrors don't quite match. It's a rare craft, kept alive by a small hereditary community of artisans in the village of Aranmula.</p>

<h2>What Makes It Special</h2>
<ul>
<li><strong>A secret alloy.</strong> The metal composition is a closely held family tradition, cast and polished by hand.</li>
<li><strong>No second surface.</strong> A glass mirror reflects from the silvering behind the glass; the kannadi reflects straight from its face, so the image sits naturally, without the doubling effect glass produces.</li>
<li><strong>A protected craft.</strong> Aranmula kannadi carries a Geographical Indication (GI) tag, meaning genuine mirrors are tied to their place of making.</li>
<li><strong>A wedding heirloom.</strong> In many Kerala homes, a kannadi is part of the auspicious items kept for weddings and festivals, treasured like jewellery.</li>
</ul>

<h2>Buying an Authentic Mirror</h2>
<ul>
<li><strong>Buy from the artisans or established shops connected to them.</strong> Cheap souvenir versions sold elsewhere are usually decorated glass, not the true alloy mirror.</li>
<li><strong>Expect real prices.</strong> Genuine kannadis are handmade and take serious polishing work; suspiciously cheap ones are a warning sign.</li>
<li><strong>Handle with care.</strong> The polished face can scratch. Keep it wrapped, and clean only as the maker advises.</li>
<li><strong>Ask about size and framing.</strong> Mirrors come in many sizes, with traditional brass frames; smaller ones travel well.</li>
</ul>
<p>For more shopping ideas around Alleppey, see our <a href="/blog/alleppey-shopping-souvenirs-guide">shopping and souvenir guide</a>.</p>

<h2>Planning a Visit to Aranmula</h2>
<p>Aranmula village sits in Pathanamthitta district, on the Pamba river, some distance inland from Alleppey; allow the better part of a day for a comfortable round trip by road, and confirm the route and workshop timings before you go. The village is also famous for its decorated snake boats, the palliyodams, and its temple; for the race season there, read our <a href="/blog/kerala-snake-boat-race-calendar">boat race calendar</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Why does a metal mirror cost more than a glass one?</h3>
<p>Because it's a handcrafted alloy piece, cast and polished to a reflective finish by a small community of artisans, not a factory product.</p>

<h3>Is it fragile?</h3>
<p>The frame protects it in normal handling, but like any polished metal it can scratch, so pack it carefully for the journey home.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Bring home a true piece of Kerala</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and plan your crafts shopping around it.</p>
`,
  },

  // 5 ────────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-lighthouse-guide",
    title: "The Alleppey Lighthouse: History, Views and Visiting Tips",
    excerpt:
      "Standing beside Alleppey Beach since the 1860s, the lighthouse is one of the town's oldest structures. Here's its story, what the climb is like, and how to fit it into a houseboat trip.",
    coverImage: "/images/gallery/drone-1.jpg",
    category: "culture",
    tags: "Alleppey Lighthouse, Alappuzha lighthouse history, lighthouse Kerala coast, things to do Alleppey, Alleppey Beach views",
    content: `
<p><em>${UPDATED}</em></p>
<p>Just back from Alleppey Beach stands the town's lighthouse, one of the oldest working structures on this coast. For most of its life it guided ships toward the port that made Alleppey rich, and today it guides visitors up a spiral staircase to the best view of the town, the sea and the backwaters in one sweep.</p>

<h2>A Short History</h2>
<ul>
<li>Alleppey's sea trade grew through the 19th century, and ships needed a reliable light for the approach along this straight, featureless coast.</li>
<li>The lighthouse was commissioned in the 1860s, in the days when the port shipped coir, pepper and other goods to markets abroad.</li>
<li>It has been rebuilt and modernised over the years; today it still works as an aid to navigation.</li>
</ul>
<p>For the full story of the port town around it, read our <a href="/blog/alleppey-venice-of-the-east-history">history of Alleppey</a>.</p>

<h2>The Climb</h2>
<p>Visitors reach the gallery by a spiral staircase inside the tower. There are more steps than most people expect, so take them steadily, and note that the passage is narrow and can feel warm during the middle of the day. At the top, the gallery opens in all directions: the sea and the pier to one side, the town's roofs and coconut palms to the other, and on clear days the green line of the backwaters inland.</p>

<h2>What You Can See from the Top</h2>
<ul>
<li>The long curve of Alleppey Beach and the remains of the old pier</li>
<li>The town of Alleppey spread among its trees</li>
<li>Backwater channels and paddy fields inland</li>
<li>Fishing boats working the shallows along the coast</li>
</ul>

<h2>Visiting Tips</h2>
<ul>
<li>Opening days and hours change through the year, and small entry fees may apply; check current visitor information before going.</li>
<li>Mornings and late afternoons are more comfortable for the climb than midday heat.</li>
<li>Wear sensible footwear; the staircase demands it.</li>
<li>Children should climb with an adult, holding the rail.</li>
</ul>
<p>For more sights near the water, see our guides to <a href="/blog/alleppey-beach-and-old-pier-guide">Alleppey Beach and the old pier</a> and <a href="/blog/alleppey-tourism-places-near-houseboat">places near your houseboat</a>.</p>

<h2>Fitting It Around Your Houseboat Trip</h2>
<ul>
<li><strong>On arrival day:</strong> visit in the late morning before the 12 PM check-in at the dock, about 2 km away.</li>
<li><strong>On departure day:</strong> after the 9 AM check-out, spend the afternoon at the lighthouse and finish with sunset at the beach.</li>
<li><strong>Photographers:</strong> the last hours of daylight give the best tones for photos from the gallery. See our <a href="/blog/alleppey-houseboat-photography-guide">photography guide</a>.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>How far is the lighthouse from the houseboat dock?</h3>
<p>It's about 2 km from our dock in the town, a short ride by taxi or autorickshaw.</p>

<h3>Is the climb suitable for everyone?</h3>
<p>The spiral staircase is narrow and there's no lift, so anyone with breathing trouble, knee pain or vertigo should take it slow or enjoy the beach view instead.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>See the coast from above and the backwaters from the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and climb the lighthouse in the same day.</p>
`,
  },

  // 6 ────────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-beach-and-old-pier-guide",
    title: "Alleppey Beach and the Old Pier: What to Expect at the Town's Seafront",
    excerpt:
      "Alleppey Beach is the town's evening gathering spot, with the skeletal remains of a 150-year-old pier stretching into the sea. Here's what to do there, how to stay safe, and how it fits with a houseboat stay.",
    coverImage: "/images/gallery/sunset-1.jpg",
    category: "travel",
    tags: "Alleppey Beach, Alappuzha beach pier, old pier history, sunset Alleppey, beach near houseboat, things to do in Alleppey",
    content: `
<p><em>${UPDATED}</em></p>
<p>When a day on the backwaters ends, many guests spend their last evening on sand instead of water. Alleppey Beach, about 3 km from our dock, is the town's seafront: a wide crescent facing the Arabian Sea, backed by a park and a lighthouse, and fronted by the dark timber skeleton of the old pier.</p>

<h2>The Old Pier</h2>
<p>The rows of blackened posts rising from the surf are what remains of the pier that once served Alleppey's port. In the town's trading heyday, goods were carted along it to ships waiting offshore; coir and spices left Kerala from this spot for markets across the world. Read more in our <a href="/blog/alleppey-venice-of-the-east-history">short history of Alleppey</a>. The structure has been battered by over a century of monsoons, and today the posts are a favourite foreground for photographers.</p>

<h2>What to Do at the Beach</h2>
<ul>
<li><strong>Watch sunset.</strong> The beach faces west, and the sun sets into the open sea, a different show from the lake sunsets you'll have from the houseboat.</li>
<li><strong>Walk the length of the sand.</strong> Mornings belong to fishermen checking their nets; evenings belong to families out for the breeze.</li>
<li><strong>Snack locally.</strong> Vendors sell roasted peanuts, ice cream and banana chips along the promenade.</li>
<li><strong>Visit the lighthouse next door.</strong> Read our <a href="/blog/alleppey-lighthouse-guide">lighthouse guide</a>.</li>
</ul>

<h2>Swimming Safety</h2>
<ul>
<li>The sea along this coast has strong currents at times, and there are no lifeguards throughout the day. Swim only if conditions are clearly calm, never alone, and never after dark or drinking.</li>
<li>Monsoon seas are rough; stay out of the water entirely then.</li>
<li>Keep children within arm's reach near the waterline.</li>
</ul>
<p>For the calmer, safer water experiences of the region, the backwaters themselves are the answer; see our <a href="/blog/alleppey-houseboat-swimming-safety">swimming safety guide</a> for the lake version of this advice.</p>

<h2>Fitting It Around Your Houseboat Trip</h2>
<ul>
<li><strong>Evening before your cruise:</strong> arrive a day early, watch sunset from the beach, sleep in town, and board at 12 PM the next day.</li>
<li><strong>Evening after check-out:</strong> the beach is a natural final stop after breakfast and the 9 AM check-out; you can leave luggage in your car at our dock while you visit.</li>
<li><strong>New Year's Eve:</strong> the beach is the liveliest spot in town on 31 December. Read our <a href="/blog/alleppey-houseboat-new-year-eve">New Year's Eve guide</a>.</li>
</ul>
<p>Prefer a quieter stretch of sand? Compare it with Marari in our <a href="/blog/marari-beach-and-alleppey-houseboat">Marari Beach guide</a>.</p>

<h2>Tips for a Better Visit</h2>
<ul>
<li>Sunset is the peak time; arrive a little early to park easily.</li>
<li>Carry out what you carry in; the beach has enough to contend with from the sea itself.</li>
<li>Watch your step near the pier posts at low tide; the rocks around them are slippery.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>How far is the beach from the houseboat dock?</h3>
<p>About 3 km, a short taxi or autorickshaw ride.</p>

<h3>Is the beach crowded?</h3>
<p>Evenings and weekends are lively; weekday mornings are quiet.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>End your trip with your feet in the sand</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and keep an evening free for the beach.</p>
`,
  },

  // 7 ────────────────────────────────────────────────────────────────────────
  {
    slug: "vembanad-lake-facts-guide",
    title: "Vembanad Lake: Facts and Stories Behind Kerala's Largest Lake",
    excerpt:
      "Vembanad is India's longest lake, a Ramsar wetland, and the heart of the Alleppey backwaters. Here's what makes it remarkable, from its size and wildlife to the forces that threaten it.",
    coverImage: "/images/gallery/drone-1.jpg",
    category: "travel",
    tags: "Vembanad Lake facts, longest lake India, Ramsar site Kerala, Vembanad backwaters, Alleppey lake cruise, Vembanad Kol wetland",
    content: `
<p><em>${UPDATED}</em></p>
<p>Every Alleppey houseboat cruise has one constant: Vembanad. The lake and its connected channels are the body of water you'll spend your trip on, and its story is bigger than its postcard image suggests. Here's a short guide to the lake itself.</p>

<h2>The Basics</h2>
<ul>
<li><strong>Kerala's largest lake</strong>, and generally counted as the longest lake in India, stretching on the order of 90 km from the Kochi side in the north to the Alleppey and Kottayam backwaters in the south.</li>
<li><strong>A lake system, not one sheet of water.</strong> Rivers feed it at several points, canals thread through it, and it opens to the Arabian Sea through Kochi, so parts of it are brackish rather than purely fresh.</li>
<li><strong>A Ramsar wetland.</strong> The Vembanad-Kol wetland system is recognised internationally for its biodiversity.</li>
<li><strong>Fed by several rivers</strong>, including the Pamba, Meenachil, Achankovil and Manimala, all flowing down from the Western Ghats.</li>
</ul>

<h2>Why It Matters for Wildlife</h2>
<p>The lake and its wetlands support fish, prawns, mussels, otters, turtles and a great variety of birds, from resident kingfishers and herons to winter migrants that arrive from far to the north. Its shallow edges, marshes and mangrove patches feed and shelter all of them. For what you're likely to see from the deck, see our <a href="/blog/alleppey-backwater-wildlife-birdwatching">backwater wildlife guide</a>.</p>

<h2>The Lake and Human Life</h2>
<ul>
<li><strong>Fishing</strong> has always been the lake's backbone: Chinese fishing nets, stake nets, clam collecting and prawn farming all work its waters.</li>
<li><strong>Farming below sea level.</strong> Kuttanad's paddy fields sit at or below the level of the lake, protected by bunds. Read our <a href="/blog/kuttanad-rice-bowl-kerala-guide">Kuttanad guide</a>.</li>
<li><strong>Travel and trade.</strong> The lake was a highway before there were roads, carrying rice and coir between farms, villages and the coast port. The rice barges on it became today's houseboats; see our <a href="/blog/kettuvallam-history-how-houseboats-made">kettuvallam history</a>.</li>
</ul>

<h2>The Lake Under Pressure</h2>
<p>An honest account of Vembanad includes its problems. Pollution from towns and farms, heavy boat traffic, declining fish catches in some seasons, and the spread of water hyacinth all strain the ecosystem. The bunds and regulators that protect farming also change the water's natural flow of salt and silt, a balance authorities and communities still work on. Visitors can help simply: refuse plastic on board, keep waste off the water, and support local boat crews and shops. Read our <a href="/blog/alleppey-houseboat-sustainable-eco-travel">sustainable travel guide</a>.</p>

<h2>Seeing the Lake for Yourself</h2>
<ul>
<li><strong>From the houseboat:</strong> open stretches of the lake, village channels and sunset anchorages; see our <a href="/vembanad-lake-houseboat">Vembanad Lake houseboat page</a>.</li>
<li><strong>By birdwatching:</strong> the lake's bird islands and sanctuaries, including <a href="/blog/pathiramanal-island-vembanad-lake-guide">Pathiramanal</a> and <a href="/blog/kumarakom-bird-sanctuary-guide">Kumarakom Bird Sanctuary</a>.</li>
<li><strong>From shore:</strong> the lakeside at Panavally or the finishes of the <a href="/blog/nehru-trophy-boat-race-guide">Nehru Trophy boat race</a> on Punnamada, an arm of this same lake system.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is Vembanad Lake salt water or fresh water?</h3>
<p>Both, at different places and seasons. Near the sea opening at Kochi it's brackish; further south, river inflow makes it fresher, and the saltiness shifts through the year.</p>

<h3>Can you swim in the lake?</h3>
<p>We advise against it anywhere we cruise; depths and currents change without warning. See our <a href="/blog/alleppey-houseboat-swimming-safety">swimming safety guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Meet the lake itself</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and cross Kerala's greatest lake.</p>
`,
  },

  // 8 ────────────────────────────────────────────────────────────────────────
  {
    slug: "thanneermukkom-bund-kuttanad-guide",
    title: "The Thanneermukkom Bund: The Wall That Split Vembanad Lake in Two",
    excerpt:
      "Built across Vembanad Lake in the 1970s to keep salt water out of Kuttanad's paddy fields, the Thanneermukkom bund changed the lake forever. Here's what it does, why it's controversial, and what you might see of it.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "culture",
    tags: "Thanneermukkom bund, Vembanad salt barrier, Kuttanad paddy protection, Kerala engineering, backwater bund, Alleppey day trip",
    content: `
<p><em>${UPDATED}</em></p>
<p>On the northern edge of the Alleppey backwaters stands an unlikely landmark: a long earthen and concrete barrier running right across Vembanad Lake. It's called the Thanneermukkom bund, and it exists for one reason — to stop salt water from reaching the rice fields of Kuttanad.</p>

<h2>The Problem It Solves</h2>
<p>Kuttanad's paddy fields lie at or below sea level. In the dry season, as river flows weaken, seawater pushes far up into Vembanad from its opening near Kochi, and that brackish water burns the rice crop. Farmers and planners had argued about solutions for decades before the barrier was built across the lake in the 1970s as part of the Kuttanad development works.</p>
<p>For the full picture of the farming it protects, read our <a href="/blog/kuttanad-rice-bowl-kerala-guide">Kuttanad guide</a>.</p>

<h2>How It Works</h2>
<ul>
<li>The bund blocks the northern passages of the lake, leaving regulated gates for water exchange and navigation.</li>
<li>Through much of the year the gates are managed to keep salt water south of it during the crop season.</li>
<li>During the monsoon, the same gates help release flood water toward the sea.</li>
<li>Roads across it now connect the lake's banks, shortening journeys that once needed ferries.</li>
</ul>

<h2>Why It's Controversial</h2>
<p>What helps rice hurts fishing. The bund sharply changed the lake's natural rhythm of salt, silt and fish movement. Clam and prawn fisheries north and south of it changed; water quality south of it has suffered at times when exchange is limited; and large fish kills in hot months have been blamed, at least in part, on stagnant water behind the closed gates. Farmers generally support it; many fishing communities have long asked for it to be managed differently, or for gates to be opened more. It remains one of Kerala's clearest examples of engineering trading one livelihood for another.</p>

<h2>Seeing It for Yourself</h2>
<ul>
<li>The bund is reached by road on the lake's western shore, at a distance from Alleppey town that makes it a half-day trip; confirm routes and access before setting out.</li>
<li>From the top, the sight is strange and memorable: one lake, visibly divided into two different waters.</li>
<li>The lake on both sides and the scale of the barrier are the reasons to go; there's little else by way of facilities, so go with a driver and water.</li>
</ul>
<p>Our standard cruise route stays south of it, through Kainakari, Kuppappuram, Punnamada and Pallathuruthi; ask us if you'd like advice on adding a bund visit to your plans. See also our <a href="/blog/vembanad-lake-facts-guide">Vembanad Lake facts guide</a> and our <a href="/blog/alleppey-backwater-wildlife-birdwatching">wildlife guide</a> for the lake's living side.</p>

<h2>Frequently Asked Questions</h2>
<h3>Can houseboats cross the bund?</h3>
<p>Boats pass through regulated openings at certain times, but our standard cruise route doesn't cross it.</p>

<h3>Why does the water look different on either side?</h3>
<p>Because it is different: saltier on the seaward side, fresher and more still on the farming side, depending on the season and how the gates are set.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Cruise the waters this wall protects</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> through the paddy-field backwaters.</p>
`,
  },

  // 9 ────────────────────────────────────────────────────────────────────────
  {
    slug: "kerala-breakfast-guide-houseboat-mornings",
    title: "A Guide to Kerala Breakfasts: What You Might Eat on the Houseboat",
    excerpt:
      "Appam with stew, puttu with kadala curry, idiyappam and more: Kerala's breakfasts are among India's most loved. Here's what each dish is, and how breakfast works on an Alleppey houseboat.",
    coverImage: "/images/gallery/food-1.jpg",
    category: "food",
    tags: "Kerala breakfast, appam and stew, puttu kadala, idiyappam, houseboat breakfast, Kerala cuisine, morning meal Alleppey",
    content: `
<p><em>${UPDATED}</em></p>
<p>Ask travellers what they remember most about Kerala, and breakfast comes up as often as the backwaters. The state's morning table is built on rice and coconut, steamed and griddled rather than fried, and it changes shape from district to district. On a houseboat, breakfast arrives on the deck as the mist lifts, which improves it further.</p>

<h2>The Classics</h2>
<h3>Appam with Stew</h3>
<p>Appam is a soft rice-and-coconut pancake with a thin, lacy edge and a thick centre. Its classic partner is stew: vegetables (or meat, in the non-veg version) simmered gently in coconut milk with whole spices and curry leaves. Soft, mild and satisfying.</p>

<h3>Puttu and Kadala Curry</h3>
<p>Puttu is rice flour layered with coconut, steamed in a cylinder, and served with kadala curry, black chickpeas cooked with roasted coconut and spices. This is Kerala's most everyday breakfast, and one of its best.</p>

<h3>Idiyappam</h3>
<p>Delicate strings of pressed rice noodle, steamed in nests and eaten with egg curry, vegetable stew or sweetened coconut milk. Lighter than it sounds.</p>

<h3>Dosa, Idli and Upma</h3>
<p>The pan-Indian trio, but with a Kerala accent: sambar with more coconut, chutneys ground fresh, and upma often made with roasted semolina and vegetables.</p>

<h3>Pazham Pori and Tea</h3>
<p>For something sweet with morning tea, ripe banana fritters are the backwater favourite. Read more in our <a href="/blog/kerala-banana-varieties-guide">guide to Kerala's bananas</a>.</p>

<h2>How Breakfast Works on the Houseboat</h2>
<p>Every booking includes all four meals, with breakfast served around 9 AM before check-out. The chef cooks on board in the boat's own kitchen, so breakfast is made fresh that morning. Typical houseboat breakfasts lean on appam, puttu, idiyappam, dosa and idli with their curries, along with fruit and tea or coffee.</p>
<ul>
<li>Tell us your preferences when you book; the chef plans the shopping around them.</li>
<li>Vegetarian, vegan and Jain versions of all of these are straightforward; see our <a href="/blog/vegetarian-jain-food-alleppey-houseboat">vegetarian food guide</a>.</li>
<li>For spice-sensitive guests, the chef can keep the breakfast curries mild.</li>
<li>For a picture of the whole day's food, read our <a href="/blog/alleppey-houseboat-sample-food-menu-day">sample day of meals</a> and the <a href="/blog/what-food-served-alleppey-houseboat">full menu guide</a>.</li>
</ul>

<h2>Tasting Them Ashore Too</h2>
<p>Alleppey town has small restaurants serving fresh puttu-kadala and appam-stew through the morning, usually finished before midday, so go early if you want to try them off the boat as well. See our <a href="/blog/things-to-do-alleppey-besides-houseboat">things to do in Alleppey guide</a> for more ideas around town.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Kerala breakfast spicy?</h3>
<p>The accompaniments can be, but the breads themselves are mild. Ask for less chilli and the chef will adjust.</p>

<h3>Can I get eggs or toast instead?</h3>
<p>Tell us at booking. The chef can usually include familiar options alongside the Kerala dishes.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Eat your breakfast on the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and start your last morning the Kerala way.</p>
`,
  },

  // 10 ───────────────────────────────────────────────────────────────────────
  {
    slug: "kerala-sadya-banana-leaf-feast-guide",
    title: "The Kerala Sadya: Eating a Banana-Leaf Feast in the Right Order",
    excerpt:
      "A sadya is Kerala's grand banana-leaf meal of twenty-odd dishes served in a set order. Here's what each item is, why the placement matters, and how a sadya can be part of your Alleppey trip.",
    coverImage: "/images/gallery/dining-1.jpg",
    category: "food",
    tags: "Kerala sadya, banana leaf meal, Onam sadya, avial sambar olan payasam, Kerala feast, sadhya dishes explained",
    content: `
<p><em>${UPDATED}</em></p>
<p>At the heart of every big Kerala occasion — weddings, festivals, and above all Onam — sits the sadya: a vegetarian feast served on a fresh banana leaf, dish after dish arriving in an order fixed by generations of practice. Eaten right, it's one of India's great meals, and understanding it changes your whole visit to Kerala.</p>

<h2>The Leaf Itself</h2>
<p>Everything is served on a single banana leaf, placed with its narrow end to the left of the guest. Each position on the leaf has its own purpose: chips and pickle at the top, the sequence of curries along the middle, rice at the centre, and payasam finally poured across the middle once the mains are done. Waiters at large sadyas serve continuously; at home, dishes come from the kitchen in waves.</p>

<h2>The Main Dishes, Roughly in Order</h2>
<ul>
<li><strong>Rice (choru)</strong> — the base for everything that follows.</li>
<li><strong>Parippu</strong> — lentils with a spoon of ghee, often the first mix guests make.</li>
<li><strong>Sambar</strong> — lentil and vegetable stew soured with tamarind.</li>
<li><strong>Avial</strong> — the sadya's signature: mixed vegetables in coconut, curd and coconut oil, credited in legend to the god Krishna himself.</li>
<li><strong>Thoran</strong> — vegetables stir-fried with grated coconut and curry leaves.</li>
<li><strong>Olan</strong> — pumpkin and beans in light coconut milk, the gentlest curry on the leaf.</li>
<li><strong>Kaalan</strong> — thick, sour yoghurt curry with raw banana; the boldest.</li>
<li><strong>Pachadi and kichadi</strong> — cooling yoghurt-based sides with pineapple or beetroot.</li>
<li><strong>Pulisseri</strong> — sweet-sour curry, often with ripe mango, poured over rice near the end.</li>
<li><strong>Rasam</strong> — peppery broth that closes the savoury course.</li>
<li><strong>Pappadam, banana, and pickle</strong> — companions throughout.</li>
<li><strong>Payasam</strong> — the sweet finish, in several forms; read about temple payasam in our <a href="/blog/ambalappuzha-temple-pal-payasam-guide">Ambalappuzha payasam guide</a>.</li>
</ul>

<h2>Sadya Manners</h2>
<ul>
<li>Eat with your right hand; mixing is expected, not rude.</li>
<li>Curries go onto the rice in the middle, not the other way round.</li>
<li>When you've finished, fold the leaf away from you; folding it toward you signals you want more.</li>
<li>Pace yourself. The meal is a marathon of small portions.</li>
</ul>

<h2>When You Can Eat One</h2>
<ul>
<li><strong>Onam.</strong> The sadya season peaks during Onam, when it's served in homes, halls and temples everywhere. Read our <a href="/blog/onam-houseboat-experience-alleppey">Onam houseboat guide</a>.</li>
<li><strong>Weddings and festivals.</strong> If your visit overlaps with one, you may be warmly invited; sadyas welcome guests.</li>
<li><strong>Restaurants.</strong> Some Kerala restaurants serve sadya-style meals at lunch, served on a leaf or a steel plate, year-round.</li>
<li><strong>On the houseboat.</strong> Our chef cooks fresh Kerala meals on board; if your group would like a sadya-style spread for a celebration, ask us when booking and we'll tell you what we can arrange. See also our <a href="/blog/what-food-served-alleppey-houseboat">houseboat menu guide</a>.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is sadya always vegetarian?</h3>
<p>Traditional sadya is fully vegetarian, which is part of its point, though home versions vary.</p>

<h3>How many dishes are in a sadya?</h3>
<p>A generous one runs to around twenty, sometimes more for grand occasions.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Eat like the locals do</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and tell us if a sadya-style meal would make your celebration.</p>
`,
  },

  // 11 ───────────────────────────────────────────────────────────────────────
  {
    slug: "toddy-shops-kerala-backwater-culture",
    title: "Toddy Shops and Toddy: A Backwater Tradition Explained for Visitors",
    excerpt:
      "Toddy, the fresh sap of the coconut palm, is sold at small licensed village shops around the backwaters, usually with fiery local food. Here's the background, the etiquette, and how it relates to your houseboat trip.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "culture",
    tags: "toddy Kerala, kallu toddy shop, backwater toddy culture, kappa meen curry, village life Kerala, Alleppey local culture",
    content: `
<p><em>${UPDATED}</em></p>
<p>Passing through the backwaters, you'll sometimes spot a small village shop with a queue of scooters outside and a board offering fish and kappa. These are toddy shops, one of Kerala's oldest living traditions, and understanding them explains a lot about village life along the canals.</p>

<h2>What Toddy Is</h2>
<p>Toddy, called kallu in Malayalam, is the fresh sap of the coconut palm. Tappers climb the trees twice a day to collect it, and it's at its sweetest and mildest within hours of tapping; left longer, it naturally ferments into something stronger. It has been part of coastal life for centuries, both as a drink and as an ingredient — the vinegar used in some Kerala recipes traditionally comes from sour toddy.</p>

<h2>The Toddy Shop</h2>
<ul>
<li>Toddy shops are licensed village institutions, more tavern than restaurant, and often decades old.</li>
<li>Their kitchens are genuinely good: kappa (tapioca) with fiery chutney, fish moilee, duck roast, and karimeen fry are classic orders. Read more about the fish in our <a href="/blog/karimeen-pearl-spot-fish-kerala">karimeen guide</a>.</li>
<li>They're men's afternoon territory mostly, but families and travellers do eat at the better-known ones, especially for the food rather than the drink.</li>
</ul>

<h2>Etiquette and Sense</h2>
<ul>
<li>Only licensed shops may sell toddy; buy nowhere else.</li>
<li>It's an alcoholic drink once fermented; treat it like one. Drink lightly, never before swimming or boarding any boat, and never drive after.</li>
<li>Photograph people only with permission; these are working village hangouts, not attractions.</li>
<li>If you'd rather skip the toddy entirely, the kitchens serve the same food without it.</li>
</ul>

<h2>Toddy and the Houseboat</h2>
<ul>
<li>Our boats are family stays with crew on board; we don't serve alcohol, and bringing it aboard is something to ask us about in advance rather than assume.</li>
<li>You'll likely see toddy tappers at work during the cruise, and the shops themselves from the water. Village life along the canal is described in our <a href="/blog/alleppey-houseboat-local-village-experiences">village experiences guide</a>.</li>
<li>If eating at a toddy shop appeals, the practical plan is a stop during your day before or after the cruise, with a driver, at a well-regarded one. <a href="/contact">Ask us</a> and we can suggest options.</li>
</ul>
<p>For other backwater food traditions, see our <a href="/blog/kerala-sadya-banana-leaf-feast-guide">sadya guide</a> and <a href="/blog/what-food-served-alleppey-houseboat">houseboat menu</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is toddy legal in Kerala?</h3>
<p>Its sale is licensed and regulated; the shops described here operate legally. Unlicensed sales don't.</p>

<h3>Can children come to a toddy shop?</h3>
<p>At the well-known shops used for their kitchens, families do eat; use your judgement on quieter, bar-like ones.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>See the villages the toddy comes from</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and cruise past the palms.</p>
`,
  },

  // 12 ───────────────────────────────────────────────────────────────────────
  {
    slug: "kerala-banana-varieties-guide",
    title: "Kerala's Bananas: A Guide to Nendran, Poovan and the Rest",
    excerpt:
      "Kerala grows a remarkable range of bananas, from the starchy nendran that becomes chips and fritters to the small sweet poovan. Here's how to tell them apart and eat them right.",
    coverImage: "/images/gallery/food-1.jpg",
    category: "food",
    tags: "Kerala bananas, nendran, poovan banana, pazham pori, banana chips Kerala, ethapazham, red banana Kerala",
    content: `
<p><em>${UPDATED}</em></p>
<p>Bananas are to Kerala what apples are to cooler countries: everyday, varied and taken for granted until you leave. The state grows dozens of varieties, each with its own use, and you'll meet most of them during a houseboat trip, in the welcome fruit basket, in the evening fritters, and in the shops of Alleppey town.</p>

<h2>The Ones Worth Knowing</h2>
<ul>
<li><strong>Nendran (ethapazham when ripe).</strong> Kerala's signature banana: long, thick and starchy. This is the banana that becomes banana chips and pazham pori, and the ripe version is steamed or eaten plain as a satisfying snack.</li>
<li><strong>Poovan.</strong> Small to medium, slim and sweet with a slight tang; the classic everyday table banana of the state.</li>
<li><strong>Red banana (chenkadali).</strong> Deep red skin, denser flesh, and a richer, almost berry-like sweetness. Often given to children and convalescents.</li>
<li><strong>Palayamkodan.</strong> Small, thin-skinned and fragrant; beloved locally for its sweetness.</li>
<li><strong>Robusta and grand naine.</strong> The larger commercial bananas you'd recognise anywhere, sold everywhere as well.</li>
<li><strong>Monthan and others.</strong> Cooking bananas with starchy flesh, used as a vegetable in curries rather than eaten raw.</li>
</ul>

<h2>How Kerala Cooks Them</h2>
<ul>
<li><strong>Pazham pori:</strong> ripe nendran dipped in a sweet batter and fried, the evening-tea classic.</li>
<li><strong>Chips:</strong> raw nendran sliced thin and fried in coconut oil, salted or spiced; Alleppey's signature souvenir snack.</li>
<li><strong>Steamed ethapazham:</strong> simply the ripe fruit cooked whole in its skin; simple and filling.</li>
<li><strong>In curries and payasam:</strong> raw banana in kaalan, ripe banana alongside sadya, banana in sweet dishes. Read our <a href="/blog/kerala-sadya-banana-leaf-feast-guide">sadya guide</a>.</li>
<li><strong>With puttu:</strong> sliced ripe banana beside breakfast puttu. See our <a href="/blog/kerala-breakfast-guide-houseboat-mornings">Kerala breakfast guide</a>.</li>
</ul>

<h2>Buying Them Well</h2>
<ul>
<li>Buy bananas fully ripe for eating now, greener for a day or two later; nendran travels well as a firmer fruit.</li>
<li>For chips, buy from a shop frying in batches, and ask that they be packed after cooling.</li>
<li>Small fruit stalls around Mullakkal temple, near our dock, sell all of these varieties. See our <a href="/blog/alleppey-shopping-souvenirs-guide">shopping guide</a>.</li>
<li>Carrying fruit home by air is usually fine within India; check import rules if you're flying abroad.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Which banana is used for Kerala chips?</h3>
<p>Nendran. Any packet that matters will say so.</p>

<h3>Are red bananas worth the higher price?</h3>
<p>For sweetness and texture, many people think so. Try one and decide.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Go to the source</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and eat your bananas where they grow.</p>
`,
  },

  // 13 ───────────────────────────────────────────────────────────────────────
  {
    slug: "duck-farming-kerala-backwaters",
    title: "Duck Farming on the Kerala Backwaters: The Flocks You'll See from the Boat",
    excerpt:
      "One of the strangest and loveliest sights on the Alleppey backwaters is a floating flock of ducks herded along the water by canoe. Here's why Kuttanad's ducks move with the harvest, and what duck means on a Kerala menu.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "culture",
    tags: "duck farming Kerala, Kuttanad ducks, backwater duck herding, duck roast Kerala, Vembanad duck flocks, houseboat sights",
    content: `
<p><em>${UPDATED}</em></p>
<p>Somewhere between two villages on a backwater cruise, the water ahead turns white. Hundreds of ducks are swimming in formation, driven along the canal by a man standing upright in a canoe, moving them like a shepherd moves sheep. It stops every first-time visitor mid-conversation, and it's not staged for tourists: it's one of the working traditions of Kuttanad.</p>

<h2>Why Ducks Farm Well Here</h2>
<ul>
<li><strong>Water everywhere.</strong> Ducks need shallow water to feed, and Kuttanad is a maze of it.</li>
<li><strong>They follow the harvest.</strong> After the paddy is cut, flocks are moved onto the stubble fields to glean spilled grain and pests; the manure feeds the next crop. Duck farming and rice farming grew up together.</li>
<li><strong>Eggs as much as meat.</strong> Duck eggs are a staple of village kitchens and small shops, boiled, curried and fried.</li>
</ul>
<p>For the farming system behind this, read our <a href="/blog/kuttanad-rice-bowl-kerala-guide">Kuttanad guide</a>.</p>

<h2>The Duck Herders</h2>
<p>Herders keep flocks numbering in the hundreds and live with them seasonally, moving along canals and leased fields, housing the birds on the banks at night. It's a hard, weather-dependent trade, and a shrinking one, but around Vembanad and Kuttanad you'll still see flocks on the move almost any cruising day. Keep the camera ready and the engine noise low. For other working scenes on the water, see our <a href="/blog/alleppey-houseboat-local-village-life-culture">village life guide</a>.</p>

<h2>Duck on the Kerala Menu</h2>
<p>Kerala's duck dishes are famous well beyond the backwaters:</p>
<ul>
<li><strong>Duck roast:</strong> a dark, peppery, coconut-heavy preparation, the signature dish.</li>
<li><strong>Duck moilee:</strong> duck simmered in coconut milk, gentler and aromatic.</li>
<li><strong>Duck curry with kappa:</strong> a classic pairing at toddy-shop kitchens. Read our <a href="/blog/toddy-shops-kerala-backwater-culture">toddy shop guide</a>.</li>
</ul>
<p>Meals on the houseboat are planned by the chef who cooks them; if a duck dish appeals, mention it when booking and we'll tell you what's possible for your dates. See the <a href="/blog/what-food-served-alleppey-houseboat">full menu guide</a>.</p>

<h2>Watching the Flocks Responsibly</h2>
<ul>
<li>Let the herder's canoe do the moving; never chase or feed the birds.</li>
<li>Keep noise down; startled flocks panic and scatter.</li>
<li>A photograph from a distance is fine; a close approach isn't.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Will I definitely see ducks on my cruise?</h3>
<p>Flocks move day to day, so nothing is guaranteed, but they're a regular sight in these channels.</p>

<h3>Why do the ducks follow the man in the canoe?</h3>
<p>Practice: the herder drives them slowly toward fresh feeding grounds, and the flock has learned to keep together.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Watch the backwaters work</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and see the flocks pass your deck.</p>
`,
  },

  // 14 ───────────────────────────────────────────────────────────────────────
  {
    slug: "vishu-kerala-new-year-houseboat-guide",
    title: "Vishu: Kerala's New Year, and Planning a Houseboat Trip Around It",
    excerpt:
      "Vishu in April brings the kani, the first thing you see on New Year's morning, and a festive sadya. Here's what the festival involves, and how to plan an Alleppey houseboat stay around it.",
    coverImage: "/images/gallery/blog-cover.jpg",
    category: "seasonal",
    tags: "Vishu Kerala, Kerala new year April, Vishu kani, Vishu kaineettam, Vishu sadya, houseboat Kerala April",
    content: `
<p><em>${UPDATED}</em></p>
<p>Kerala has two great festive moments in the year. Onam, the harvest festival, is the famous one. The other is Vishu, the Malayalam new year that falls in April, quieter in tone and loved at home. If your houseboat trip happens to land around Vishu, you arrive at a genuinely warm time to be in the state.</p>

<h2>What Vishu Is</h2>
<p>Vishu marks the first day of the Malayalam month of Medam, which usually corresponds to 14 or 15 April on the Western calendar; check the exact date each year, since it moves slightly. Across Kerala, families wake before dawn and walk, eyes closed, to see the kani: an arranged sight of plenty, meant to be the year's first impression and a good omen for it.</p>

<h2>The Vishu Kani</h2>
<p>The kani is assembled the night before:</p>
<ul>
<li><strong>Konna flowers:</strong> showers of bright yellow laburnum bloom across Kerala specifically for this season, and their colour is the heart of the arrangement.</li>
<li><strong>Fruit and grain:</strong> ripe fruits, coconut, cucumber, rice and coins, set before a mirror so the whole sight is doubled.</li>
<li><strong>A lamp</strong> lit at first light, with the deity or a krishna idol present in traditional homes.</li>
</ul>
<p>After the kani comes <strong>kaineettam</strong>, the elders' gift of coins to the younger ones, and then, in good families, a sadya. Read our <a href="/blog/kerala-sadya-banana-leaf-feast-guide">sadya guide</a> for what's on the leaf.</p>

<h2>Vishu and Your Houseboat Trip</h2>
<ul>
<li><strong>Timing:</strong> Vishu sits at the start of Kerala's hottest stretch, late April into May. Houseboats are easier to book than at Christmas, and the yellow konna trees flowering along the backwater banks are the season's unexpected bonus.</li>
<li><strong>Celebrating on board:</strong> if your stay falls over Vishu, tell us at booking; the crew's kitchen can lean festive for the day, and we can advise what's realistic to arrange.</li>
<li><strong>Watch for fireworks and temple drums</strong> in the villages you pass; new year is audible from the water.</li>
<li><strong>For the heat:</strong> choose a package with longer AC hours (see our <a href="/houseboat-packages">packages page</a>) and pack light cottons; read our guide to <a href="/blog/what-to-wear-alleppey-houseboat">what to wear</a>.</li>
</ul>
<p>For how April compares with other months, see our <a href="/blog/alleppey-weather-month-by-month">month-by-month weather guide</a> and <a href="/blog/alleppey-houseboat-summer-march-may-guide">summer season guide</a>.</p>

<h2>Other Times of Year</h2>
<p>If Vishu doesn't fit your dates, Onam is the bigger spectacle, and the boat race season that follows it is the loudest. Read our <a href="/blog/onam-houseboat-experience-alleppey">Onam guide</a> and <a href="/blog/kerala-snake-boat-race-calendar">boat race calendar</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Do houseboats run on Vishu?</h3>
<p>Yes; it's a working day on the backwaters as usual, with festive touches in the villages.</p>

<h3>Can we see a kani as guests?</h3>
<p>Kani is a family ritual, not a public event. If you're friendly with local hosts or staff, you may well be invited to look; otherwise the konna flowers everywhere are celebration enough.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Ring in the new year on the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> around Vishu.</p>
`,
  },

  // 15 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-crew-day-in-life",
    title: "A Day in the Life of a Houseboat Crew: Captain, Chef and Helper",
    excerpt:
      "Behind every Alleppey houseboat trip stands a three-person crew who steer, cook and care for the boat. Here's how their day unfolds alongside yours, and how to be a guest they remember fondly.",
    coverImage: "/images/gallery/kitchen-1.jpg",
    category: "experience",
    tags: "houseboat crew Kerala, houseboat captain, houseboat chef, crew day in life, Alleppey houseboat staff, thanking houseboat crew",
    content: `
<p><em>${UPDATED}</em></p>
<p>Guests meet the crew at the jetty, share three meals with them, and say goodbye the next morning, and often know little about how their day actually runs. Every Kalappura boat carries a crew of three: a captain, a chef and a helper. Their working day is longer than yours, and it starts before yours.</p>

<h2>Morning, Before Guests Wake</h2>
<p>Around first light the crew are already up, and much of the day's rhythm is set by the boat's fixed schedule: breakfast and check-out by 9 AM, then cleaning and restocking before the next party boards at noon. Between one trip's end and the next beginning sits the narrow working window in which the boat is scrubbed, provisions are bought in the market, and anything needing repair is seen to.</p>

<h2>Noon: Boarding and the Cruise</h2>
<ul>
<li><strong>The captain</strong> takes the boat out at 12 PM after check-in and welcome drinks, working the quieter channels of the route: the village stretches toward Kainakari and Kuppappuram, then open water at Vembanad and Punnamada, anchoring near Pallathuruthi by 5 PM. Houseboats never cruise after dark; night belongs to the anchor.</li>
<li><strong>The chef</strong> has cooked lunch by 1 PM and is already planning dinner through the afternoon, cooking in a small galley kitchen on board with the day's fresh market purchases.</li>
<li><strong>The helper</strong> serves meals, keeps the decks and rooms in order, and helps with lines when the boat docks and anchors.</li>
</ul>

<h2>Evening and Night</h2>
<p>After dinner the crew turn in early, because 5 AM starts again. Theirs is a life of nights spent aboard in the anchored boats, weeks of consecutive trips through the season, and families back home in the same villages you cruise past. For many crews, houseboating is a family trade in the way the old rice barges were.</p>

<h2>How to Be a Guest the Crew Remembers Kindly</h2>
<ul>
<li>Learn their names on day one; it changes the whole tone of the trip.</li>
<li>Keep the kitchen and the helm their territory; enjoy watching both from a respectful distance.</li>
<li>Tell the chef early what you'd like more or less of; requests made before the market run are the ones that can be met.</li>
<li>Watch the safety basics with them in mind: no leaning over the rails, no walking the boat at night without a torch.</li>
<li>Leave the boat as you found it; they board it again in three hours.</li>
<li>If the crew earned it, a tip at check-out is a normal, appreciated gesture. For sensible amounts and timing, read our <a href="/blog/alleppey-houseboat-tipping-crew-etiquette">tipping etiquette guide</a>.</li>
</ul>

<h2>The Food They Cook</h2>
<p>The chef's kitchen turns out four meals a day from local ingredients, from the welcome drink to the breakfast before check-out. Read our <a href="/blog/alleppey-houseboat-sample-food-menu-day">sample day of food</a> and the <a href="/blog/what-food-served-alleppey-houseboat">full menu guide</a>, and our <a href="/blog/kerala-cooking-class-alleppey-houseboat">cooking session guide</a> if you'd like to join in.</p>

<h2>Frequently Asked Questions</h2>
<h3>Does the crew sleep on board?</h3>
<p>Yes; the crew stays on the boat throughout your trip, in their own quarters.</p>

<h3>Can we help with anything on board?</h3>
<p>Asking is the best way: mostly the answer is to relax, but crews enjoy teaching a curry or explaining the route.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Meet the crew that runs the show</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and travel with the people who live on the water.</p>
`,
  },

  // 16 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-pre-wedding-photoshoot",
    title: "Pre-Wedding Photoshoot on an Alleppey Houseboat: A Planning Guide",
    excerpt:
      "Houseboats, misty lakes and golden-hour decks make a striking backdrop for pre-wedding photos. Here's how to plan a shoot on an Alleppey houseboat, from timing and outfits to permissions.",
    coverImage: "/images/gallery/sunset-1.jpg",
    category: "experience",
    tags: "pre-wedding photoshoot Kerala, houseboat photoshoot, Alleppey couple photoshoot, wedding photography backwaters, kasavu outfits, Kerala shoot locations",
    content: `
<p><em>${UPDATED}</em></p>
<p>Couples increasingly travel to Kerala for pre-wedding photo sessions, drawn by the same things guests come for: water everywhere, golden light, palms, and traditional boats that look like they were designed for the camera. A houseboat gives a shoot all of that, plus a place to change outfits and eat lunch. Here's how to make it work.</p>

<h2>Why a Houseboat Works for a Shoot</h2>
<ul>
<li><strong>A moving set of backdrops.</strong> In one booking you get a traditional wooden boat, a lake horizon, narrow palm-lined canals, paddy-field banks and village scenes.</li>
<li><strong>Golden hour arrives to you.</strong> The boat anchors around 5 PM, in time for the day's best light over open water.</li>
<li><strong>Misty mornings.</strong> Early mist over the water, before check-out, is the second magic window.</li>
<li><strong>Comfort logistics.</strong> Private rooms for outfit changes, and meals cooked on board for the team.</li>
</ul>
<p>For the general light and timing rules, read our <a href="/blog/alleppey-houseboat-photography-guide">houseboat photography guide</a>.</p>

<h2>Choosing the Booking</h2>
<ul>
<li><strong>Overnight or day cruise?</strong> An overnight stay gives you both sunset and misty morning, doubling your frames; a <a href="/day-cruise-houseboat-alleppey">day cruise</a> covers the cruise hours and sunset departure. Decide which matters more.</li>
<li><strong>Keep the boat private.</strong> All our boats are private bookings, so your set is exclusively yours.</li>
<li><strong>Tell us it's a shoot.</strong> Tell us when booking that a photographer will be working on board; we'll advise what we can arrange for your dates and route.</li>
<li><strong>Outfits that read well on water:</strong> Kerala's own kasavu off-white with gold borders photographs beautifully against dark wood and green water; a change into a deeper colour for the sunset frames gives contrast. Ideas in our <a href="/blog/alleppey-houseboat-honeymoon-decoration-ideas">decoration ideas guide</a> apply here too.</li>
</ul>

<h2>Timing the Day</h2>
<ul>
<li><strong>12 PM boarding:</strong> interior and deck portraits while the light is even.</li>
<li><strong>1:30–5 PM cruise:</strong> movement shots along the canals; village banks pass by at walking pace.</li>
<li><strong>Anchoring at 5 PM:</strong> sunset sequence on the open water.</li>
<li><strong>Next morning:</strong> mist frames until the 9 AM check-out.</li>
</ul>

<h2>Practical Notes</h2>
<ul>
<li><strong>Drones need clearance.</strong> Drone rules in India are strict near people and waterways; check current regulations and ask us first. Read our <a href="/blog/alleppey-houseboat-drone-photography-rules">drone rules guide</a>.</li>
<li><strong>Power on board is modest.</strong> Charge batteries in town beforehand. See our <a href="/blog/alleppey-houseboat-power-charging-electricity">power guide</a>.</li>
<li><strong>Keep the crew informed of your plan</strong>, especially anything involving lights, rails or the upper deck; they know what the boat allows safely.</li>
<li><strong>Safety beats the shot.</strong> No leaning over rails or standing on seats; the water is close in every frame already.</li>
<li><strong>Respect villagers:</strong> ask before pointing a long lens at homes and people. Read our <a href="/blog/alleppey-houseboat-what-not-to-do">etiquette guide</a>.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can the photographer stay on board?</h3>
<p>Guest numbers are limited by boat size; tell us your team's headcount at booking and we'll match you to the right boat.</p>

<h3>Is a houseboat shoot possible in monsoon?</h3>
<p>Yes, with rain covers; some couples specifically want the moody grey-green monsoon palette. Read our <a href="/blog/alleppey-houseboat-monsoon-photography">monsoon photography guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Book your backdrop</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> for the shoot, and let the backwaters do the styling.</p>
`,
  },

  // 17 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-gift-voucher-guide",
    title: "Gifting an Alleppey Houseboat Stay: How to Plan It Right",
    excerpt:
      "A night on the backwaters is a gift people remember for years. Here's how to arrange a houseboat stay as a gift, from booking on someone's behalf to keeping the surprise intact.",
    coverImage: "/images/gallery/dining-1.jpg",
    category: "tips",
    tags: "gift houseboat stay, gifting experiences, Alleppey houseboat gift, surprise booking houseboat, birthday gift Kerala, anniversary gift houseboat",
    content: `
<p><em>${UPDATED}</em></p>
<p>Clothes get folded away and gadgets get replaced, but a night drifting through Kerala's backwaters stays in someone's memory for decades. A houseboat stay is one of the best experiences you can give, and arranging it as a gift is straightforward if you keep a few details straight.</p>

<h2>Who It Suits</h2>
<ul>
<li><strong>Couples:</strong> anniversaries, honeymoons, and proposals all take well to the water. Read our <a href="/blog/alleppey-houseboat-anniversary-celebration">anniversary</a> and <a href="/blog/alleppey-houseboat-proposal-marriage">proposal</a> guides.</li>
<li><strong>Parents:</strong> a gentle, unhurried trip for a milestone birthday. See our <a href="/blog/alleppey-houseboat-senior-citizens">senior travellers guide</a>.</li>
<li><strong>Families:</strong> a 3 bedroom boat sleeps up to 9, so the gift can cover a whole household. See our <a href="/blog/alleppey-houseboat-group-booking-discount">group booking guide</a>.</li>
<li><strong>Friends:</strong> one shared cabin-free boat for a milestone birthday beats another dinner. Read the <a href="/blog/alleppey-houseboat-friends-group-trip">friends trip guide</a>.</li>
</ul>

<h2>How to Book on Someone's Behalf</h2>
<ul>
<li><strong>Book with their details, not yours.</strong> The reservation should carry the travellers' names and a mobile number reachable during the trip; use your own email and phone for coordination, and tell us it's a gift so we don't spoil it in calls.</li>
<li><strong>Check-in needs their ID.</strong> Guests board under the names on the booking, with identification, so make sure the travellers know at least that much, or arrange a handover moment that keeps the surprise only until boarding.</li>
<li><strong>Dates and flexibility:</strong> a fully fixed date is simplest. If you want the recipient to choose their own date, book around a season they're certain to travel, and note our free cancellation runs up to 7 days before check-in; see the full <a href="/cancellation-refund">cancellation policy</a>.</li>
<li><strong>Pay the advance from your side.</strong> A 20% advance confirms the booking, with the balance at the property; you can settle the balance for them too if you prefer. Details are on our <a href="/payment">payment page</a>.</li>
</ul>

<h2>Making the Gift Land Well</h2>
<ul>
<li><strong>Present the booking details</strong> — booking ID, dates, check-in time and what to pack — in a card. Our <a href="/blog/what-to-pack-alleppey-houseboat-trip">packing checklist</a> is a nice thing to print alongside it.</li>
<li><strong>Add-ons:</strong> a cake, decorations or a candlelit dinner on deck can be arranged with notice. Read our guides to <a href="/blog/alleppey-houseboat-anniversary-cake-surprise">cakes and surprises</a> and <a href="/blog/alleppey-houseboat-birthday-celebration">birthday celebrations</a>, and mention requests when booking.</li>
<li><strong>Time it generously:</strong> a trip landing the week after the occasion avoids travel stress on the day itself.</li>
<li><strong>Season matters for gifting:</strong> read our <a href="/blog/best-time-alleppey-houseboat">best time to visit guide</a> before fixing dates.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can the recipient change the dates?</h3>
<p>Changes are usually possible with notice, subject to availability; contact us as early as you can and we'll do our best.</p>

<h3>Do you sell printed gift vouchers?</h3>
<p>The simplest approach is to book the stay and present the confirmation yourself; ask us if you'd like help wording a gift note.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Give a night they'll never forget</h3>
<p><a href="/booking">Book an Alleppey houseboat</a> as the gift, and tell us the occasion.</p>
`,
  },

  // 18 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-content-creators-guide",
    title: "Alleppey Houseboats for Content Creators: Filming and Photographing Well",
    excerpt:
      "A private houseboat is a gift for filmmakers, vloggers and photographers — a full day of changing backdrops with nowhere for crowds to stand. Here's how to shoot it well and respectfully.",
    coverImage: "/images/gallery/deck-1.jpg",
    category: "tips",
    tags: "content creator Kerala, houseboat vlog, filming Alleppey backwaters, Instagram reels houseboat, travel videography Kerala, creator travel tips",
    content: `
<p><em>${UPDATED}</em></p>
<p>For anyone shooting travel content, the Alleppey backwaters are close to a cheat code. One private booking gives you a moving platform, a traditional wooden boat as your set, four meals' worth of food styling, golden-hour light on schedule, and a misty morning to close on — all without a single crowd in frame. The difference between a good shoot and a great one is in the planning.</p>

<h2>The Shot List That Works</h2>
<ul>
<li><strong>Boarding at noon:</strong> the jetty greeting, walking the plank, the welcome drink — the natural vlog opening.</li>
<li><strong>The boat in motion:</strong> the curved hull against palms and water from the front deck, shot during the 1:30 PM cruise.</li>
<li><strong>Village B-roll:</strong> canoe crossings, paddy banks, laundry ghats, duck flocks — the canal stretch delivers several looks an hour. Read our <a href="/blog/duck-farming-kerala-backwaters">duck farming guide</a> for one of the strangest.</li>
<li><strong>Food sequences:</strong> the chef's kitchen turns out plated Kerala meals twice a day; steam, banana leaf and steel tumbler read beautifully on camera. Read our <a href="/blog/kerala-sadya-banana-leaf-feast-guide">sadya guide</a>.</li>
<li><strong>Anchoring and sunset:</strong> the 5 PM anchor into golden hour over open water, the day's hero shot.</li>
<li><strong>Morning mist:</strong> before the 9 AM check-out, the softest frames of the trip.</li>
</ul>
<p>For light, timing and gear basics, start with our <a href="/blog/alleppey-houseboat-photography-guide">photography guide</a> and the <a href="/blog/alleppey-houseboat-instagram-photo-spots">Instagram spots guide</a>.</p>

<h2>Practical Realities on Board</h2>
<ul>
<li><strong>Power is modest.</strong> Plan batteries and charging around the boat's generator; bring spares. Read the <a href="/blog/alleppey-houseboat-power-charging-electricity">power guide</a>.</li>
<li><strong>Connectivity dips in the outer channels.</strong> Don't plan a live edit offshore. Read the <a href="/blog/alleppey-houseboat-wifi-mobile-connectivity">connectivity guide</a>.</li>
<li><strong>No cruising after dark.</strong> The boat anchors at 5 PM, so night scenes are camped, not cruised.</li>
<li><strong>Drones are regulated.</strong> Check current DGCA rules and ask us well before your trip. Read our <a href="/blog/alleppey-houseboat-drone-photography-rules">drone rules guide</a>.</li>
<li><strong>Book the whole boat.</strong> Every Kalappura booking is private, which means your frame is yours; choose a boat size to fit your team. See the <a href="/houseboat-packages">packages page</a>.</li>
</ul>

<h2>Shooting Respectfully</h2>
<ul>
<li><strong>Ask before filming villagers.</strong> Faces at ghats and jetties are people's daily lives, not set dressing. Read our <a href="/blog/alleppey-houseboat-what-not-to-do">etiquette guide</a>.</li>
<li><strong>Credit generously:</strong> tag the region, the crew if they're willing, and the boat by name; creators' credit travels far in small places.</li>
<li><strong>Leave nothing on the water:</strong> no launches of props, glitter, balloons or waste over the side.</li>
<li><strong>Follow crew instructions on deck and rails</strong>, however good the dangling-camera angle looks.</li>
</ul>

<h2>When to Come</h2>
<p>For the strongest colour palette, November to February; for moody monsoon greens, June to September, with covers for gear. Read our <a href="/blog/alleppey-houseboat-monsoon-photography">monsoon photography guide</a> and the <a href="/blog/best-time-alleppey-houseboat">best time to visit guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Can I film the crew?</h3>
<p>Ask them first; crews are generally proud of their boats and happy to appear, but it's their call.</p>

<h3>Can I run a drone from the deck?</h3>
<p>Only within current drone regulations and with our prior agreement. Read the drone guide linked above.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Book your set</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and shoot the day the way it actually happens.</p>
`,
  },

  // 19 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-nri-homecoming-guide",
    title: "An NRI's Guide to a Kerala Homecoming Trip with an Alleppey Houseboat",
    excerpt:
      "Coming home to Kerala for the holidays or a short leave? Here's how to fit a houseboat night into an NRI visit home — booking early, taking the whole family, and keeping it nostalgic.",
    coverImage: "/images/gallery/blog-cover.jpg",
    category: "travel",
    tags: "NRI Kerala trip, Malayali homecoming, houseboat for NRIs, Kerala visit home, NRIs from Gulf USA UK, family houseboat Kerala",
    content: `
<p><em>${UPDATED}</em></p>
<p>If you grew up in Kerala and live abroad, you already know the shape of a homecoming trip: a few packed weeks, endless relatives, and a mental list of things you must eat and see before flying out again. A night on a houseboat belongs on that list — it compresses the backwaters, the food and the slow evenings of a childhood Kerala visit into a single overnight, and it's something you can put the whole family on.</p>

<h2>Why It Works for a Homecoming</h2>
<ul>
<li><strong>One booking, whole family.</strong> Boats run from one bedroom up to three, sleeping up to 9 guests together, so parents, siblings and cousins share one private boat. See our <a href="/blog/alleppey-houseboat-group-booking-discount">group booking guide</a>.</li>
<li><strong>The food is the point.</strong> Fresh Kerala meals cooked on board, including the fish and breakfast dishes you've been describing to foreign colleagues for years. Read our <a href="/blog/what-food-served-alleppey-houseboat">menu guide</a> and <a href="/blog/kerala-breakfast-guide-houseboat-mornings">breakfast guide</a>.</li>
<li><strong>The boat itself is heritage.</strong> A kettuvallam, the rice barge your grandparents' generation loaded by hand, now with AC and a chef. Read the <a href="/blog/kettuvallam-history-how-houseboats-made">kettuvallam story</a>.</li>
<li><strong>It's quiet in the way only home is.</strong> No itinerary, no driving; the villages drift past. See our <a href="/blog/alleppey-houseboat-local-village-life-culture">village life guide</a> for what passes the window.</li>
</ul>

<h2>Timing It Inside a Short Trip</h2>
<ul>
<li><strong>Plan around peak NRI travel weeks.</strong> Christmas–New Year and the summer school holidays are exactly when everyone else is home too; those dates book out weeks ahead. Read our <a href="/blog/alleppey-houseboat-booking-timeline">how far ahead to book guide</a>.</li>
<li><strong>Easier windows:</strong> late January into February, or late August into September, combine thinner crowds with good weather or lush monsoon-green scenery. Read our <a href="/blog/best-time-alleppey-houseboat">best time guide</a>.</li>
<li><strong>One night is enough</strong> for most visits home; use a second for relatives. If you want more water, read our <a href="/blog/alleppey-houseboat-multi-night-stay-guide">multi-night guide</a>.</li>
<li><strong>Anchor it to the calendar:</strong> a trip home around Onam or Vishu adds a festival to the cruise. Read our <a href="/blog/vishu-kerala-new-year-houseboat-guide">Vishu guide</a> and <a href="/blog/onam-houseboat-experience-alleppey">Onam guide</a>.</li>
</ul>

<h2>Practical Booking Notes</h2>
<ul>
<li><strong>Book and pay from abroad directly:</strong> the site books with a 20% advance paid online and the balance at the property, with instant confirmation. See our <a href="/payment">payment page</a> and <a href="/booking">booking page</a>.</li>
<li><strong>Arrival logistics:</strong> most flights land at Cochin, roughly 85 km and 2–2.5 hours by road from our dock. Read our <a href="/blog/cochin-airport-to-alleppey-houseboat-transfer">airport transfer guide</a> and <a href="/blog/how-to-reach-alleppey-houseboat">how to reach guide</a>, and ask us about pickup.</li>
<li><strong>Weather-appropriate packing:</strong> travelling light from a cold country, remember Kerala's seasons run humid. Read <a href="/blog/what-to-wear-alleppey-houseboat">what to wear</a> and <a href="/blog/what-to-pack-alleppey-houseboat-trip">what to pack</a>.</li>
<li><strong>Country-specific tips:</strong> we also maintain guides for travellers from the <a href="/blog/kerala-travel-guide-gulf-uae-travellers">Gulf</a>, the <a href="/blog/kerala-travel-guide-usa-travelers">USA</a> and the <a href="/blog/kerala-travel-guide-uk-travellers">UK</a>.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can elderly parents manage a night on board?</h3>
<p>Usually yes, with sensible room placement and the crew's help boarding. Read our <a href="/blog/alleppey-houseboat-for-elderly-parents">elderly parents guide</a>.</p>

<h3>Is one night with relatives chaotic better spent apart?</h3>
<p>A houseboat is the rare family plan that isn't chaotic: private rooms, one deck, one chef, and nothing scheduled after 5 PM.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Come home to the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> for this trip back.</p>
`,
  },

  // 20 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-houseboat-summer-march-may-guide",
    title: "Alleppey Houseboat in Summer (March to May): What It's Really Like",
    excerpt:
      "March to May is Kerala's hottest stretch: lower crowds, mango season, longer AC hours and green backwaters. Here's an honest guide to a summer houseboat trip and how to stay comfortable.",
    coverImage: "/images/hero.jpg",
    category: "seasonal",
    tags: "Alleppey summer houseboat, Kerala in May, hot season backwaters, summer travel tips Kerala, AC houseboat, off season Alleppey",
    content: `
<p><em>${UPDATED}</em></p>
<p>Kerala's summer, from March through May, gets a mixed press: the heat is real, the humidity builds toward the June rains, and the brochures go quiet. But the season also has real advantages for a houseboat trip — easier availability, thinner crowds, mangoes, and a landscape still green from the dry-season harvest. Here's an honest account.</p>

<h2>The Weather, Honestly</h2>
<ul>
<li><strong>Days are hot and humid</strong>, with temperatures climbing through the period; the open lake can be glaring at midday, and the hottest stretch is late April into May.</li>
<li><strong>Mornings and evenings are pleasant</strong>, and the breeze on a moving deck is genuinely cooling; the discomfort is concentrated in the afternoons ashore.</li>
<li><strong>Scenery stays green</strong>, especially early in the season before the driest weeks, and the pre-monsoon showers from late April onward bring dramatic skies.</li>
<li>For month-by-month numbers, read our <a href="/blog/alleppey-weather-month-by-month">weather guide</a>.</li>
</ul>

<h2>Why Summer Still Works</h2>
<ul>
<li><strong>Availability and value.</strong> Boats are easier to book at short notice than in the November–February peak; read our <a href="/blog/alleppey-houseboat-off-season-value-guide">off-season value guide</a>.</li>
<li><strong>Crowds thin out.</strong> Quieter jetties, emptier lake horizons, unhurried villages.</li>
<li><strong>Mango season.</strong> The fruit arrives with the heat, and the markets around Mullakkal temple are full of it.</li>
<li><strong>Sunset skies.</strong> Pre-monsoon cloud builds some of the year's most dramatic sunset colours over the anchorage.</li>
</ul>

<h2>Staying Comfortable on Board</h2>
<ul>
<li><strong>Choose your package with AC hours in mind.</strong> Standard covers the bedroom overnight; Premium extends AC into the evening and morning; Semi Luxury runs it throughout the day. Compare on our <a href="/houseboat-packages">packages page</a>, and see the <a href="/blog/alleppey-houseboat-ac-timing-explained">AC timing explainer</a>.</li>
<li><strong>Follow the shade.</strong> The covered dining area and the shaded sides of the deck are comfortable even at noon; the open bow belongs to morning and evening.</li>
<li><strong>Drink water steadily</strong> — dehydration sneaks up in humidity — and keep ORS or electrolytes for children and elders.</li>
<li><strong>Dress for it:</strong> light cottons, a hat, sunglasses and sunscreen. Read <a href="/blog/what-to-wear-alleppey-houseboat">what to wear</a>.</li>
<li><strong>Protect devices</strong>, which dislike the heat as much as you do; read our <a href="/blog/alleppey-houseboat-power-charging-electricity">power guide</a>.</li>
<li><strong>Plan town sightseeing for morning or late afternoon</strong>, and the boat's shaded afternoon for rest. See our <a href="/blog/alleppey-tourism-places-near-houseboat">nearby attractions guide</a>.</li>
</ul>

<h2>Summer Festivals and Other Angles</h2>
<p>Vishu falls in April, adding new-year festivities to a summer visit; read our <a href="/blog/vishu-kerala-new-year-houseboat-guide">Vishu guide</a>. And if your dates flex, the monsoon that begins in June is a different, greener trip entirely; read our <a href="/blog/alleppey-houseboat-monsoon-vs-winter">monsoon vs winter comparison</a> and <a href="/blog/alleppey-houseboat-monsoon-experience">monsoon experience guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is summer too hot for a houseboat?</h3>
<p>Not with the right package and habits. Book longer AC hours, keep town outings to the morning and evening, and the cruise part of the day is breeze and shade.</p>

<h3>Are monsoon discounts available in summer?</h3>
<p>The lowest rates tend to come in the monsoon months; for what summer offers instead, read our <a href="/blog/alleppey-houseboat-off-season-value-guide">off-season value guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Take the quieter season</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> for a summer date and cruise the lake with room to breathe.</p>
`,
  },
];

async function seed() {
  console.log(`Publishing new blog batch 14 (${articles.length} articles)...`);
  for (const a of articles) {
    await prisma.blogPost.upsert({
      where: { slug: a.slug },
      update: {
        title: a.title, excerpt: a.excerpt, content: a.content,
        coverImage: a.coverImage, category: a.category, tags: a.tags,
        published: true, publishedAt: new Date(),
      },
      create: {
        ...a, author: "Kalappura Houseboats", published: true, publishedAt: new Date(),
      },
    });
    console.log(`  \u2713 ${a.title}`);
  }
  console.log(`Done! ${articles.length} articles published.`);
}
seed().catch(console.error).finally(() => prisma.$disconnect());
