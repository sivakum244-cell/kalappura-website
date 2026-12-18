// ============================================================================
// NEW BLOG BATCH 13 — 10 articles (culture, food, places, experiences)
// Run: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/blog-batch-13-seed.ts
//
// NOTE — general, practical guidance only. Topics were checked against all
// 182 posts in the database so none repeat an existing article. Event dates,
// opening hours and entry rules are framed as "confirm before you go", and
// extras (cooking class, canoe trips, stops off our route) are framed as
// "ask us" rather than promised.
// ============================================================================

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const PILLAR = "/blog/kerala-houseboat-guide";
const UPDATED = "Last updated: November 2026";

const articles = [
  // 1 ────────────────────────────────────────────────────────────────────────
  {
    slug: "pathiramanal-island-vembanad-lake-guide",
    title: "Pathiramanal Island: A Visitor's Guide to Vembanad Lake's Bird Island",
    excerpt:
      "Pathiramanal is a small green island in the middle of Vembanad Lake, known for birds and quiet walking trails. Here's what it is, how to get there, and how it fits with an Alleppey houseboat trip.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "travel",
    tags: "Pathiramanal Island, Vembanad Lake island, Alleppey birdwatching, Muhamma, Kerala backwater islands, things to do Alleppey",
    content: `
<p><em>${UPDATED}</em></p>
<p>In the middle of Vembanad Lake, Kerala's largest lake, sits a small island covered in trees and birdsong. Pathiramanal has no houses and no roads, just walking paths, water channels, and a lot of birds. It's one of the quietest places you can visit around Alleppey.</p>

<h2>What Is Pathiramanal?</h2>
<p>Pathiramanal is a small island of about 10 acres, part of Muhamma panchayat in Alappuzha district. The name is often translated as "sand of midnight". Local legend says a young man dived into the lake to bathe and the water parted to raise the island in his place.</p>
<p>Today it's known mostly for its birds. The island's trees and marshy edges give shelter to resident and migratory species, which makes it popular with birdwatchers.</p>

<h2>What You Can See</h2>
<ul>
<li><strong>Birds:</strong> herons, egrets, cormorants, darters, and kingfishers are common. Migratory birds add to the numbers in the cooler months.</li>
<li><strong>Walking trails:</strong> a short path loops through the island's trees and past small ponds.</li>
<li><strong>Lake views:</strong> open views across Vembanad Lake in every direction.</li>
</ul>
<p>For a wider list of what lives on the backwaters, read our <a href="/blog/alleppey-backwater-wildlife-birdwatching">wildlife and birdwatching guide</a>.</p>

<h2>How to Get There</h2>
<p>The island can only be reached by boat. Visitors usually go from the Muhamma side, on the western shore of the lake, by motorboat or ferry. Entry rules, boat services, and visiting hours are set locally and can change, so check the current arrangements before you go.</p>

<h2>Pathiramanal and Your Houseboat Trip</h2>
<p>Pathiramanal is not part of our standard cruise route, which covers Kainakari, Kuppappuram, Vembanad Lake, Punnamada Lake, Meenappally, and Pallathuruthi. You'll see a lot of open Vembanad Lake from the houseboat, though. If you'd like to visit the island, the easiest plan is a separate trip from Muhamma on the day before or after your stay. <a href="/contact">Ask us</a> and we'll help you plan it.</p>
<p>See our <a href="/vembanad-lake-houseboat">Vembanad Lake houseboat page</a> for more on the lake itself.</p>

<h2>Tips for Visiting</h2>
<ul>
<li>Go early in the morning for the most bird activity and cooler weather.</li>
<li>Bring binoculars, water, and mosquito repellent.</li>
<li>Wear shoes you don't mind getting muddy, especially after rain.</li>
<li>Keep noise low and don't leave any litter on the island.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can a houseboat stop at Pathiramanal?</h3>
<p>Not on our standard route. Most visitors reach the island by a separate boat from the Muhamma side.</p>

<h3>When is the best time to visit?</h3>
<p>Early morning in the cooler months, roughly November to February, when migratory birds are around.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>See Vembanad Lake from the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and cruise Kerala's largest lake.</p>
`,
  },

  // 2 ────────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-venice-of-the-east-history",
    title: "Why Alleppey Is Called the 'Venice of the East': A Short History",
    excerpt:
      "Canals, bridges, a busy old port, and a lighthouse: here's how Alleppey grew into the 'Venice of the East', and where you can still see that history today.",
    coverImage: "/images/gallery/drone-1.jpg",
    category: "culture",
    tags: "Venice of the East, Alleppey history, Alappuzha history, Raja Kesavadas, Alleppey canals, Alleppey lighthouse, Alleppey pier",
    content: `
<p><em>${UPDATED}</em></p>
<p>Alleppey (Alappuzha) is often called the "Venice of the East". The nickname is commonly credited to Lord Curzon, a Viceroy of India, who is said to have been struck by the town's canals. Whoever said it first, it fits: Alleppey grew up around water, and it still runs on it.</p>

<h2>A Town Built Around Canals</h2>
<p>Alleppey's modern town was shaped in the late 18th century by Raja Kesavadas, the Dewan (chief minister) of the kingdom of Travancore. He developed Alleppey as a port and trading centre, and canals were dug through the town to carry goods between the backwaters and the sea coast.</p>
<p>Two main canals still run through the town centre, crossed by bridges, with boat jetties along the way. Much of the old trade moved by water on large rice barges called kettuvallams, the boats that later became today's houseboats. Our <a href="/blog/kettuvallam-history-how-houseboats-made">kettuvallam history guide</a> tells that part of the story.</p>

<h2>The Port, the Pier, and the Lighthouse</h2>
<p>In the 19th century, Alleppey was one of the busiest ports on the Malabar coast. Ships loaded pepper, coir, and other goods from a long pier stretching into the Arabian Sea. The remains of the old pier still stand at Alleppey Beach, and the lighthouse nearby has guided ships for well over a century.</p>
<p>As the port at Kochi grew, Alleppey's sea trade declined. The canals, though, stayed central to daily life.</p>

<h2>Coir: The Industry That Shaped the Town</h2>
<p>Alleppey became the heart of India's coir industry, making mats, rope, and carpets from coconut fibre. Read more in our <a href="/blog/alleppey-coir-industry-heritage">guide to Alleppey's coir heritage</a>.</p>

<h2>Where to See Alleppey's History Today</h2>
<ul>
<li><strong>The town canals and bridges</strong> in the centre, best seen on foot or by a short boat ride.</li>
<li><strong>Alleppey Lighthouse</strong>, about 2 km from our dock, with views over the town and coast.</li>
<li><strong>Alleppey Beach and the old pier</strong>, about 3 km from our dock.</li>
<li><strong>Mullakkal Rajarajeswari Temple</strong>, about 0.5 km from our dock, at the centre of the old market area.</li>
<li><strong>The backwaters themselves</strong>, where the old trade routes are now cruise routes.</li>
</ul>
<p>For more ideas, see our list of <a href="/blog/alleppey-tourism-places-near-houseboat">tourist places near your houseboat</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Alleppey really like Venice?</h3>
<p>Not in architecture, but in spirit. Both towns grew around canals and water transport. In Alleppey, the "canals" also stretch out into huge lakes and rural backwaters.</p>

<h3>Is Alleppey the same as Alappuzha?</h3>
<p>Yes. Alappuzha is the official name; Alleppey is the older English name that most travellers still use.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Cruise the old trade routes</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and see the Venice of the East from the water.</p>
`,
  },

  // 3 ────────────────────────────────────────────────────────────────────────
  {
    slug: "kerala-snake-boat-race-calendar",
    title: "Kerala Snake Boat Races Beyond Nehru Trophy: A Season Calendar",
    excerpt:
      "Nehru Trophy is the most famous, but it isn't the only boat race in Kerala. Here's a guide to Champakulam Moolam, Payippad, Aranmula, and the Champions Boat League, and when each one usually happens.",
    coverImage: "/images/gallery/drone-1.jpg",
    category: "seasonal",
    tags: "Kerala boat race calendar, Champakulam Moolam boat race, Payippad boat race, Aranmula boat race, Champions Boat League, snake boat race Kerala",
    content: `
<p><em>${UPDATED}</em></p>
<p>From June to the end of the year, villages around Alleppey and Kuttanad take turns hosting boat races. Long snake boats called <em>chundan vallams</em>, each rowed by around a hundred people, race to the beat of traditional boat songs. The Nehru Trophy on Punnamada Lake is the best known (see our <a href="/blog/nehru-trophy-boat-race-guide">Nehru Trophy guide</a>), but it's only one stop in the season.</p>

<h2>How the Dates Work</h2>
<p>Most traditional races are tied to the Malayalam calendar and temple festivals, so the date in the Western calendar moves each year. Always check the current year's dates with Kerala Tourism or local news before planning travel around a race.</p>

<h2>Champakulam Moolam Boat Race</h2>
<ul>
<li><strong>When:</strong> usually June or July, on the Moolam star day of the Malayalam month of Mithunam.</li>
<li><strong>Where:</strong> the Pamba river at Champakulam, in Kuttanad.</li>
<li><strong>Why it matters:</strong> it's generally considered the oldest snake boat race in Kerala and opens the season. It's linked to the history of the Ambalappuzha Sri Krishna Temple.</li>
</ul>

<h2>Nehru Trophy Boat Race</h2>
<ul>
<li><strong>When:</strong> traditionally the second Saturday of August.</li>
<li><strong>Where:</strong> Punnamada Lake, Alleppey.</li>
<li><strong>Why it matters:</strong> the biggest and most competitive race, with ticketed pavilions and huge crowds.</li>
</ul>

<h2>Payippad Jalotsavam</h2>
<ul>
<li><strong>When:</strong> around the Onam season, usually August or September, held over several days.</li>
<li><strong>Where:</strong> Payippad lake near Haripad, south of Alleppey.</li>
<li><strong>Why it matters:</strong> connected to the Subrahmanya Swamy temple at Haripad, with a strong festival atmosphere.</li>
</ul>

<h2>Aranmula Uthrattathi Vallamkali</h2>
<ul>
<li><strong>When:</strong> the Uthrattathi star day during the Onam period, usually August or September.</li>
<li><strong>Where:</strong> the Pamba river at Aranmula, in Pathanamthitta district.</li>
<li><strong>Why it matters:</strong> more ritual procession than race, connected to the Aranmula Parthasarathy Temple. The boats here, called <em>palliyodams</em>, are richly decorated.</li>
</ul>

<h2>Champions Boat League</h2>
<ul>
<li><strong>When:</strong> a series of races on weekends in the later part of the season, typically from August into November.</li>
<li><strong>Where:</strong> different backwater venues across Kerala.</li>
<li><strong>Why it matters:</strong> organised by Kerala Tourism in a league format, giving visitors more chances to catch a race.</li>
</ul>

<h2>Planning a Houseboat Stay Around a Race</h2>
<ul>
<li>Book early. Houseboats near a race venue fill up on race weekends.</li>
<li>Expect route changes. The racing stretch is closed to other boats on the day.</li>
<li>Watching from the banks or pavilions is usually best, then board the houseboat the day before or after.</li>
<li>Many races fall in the monsoon, so pack for rain. See our <a href="/blog/alleppey-houseboat-monsoon-packing-list">monsoon packing list</a>.</li>
</ul>
<p>Onam itself is a great time to visit. Read our <a href="/blog/onam-houseboat-experience-alleppey">Onam houseboat guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Which race is best for first-time visitors?</h3>
<p>Nehru Trophy has the best facilities and biggest spectacle. Champakulam and Payippad feel more local and traditional.</p>

<h3>Do I need tickets?</h3>
<p>Nehru Trophy sells pavilion tickets. Many village races can be watched free from the banks. Check the arrangements for each event.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Catch a race this season</h3>
<p><a href="/contact">Tell us your dates</a> and we'll help match your houseboat stay to the race calendar, or <a href="/booking">book directly</a>.</p>
`,
  },

  // 4 ────────────────────────────────────────────────────────────────────────
  {
    slug: "karimeen-pearl-spot-fish-kerala",
    title: "Karimeen: A Guide to Kerala's Famous Pearl Spot Fish",
    excerpt:
      "Karimeen, or pearl spot, is Kerala's state fish and the star of many houseboat meals. Learn what it is, the classic ways it's cooked, and how to make sure it's on your menu.",
    coverImage: "/images/gallery/food-1.jpg",
    category: "food",
    tags: "karimeen, pearl spot fish, karimeen pollichathu, karimeen fry, Kerala state fish, Alleppey seafood, houseboat food",
    content: `
<p><em>${UPDATED}</em></p>
<p>Ask anyone in Kerala what to eat on the backwaters and you'll hear one word: karimeen. This small, flat, silvery fish with rows of tiny pale spots is the region's best-loved delicacy, and many guests rate it the best meal of their houseboat trip.</p>

<h2>What Is Karimeen?</h2>
<p>Karimeen is the Malayalam name for the green chromide, known in English as <strong>pearl spot</strong> (<em>Etroplus suratensis</em>). It lives in the brackish water where rivers meet the sea, which makes the Alleppey and Kuttanad backwaters ideal for it. Kerala declared karimeen its official state fish in 2010.</p>
<p>The flesh is soft, mild, and slightly sweet, so it soaks up spice well without being overpowered.</p>

<h2>Classic Ways to Cook Karimeen</h2>
<h3>Karimeen Pollichathu</h3>
<p>The most famous preparation. The fish is marinated in a spicy masala of shallots, ginger, garlic, chilli, and tomato, wrapped in a banana leaf, and slow-cooked on a pan. The leaf keeps the fish moist and adds a gentle smoky aroma.</p>

<h3>Karimeen Fry</h3>
<p>The fish is coated in a red chilli and turmeric paste and shallow-fried until crisp. Simple and very popular with rice.</p>

<h3>Karimeen Moilee</h3>
<p>A milder dish where the fish is simmered in a light coconut milk gravy with green chilli and curry leaves. Good for anyone who prefers less heat.</p>

<h3>Karimeen Curry</h3>
<p>Cooked in a tangy sauce, often soured with kudampuli (Malabar tamarind), in the style of a classic Kerala fish curry.</p>

<h2>Karimeen on Your Houseboat</h2>
<p>Your chef cooks every meal on board, and fresh fish from the backwaters is a big part of the menu. Packages differ in how many non-veg items are served per meal: Standard includes one, while Premium and Semi Luxury include two, with premium seafood on Semi Luxury. Compare them on our <a href="/houseboat-packages">packages page</a>.</p>
<p>If karimeen is a must for you, mention it when you book and we'll tell you how it fits your package and the day's catch. Availability depends on what's fresh.</p>
<p>For the full menu, see our <a href="/blog/what-food-served-alleppey-houseboat">houseboat food guide</a> and <a href="/blog/alleppey-houseboat-sample-food-menu-day">sample day of food</a>.</p>

<h2>Tips for Eating Karimeen</h2>
<ul>
<li>Karimeen has small bones. Eat slowly and use your fingers, the Kerala way.</li>
<li>Ask for less spice if you're not used to Kerala chilli.</li>
<li>It goes best with Kerala matta rice or appam.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Is karimeen always available?</h3>
<p>It's common on the backwaters, but supply depends on the season and the catch. Ask when you book.</p>

<h3>What does karimeen taste like?</h3>
<p>Mild, soft, and slightly sweet, a little like a delicate freshwater fish, with the flavour mostly coming from the masala.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Taste the backwaters</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and ask for karimeen in your booking notes.</p>
`,
  },

  // 5 ────────────────────────────────────────────────────────────────────────
  {
    slug: "kerala-cooking-class-alleppey-houseboat",
    title: "Learn Kerala Cooking on an Alleppey Houseboat",
    excerpt:
      "Your houseboat has its own chef and kitchen, which makes it a great place to learn a few Kerala dishes. Here's what a cooking session can look like, what you might learn, and how to ask for one.",
    coverImage: "/images/gallery/kitchen-1.jpg",
    category: "experience",
    tags: "Kerala cooking class, houseboat cooking, learn Kerala recipes, Alleppey cooking class, Kerala fish curry, houseboat chef",
    content: `
<p><em>${UPDATED}</em></p>
<p>Every houseboat comes with a chef who cooks all your meals in a small kitchen on board. Many guests spend some of the cruise watching the chef at work, and some ask to join in. A relaxed cooking session is one of the best ways to bring a bit of Kerala home with you.</p>

<h2>How It Works</h2>
<p>A cooking session on a houseboat is informal. It's not a classroom; it's time in the kitchen with the chef while a real meal is being prepared. You'll see how ingredients are chopped, ground, and tempered, and you can help with a step or two. Cooking classes are among the activities we can arrange, so <a href="/contact">ask us</a> when you book and we'll explain what's possible for your date and package.</p>

<h2>Dishes You Might Learn</h2>
<ul>
<li><strong>Kerala fish curry</strong> (meen curry), soured with kudampuli and finished with coconut oil and curry leaves.</li>
<li><strong>Thoran</strong>, a quick stir-fry of chopped vegetables with grated coconut, mustard seeds, and curry leaves.</li>
<li><strong>Avial</strong>, mixed vegetables in a coconut and curd sauce.</li>
<li><strong>Sambar</strong>, a lentil and vegetable stew.</li>
<li><strong>Karimeen pollichathu</strong>, pearl spot fish cooked in a banana leaf. Read our <a href="/blog/karimeen-pearl-spot-fish-kerala">karimeen guide</a>.</li>
<li><strong>Pazham pori</strong>, banana fritters served with evening tea.</li>
</ul>

<h2>Kerala Cooking Basics You'll Pick Up</h2>
<ul>
<li><strong>Tempering:</strong> mustard seeds, dried red chilli, and curry leaves fried in hot coconut oil to start or finish a dish.</li>
<li><strong>Coconut three ways:</strong> grated, ground into paste, or pressed into milk.</li>
<li><strong>Souring:</strong> kudampuli (Malabar tamarind) for fish, tamarind or tomato for other curries.</li>
<li><strong>Spice blends:</strong> how turmeric, chilli, coriander, and pepper are balanced.</li>
</ul>

<h2>Tips for a Good Session</h2>
<ul>
<li>Ask in advance so the chef can plan the menu and timing.</li>
<li>The kitchen is small, so one or two guests at a time works best.</li>
<li>The afternoon cruise, before evening tea, is often a relaxed time to join in.</li>
<li>Take photos or notes of quantities; Kerala cooks rarely measure.</li>
<li>Children should watch from a safe distance; the crew handles the gas and hot oil.</li>
</ul>

<h2>Bring Kerala Home</h2>
<p>Most of the ingredients, like coconut oil, curry leaves, mustard seeds, and kudampuli, are easy to find in Indian shops abroad. You can buy fresh spices in Alleppey town before you leave; see our <a href="/blog/alleppey-shopping-souvenirs-guide">shopping guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is a cooking session included in the package?</h3>
<p>Ask us when you book. We'll confirm what we can arrange and whether there's any extra cost.</p>

<h3>Can I learn vegetarian dishes only?</h3>
<p>Yes. Kerala has a rich vegetarian kitchen. See our <a href="/blog/vegetarian-jain-food-alleppey-houseboat">vegetarian and Jain food guide</a>.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Cook with the backwaters as your view</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and mention a cooking session in your booking notes.</p>
`,
  },

  // 6 ────────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-canoe-kayak-canal-tour-guide",
    title: "Canoe and Kayak Tours in Alleppey: Exploring the Narrow Canals",
    excerpt:
      "Houseboats are too big for the smallest village canals. A canoe or kayak gets you there. Here's how these tours work, what you'll see, and how to pair one with your houseboat stay.",
    coverImage: "/images/gallery/river-1.jpg",
    category: "experience",
    tags: "Alleppey canoe tour, Alleppey kayaking, country boat Alleppey, narrow canals Kerala, village canal tour, backwater kayaking",
    content: `
<p><em>${UPDATED}</em></p>
<p>A houseboat gives you the big views: wide lakes, long canals, and sunsets over open water. But some of the most beautiful parts of the backwaters are canals only a few metres wide, where a houseboat can't fit. That's where a canoe or kayak comes in.</p>

<h2>Canoe, Country Boat, or Kayak?</h2>
<ul>
<li><strong>Canoe or country boat:</strong> a traditional wooden boat paddled or poled by a local boatman. You sit back and watch. Ideal for families, older travellers, and photographers.</li>
<li><strong>Kayak:</strong> you paddle yourself, usually with a guide leading the group. More active and closer to the water.</li>
<li><strong>Shikara:</strong> a covered motorboat for small groups. Faster, but noisier. Compare it with a houseboat in our <a href="/blog/alleppey-houseboat-vs-shikara-ride">houseboat vs shikara guide</a>.</li>
</ul>

<h2>What You'll See</h2>
<ul>
<li>Village homes right at the water's edge, with steps leading down to the canal.</li>
<li>People washing, fishing, and travelling by small boat.</li>
<li>Coconut palms arching over the water to form green tunnels.</li>
<li>Kingfishers, herons, and other birds at close range.</li>
<li>Paddy fields lying below the level of the canal. Read our <a href="/blog/kuttanad-rice-bowl-kerala-guide">Kuttanad guide</a> to learn why.</li>
</ul>

<h2>Best Time to Go</h2>
<p>Early morning is the best time: cool, calm, quiet, and good for birds. Late afternoon is the next best. Avoid the midday heat, especially from March to May. During heavy monsoon rain, tours may be shortened or cancelled for safety.</p>

<h2>Pairing a Canoe Trip With Your Houseboat</h2>
<p>Canoeing and kayaking are among the activities we can help arrange. Common options are:</p>
<ul>
<li>A morning canoe or kayak trip on the day you check in, before boarding at 12 PM.</li>
<li>A trip on the morning after your stay, following check-out at 9 AM.</li>
</ul>
<p><a href="/contact">Ask us</a> about timings and prices when you book, and we'll help fit it into your plan. For a full schedule idea, see our <a href="/blog/alleppey-houseboat-2-day-1-night-itinerary">2 day, 1 night itinerary</a>.</p>

<h2>Safety and Comfort Tips</h2>
<ul>
<li>Wear the life jacket provided, even if you swim well.</li>
<li>Wear a hat, sunscreen, and clothes that can get wet.</li>
<li>Keep phones and cameras in a dry bag.</li>
<li>Don't stand up or lean over the side in a canoe.</li>
<li>Ask before photographing people at their homes or bathing steps.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Do I need kayaking experience?</h3>
<p>No. Guided kayak tours on the calm canals are usually suitable for beginners. If you'd rather not paddle, choose a canoe with a boatman.</p>

<h3>Is a canoe tour suitable for children?</h3>
<p>Generally yes, with life jackets and an adult beside them. A canoe with a boatman is the easier choice for young children.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>See the backwaters big and small</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and ask us about adding a canoe trip.</p>
`,
  },

  // 7 ────────────────────────────────────────────────────────────────────────
  {
    slug: "marari-beach-and-alleppey-houseboat",
    title: "Marari Beach and an Alleppey Houseboat: Combining Beach and Backwaters",
    excerpt:
      "Marari Beach is a quiet stretch of sand just north of Alleppey. Here's how to combine a few days on the beach with an overnight houseboat cruise, and which order works best.",
    coverImage: "/images/gallery/sunset-1.jpg",
    category: "travel",
    tags: "Marari Beach, Mararikulam, Alleppey beach and backwaters, Kerala beach holiday, Marari to Alleppey, houseboat and beach itinerary",
    content: `
<p><em>${UPDATED}</em></p>
<p>Many travellers want both sides of Kerala: lazy days on a beach and a night on the backwaters. Marari Beach makes that easy. It's close to Alleppey town, so you can spend a few days on the sand and board a houseboat without long transfers.</p>

<h2>Where Is Marari Beach?</h2>
<p>Marari Beach is at Mararikulam, a fishing village on the coast north of Alleppey town. It's roughly a 30-minute drive from Alleppey, depending on traffic and where you stay. The beach is long, wide, and much quieter than the town beach, with fishing boats pulled up on the sand and coconut palms behind.</p>

<h2>What to Do at Marari</h2>
<ul>
<li>Walk the beach early in the morning and watch the fishermen bring in their catch.</li>
<li>Relax with a book; there's little nightlife, which is the point.</li>
<li>Cycle through the village lanes behind the beach.</li>
<li>Book an Ayurvedic treatment at a certified centre. See our <a href="/blog/ayurveda-and-houseboat-kerala-trip">Ayurveda and houseboat guide</a>.</li>
</ul>
<p>The sea on Kerala's coast can have strong currents, especially in the monsoon. Swim only where it's safe and follow local advice and warning flags.</p>

<h2>Which Order Works Best?</h2>
<h3>Beach First, Then Houseboat</h3>
<p>Spend two or three nights at Marari, then drive into Alleppey for a 12 PM houseboat check-in. This works well if you're arriving from a long flight and want to rest first.</p>

<h3>Houseboat First, Then Beach</h3>
<p>Board the houseboat on arrival day, check out at 9 AM, and head to Marari for the rest of your trip. This works well if you want to end with a few slow beach days before flying home from Kochi.</p>
<p>Either way, Cochin International Airport is about 85 km from our dock, roughly 2 to 2.5 hours by road. See <a href="/how-to-reach">how to reach us</a>.</p>

<h2>A Sample 4-Night Plan</h2>
<ul>
<li><strong>Night 1 to 3:</strong> Marari Beach. Rest, walk, swim where safe, and explore the village.</li>
<li><strong>Day 4:</strong> drive to Alleppey, board at 12 PM, cruise the backwaters, and anchor for sunset.</li>
<li><strong>Night 4:</strong> on the houseboat.</li>
<li><strong>Day 5:</strong> breakfast and check-out at 9 AM, then travel on.</li>
</ul>
<p>Planning a longer trip? See our <a href="/blog/kerala-7-day-itinerary">Kerala 7 day itinerary</a>.</p>

<h2>Best Time for Beach and Backwaters</h2>
<p>November to February is the most comfortable for both, with calmer seas and cooler evenings. The monsoon months make the backwaters lush but the sea rough. See our <a href="/blog/alleppey-weather-month-by-month">month-by-month weather guide</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Marari Beach better than Alleppey Beach?</h3>
<p>They're different. Alleppey Beach is in town, with the old pier and more people. Marari is quieter and better for a relaxing stay.</p>

<h3>Can you see the backwaters from Marari?</h3>
<p>Some village canals and small lagoons are nearby, but for the real backwater experience, you'll want the houseboat.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Add a night on the backwaters</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> to go with your beach stay.</p>
`,
  },

  // 8 ────────────────────────────────────────────────────────────────────────
  {
    slug: "ayurveda-and-houseboat-kerala-trip",
    title: "Ayurveda and a Houseboat: Planning a Relaxing Kerala Wellness Trip",
    excerpt:
      "Kerala is known worldwide for Ayurveda. Here's how to plan a trip that combines an Ayurveda programme with a quiet night on an Alleppey houseboat, and what to check before you book a centre.",
    coverImage: "/images/gallery/interior-1.jpg",
    category: "travel",
    tags: "Ayurveda Kerala, Kerala wellness trip, Ayurveda and houseboat, Green Leaf Ayurveda, Karkidakam, relaxing Kerala holiday",
    content: `
<p><em>${UPDATED}</em></p>
<p>Kerala has a long tradition of Ayurveda, India's traditional system of medicine, and many travellers come to the state for treatments and wellness programmes. A night on the backwaters fits naturally into that kind of trip. The pace is slow, the food is fresh, and there's nothing to do but rest.</p>
<p><em>This guide is general travel information, not medical advice. Talk to your doctor before starting any treatment, especially if you have a health condition or are pregnant.</em></p>

<h2>Choosing an Ayurveda Centre</h2>
<ul>
<li><strong>Look for certification.</strong> Kerala Tourism classifies Ayurveda centres under its Green Leaf and Olive Leaf schemes. Ask a centre about its classification.</li>
<li><strong>Qualified doctors.</strong> A proper programme starts with a consultation with a qualified Ayurvedic doctor.</li>
<li><strong>Clear programme details.</strong> Ask what's included, how long each treatment lasts, and the total cost.</li>
<li><strong>Realistic length.</strong> Short sessions like massages work for a few hours. Full programmes often run for one to three weeks.</li>
</ul>

<h2>When to Go</h2>
<p>Ayurveda is practised all year. Traditionally, the monsoon month of <strong>Karkidakam</strong> (roughly mid-July to mid-August) is considered a good time for treatments, because the cool, damp air is believed to help the body respond. The cooler, drier months of November to February are the most comfortable for travel in general. See our <a href="/blog/alleppey-houseboat-monsoon-vs-winter">monsoon vs winter guide</a>.</p>

<h2>Where the Houseboat Fits</h2>
<h3>Before a Programme</h3>
<p>A night on the houseboat is a gentle way to unwind after a long journey before starting treatment.</p>

<h3>After a Programme</h3>
<p>Many guests prefer the houseboat at the end, as a quiet transition back to normal life. Ask your doctor whether there are diet or activity guidelines to follow after treatment.</p>

<h3>Food on Board</h3>
<p>Our chef cooks every meal fresh on board, and can make dishes lighter, less spicy, low-oil, or vegetarian. If your Ayurvedic doctor has given you food guidelines, share them with us when you book. See our <a href="/blog/vegetarian-jain-food-alleppey-houseboat">vegetarian food guide</a> for the kind of dishes available.</p>

<h2>Making the Houseboat Restful</h2>
<ul>
<li>Choose a package with more AC hours if heat bothers you. Compare them on our <a href="/houseboat-packages">packages page</a>.</li>
<li>Put your phone away for the evening. See our <a href="/blog/alleppey-houseboat-digital-detox-getaway">digital detox guide</a>.</li>
<li>Spend the early morning on deck. It's the calmest part of the day.</li>
<li>Drink plenty of water and avoid heavy meals if you've just finished treatment.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Are Ayurvedic treatments available on the houseboat?</h3>
<p>No. Treatments should be done at a proper centre with qualified staff. The houseboat is for rest and quiet before or after.</p>

<h3>Can the chef follow an Ayurvedic diet?</h3>
<p>The chef can adjust spice, oil, and ingredients. Send us your doctor's guidelines when you book and we'll tell you what we can do.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Add a night of calm</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> to go with your wellness trip.</p>
`,
  },

  // 9 ────────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-coir-industry-heritage",
    title: "Alleppey's Coir Heritage: How Coconut Fibre Built a Town",
    excerpt:
      "Alleppey is the centre of India's coir industry. Here's how coconut husks become rope and mats, the history behind it, and where you can see coir being made on and around the backwaters.",
    coverImage: "/images/gallery/deck-1.jpg",
    category: "culture",
    tags: "Alleppey coir, coir industry Kerala, coconut fibre, coir mats, coir retting, Alappuzha heritage, Kerala handicrafts",
    content: `
<p><em>${UPDATED}</em></p>
<p>Look closely as your houseboat passes through the villages and you may see bundles of coconut husks soaking at the water's edge, or women spinning fibre into rope on their verandas. That's coir, the industry that shaped Alleppey for more than 150 years.</p>

<h2>What Is Coir?</h2>
<p>Coir is the tough natural fibre from the outer husk of the coconut. It's strong, resists salt water, and lasts a long time, which is why it's been used for ship ropes, mats, carpets, and mattresses for centuries. Traditional kettuvallam boats were even stitched together with coir rope. Read our <a href="/blog/kettuvallam-history-how-houseboats-made">kettuvallam history guide</a>.</p>

<h2>How Coir Is Made</h2>
<ol>
<li><strong>Retting:</strong> coconut husks are soaked in the brackish backwaters for several months to soften them. This is the step you're most likely to see from the houseboat.</li>
<li><strong>Beating:</strong> the softened husks are beaten to separate the fibres from the pith.</li>
<li><strong>Drying and cleaning:</strong> the fibre is dried in the sun and combed.</li>
<li><strong>Spinning:</strong> fibre is twisted into yarn, by hand or with simple wheels.</li>
<li><strong>Weaving:</strong> yarn is woven into mats, rugs, and matting on looms.</li>
</ol>

<h2>A Short History</h2>
<p>Alleppey's first coir factory is usually credited to James Darragh, a foreign trader, in the mid-19th century. Alleppey's port, its endless coconut palms, and its brackish backwaters made it a natural centre for the trade. Coir products were shipped from the town's pier to markets around the world. To learn more about the town's past, read our <a href="/blog/alleppey-venice-of-the-east-history">Venice of the East history guide</a>.</p>
<p>Today, Alleppey district remains one of India's most important coir centres, and many village families still earn part of their income from it.</p>

<h2>Where to See Coir Around Alleppey</h2>
<ul>
<li><strong>From the houseboat:</strong> watch for husks soaking at the canal edge and rope being spun outside village homes.</li>
<li><strong>Kalavoor:</strong> a short drive north of town, home to coir research institutions and a coir museum. Check opening times before you go.</li>
<li><strong>Shops in town:</strong> coir mats, rugs, and small souvenirs are sold around Alleppey. See our <a href="/blog/alleppey-shopping-souvenirs-guide">shopping guide</a>.</li>
<li><strong>A village walk:</strong> one of the activities we can help arrange, often including a look at local crafts. <a href="/contact">Ask us</a>.</li>
</ul>

<h2>Why It Matters for Visitors</h2>
<p>Buying coir products from local makers puts money directly into backwater communities. Coir is also a natural, biodegradable material, a good alternative to plastic doormats and rugs. See our <a href="/blog/alleppey-houseboat-sustainable-eco-travel">sustainable travel guide</a> for more ways to travel responsibly.</p>

<h2>Frequently Asked Questions</h2>
<h3>What is the smell near some canals?</h3>
<p>Retting coconut husks can give off a strong earthy smell. It's part of the traditional process and nothing to worry about.</p>

<h3>Can I carry coir mats home on a flight?</h3>
<p>Usually yes. Small mats roll up well. Check your airline's baggage rules and any import rules for plant-based products in your home country.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>See village crafts from the water</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and cruise through the coir villages.</p>
`,
  },

  // 10 ───────────────────────────────────────────────────────────────────────
  {
    slug: "alleppey-shopping-souvenirs-guide",
    title: "What to Buy in Alleppey: A Shopping and Souvenir Guide",
    excerpt:
      "From fresh spices and banana chips to coir mats and Kerala kasavu cloth, here's what to buy in Alleppey, where to look, and tips for packing it all home.",
    coverImage: "/images/gallery/interior-1.jpg",
    category: "tips",
    tags: "Alleppey shopping, Kerala souvenirs, what to buy in Kerala, Kerala spices, banana chips, kasavu saree, coir products",
    content: `
<p><em>${UPDATED}</em></p>
<p>A trip to Alleppey doesn't have to end empty-handed. The town has busy markets and small shops selling things you'll actually use at home, from spices to cloth to handmade coir. Here's what's worth buying and how to shop well.</p>

<h2>What to Buy</h2>
<h3>Spices</h3>
<p>Kerala has traded spices for centuries. Look for black pepper, green cardamom, cloves, cinnamon, nutmeg, and turmeric. Whole spices keep their flavour longer than ground ones and travel better.</p>

<h3>Banana Chips and Snacks</h3>
<p>Thin banana chips fried in coconut oil are Kerala's favourite snack. Also try <em>sharkara upperi</em>, banana pieces coated in jaggery. Buy fresh from a busy shop, where stock turns over quickly.</p>

<h3>Cashew Nuts</h3>
<p>Kerala is known for cashew processing, and plain, roasted, or spiced cashews make an easy gift.</p>

<h3>Coir Products</h3>
<p>Alleppey is the home of India's coir industry. Doormats, rugs, and small decorative pieces are sold around town. Read our <a href="/blog/alleppey-coir-industry-heritage">coir heritage guide</a>.</p>

<h3>Kasavu Cloth</h3>
<p>Kerala's traditional off-white cotton with a gold border, worn as the <em>kasavu</em> sari, <em>set-mundu</em>, or men's <em>mundu</em>. It's a lovely gift, especially around Onam.</p>

<h3>Coconut Oil and Kitchen Items</h3>
<p>Cold-pressed coconut oil, kudampuli (Malabar tamarind), and dried curry leaves let you cook Kerala dishes at home. See our <a href="/blog/kerala-cooking-class-alleppey-houseboat">cooking on a houseboat guide</a>.</p>

<h3>Handicrafts</h3>
<p>Small carved wooden models of houseboats and snake boats, brass lamps, and coconut-shell crafts are common souvenirs.</p>

<h2>Where to Shop</h2>
<ul>
<li><strong>Around Mullakkal Temple:</strong> the streets near the temple, about 0.5 km from our dock, are the town's main market area.</li>
<li><strong>Government emporiums:</strong> state-run handicraft and coir outlets offer fixed prices, useful if you don't like bargaining.</li>
<li><strong>Spice shops:</strong> look for busy shops with a quick turnover and sealed packets.</li>
</ul>
<p>For more ideas for your time in town, see our <a href="/blog/things-to-do-alleppey-besides-houseboat">things to do in Alleppey guide</a>.</p>

<h2>Shopping Tips</h2>
<ul>
<li>Prices in small shops can be negotiable; be friendly and fair.</li>
<li>Carry some cash. Many small shops prefer UPI or cash over cards.</li>
<li>Shop on the day before or after your houseboat stay. There are no shops on the cruise.</li>
<li>Avoid products made from protected wildlife, such as shells or coral.</li>
</ul>

<h2>Packing It Home</h2>
<ul>
<li>Keep spices in sealed packets inside a zip bag to contain the smell.</li>
<li>Pack liquids like coconut oil in checked baggage and wrap them well.</li>
<li>Check your home country's rules on bringing in food, seeds, and plant products. Declare them if required.</li>
<li>Leave room in your bag. Our <a href="/blog/what-to-pack-alleppey-houseboat-trip">packing checklist</a> helps you travel light.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>Can I shop during the houseboat cruise?</h3>
<p>Not really. The cruise goes through villages and lakes, so shop in town before check-in at 12 PM or after check-out at 9 AM.</p>

<h3>What's the best souvenir from Alleppey?</h3>
<p>Whole Kerala spices are the most popular, followed by banana chips and a small coir mat.</p>

<p>For everything else about planning your trip, read our full <a href="${PILLAR}">Kerala Houseboat Guide</a>.</p>

<h3>Plan your Alleppey trip</h3>
<p><a href="/booking">Book your Alleppey houseboat</a> and leave time to explore the town.</p>
`,
  },
];

async function seed() {
  console.log(`Publishing new blog batch 13 (${articles.length} articles)...`);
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
