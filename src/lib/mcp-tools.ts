// ============================================================================
// SHARED WEBMCP TOOL DEFINITIONS
// Single source of truth for the tools the site exposes, used by:
//   - src/components/WebMcpTools.tsx (browser WebMCP registration via
//     navigator.modelContext.registerTool())
//   - src/app/api/mcp/route.ts (HTTP endpoint for out-of-browser agents,
//     advertised by /.well-known/mcp/server-card.json)
// Tool payloads carry only facts already published on this site.
// ============================================================================

export type McpTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => unknown;
};

const SITE = "https://www.alleppeyhouseboat.online";

export const MCP_TOOLS: McpTool[] = [
  {
    name: "kalappura_houseboat_facts",
    description:
      "Verified business facts about Kalappura Houseboats & Tours in Alleppey (Alappuzha), Kerala: private boats, sizes, schedule, meals, payment and cancellation terms.",
    inputSchema: { type: "object", properties: {} },
    execute: () => ({
      business: "Kalappura Houseboats & Tours",
      location: "Alleppey (Alappuzha), Kerala, India",
      phone: "+91 98950 53528",
      boats: "Private kettuvallam houseboats (never shared): 1 bedroom up to 3 guests, 2 bedroom up to 6 guests, 3 bedroom up to 9 guests.",
      schedule: "Check-in 12:00 PM, cruise 1:30-5:00 PM, anchoring overnight from 5:00 PM, check-out 9:00 AM.",
      meals: "Lunch, evening tea and snacks, dinner and breakfast cooked fresh on board by the chef; vegetarian and Jain meals on request.",
      payment: "20% advance at booking, balance paid at the property.",
      cancellation: "Free cancellation up to 7 days before check-in.",
      moreInfo: `${SITE}/llms.txt`,
    }),
  },
  {
    name: "kalappura_houseboat_packages",
    description:
      "Current houseboat package tiers with per-room-per-night rates, AC hours, menu differences and cruise stops, plus GST and child pricing rules.",
    inputSchema: { type: "object", properties: {} },
    execute: () => ({
      currency: "INR",
      gst: "18% applicable on package rates",
      packages: [
        { name: "Standard", pricePerRoomPerNight: 15000, ac: "8:30 PM - 6:30 AM (bedroom only)", nonVegPerMeal: 1, cruiseStops: 5, welcomeDrink: "Lime juice" },
        { name: "Premium", pricePerRoomPerNight: 19000, ac: "5:30 PM - 7:30 AM (bedroom/hall)", nonVegPerMeal: 2, cruiseStops: 7, welcomeDrink: "Tender coconut" },
        { name: "Semi Luxury", pricePerRoomPerNight: 24000, ac: "Available all the time", nonVegPerMeal: 2, cruiseStops: 7, welcomeDrink: "Tender coconut" }
      ],
      children: "Under 5 free; ages 6-11 ₹1,000/night; extra bed ₹1,000/night.",
      details: `${SITE}/houseboat-packages`,
    }),
  },
  {
    name: "kalappura_site_pages",
    description:
      "Key page URLs on alleppeyhouseboat.online for booking, prices, packages, boat types, FAQs, policies and travel guides.",
    inputSchema: { type: "object", properties: {} },
    execute: () => ({
      home: `${SITE}/`,
      booking: `${SITE}/booking`,
      prices: `${SITE}/houseboat-prices`,
      packages: `${SITE}/houseboat-packages`,
      houseboats: `${SITE}/alleppey-houseboats`,
      luxury: `${SITE}/luxury-houseboats`,
      oneBedroomBoat: `${SITE}/rooms/suite-with-river-view`,
      twoBedroomBoat: `${SITE}/rooms/double-twin-room-lake-view`,
      threeBedroomBoat: `${SITE}/rooms/standard-cabin-on-boat`,
      howToReach: `${SITE}/how-to-reach`,
      faq: `${SITE}/faq`,
      cancellationPolicy: `${SITE}/cancellation-refund`,
      contact: `${SITE}/contact`,
      blog: `${SITE}/blog`,
      completeGuide: `${SITE}/blog/kerala-houseboat-guide`,
    }),
  },
];
