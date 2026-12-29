import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ============================================================================
// MIDDLEWARE
// 1. Redirect vercel.app / bare-domain URLs to the canonical www host
//    (prevents duplicate content and canonical confusion).
// 2. Agent-readiness on the homepage:
//    - Content negotiation: requests whose Accept header prefers
//      text/markdown receive a compact Markdown representation of the site
//      instead of HTML (large token-cost saving for AI agents).
//    - RFC 8288 Link headers advertise llms.txt and the MCP server card on
//      the homepage response so agents can discover both resources.
// ============================================================================

const PREFERRED_HOST = "www.alleppeyhouseboat.online";
const APEX_DOMAIN = "alleppeyhouseboat.online";

// Resources advertised via Link headers for agent discovery.
const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/markdown", ' +
  '</llms-full.txt>; rel="alternate"; type="text/plain", ' +
  '</.well-known/mcp/server-card.json>; rel="service-meta"';

// Compact Markdown representation of the homepage served to agents that ask
// for text/markdown. Facts mirror the site's published llms.txt.
const HOMEPAGE_MARKDOWN = `# Kalappura Houseboats & Tours

> Private luxury houseboats in Alleppey (Alappuzha), Kerala — traditional kettuvallam boats with AC bedrooms, private bathrooms, all meals cooked on board, and overnight backwater cruises through Vembanad Lake.

Kalappura Houseboats & Tours operates private houseboat stays on the backwaters of Alleppey (Alappuzha), Kerala. Boats are booked whole, never shared: 1 bedroom (up to 3 guests), 2 bedroom (up to 6 guests), 3 bedroom (up to 9 guests).

## Packages (per room per night, 18% GST applicable)
- Standard: ₹15,000 — AC 8:30 PM–6:30 AM (bedroom), 1 non-veg item per meal, 5-stop cruise
- Premium: ₹19,000 — AC 5:30 PM–7:30 AM, 2 non-veg items per meal, 7-stop cruise
- Semi Luxury: ₹24,000 — AC available all the time, premium menu, 7-stop cruise

Children under 5 stay free; ages 6–11 and extra beds are ₹1,000/night.

## Schedule
Check-in 12:00 PM with welcome drinks, lunch 1:00 PM, backwater cruise 1:30–5:00 PM, evening anchoring with tea and snacks at 5:00 PM, dinner 7:30–8:30 PM, breakfast and check-out 9:00 AM. Houseboats anchor overnight and do not cruise after dark.

## Included
All four meals, AC bedrooms, private bathrooms with hot water, crew of captain, chef and helper, cruise through Vembanad Lake and village canals, free parking at the dock, free cancellation up to 7 days before check-in. Payment: 20% advance, balance at the property.

## Contact
Phone/WhatsApp: +91 98950 53528 — info@kalappurahouseboats.com — Mullackal Ward, Iron Bridge P.O, Thirumala East Gate Road, Alleppey, Kerala 688011, India.

## Key links
- [Book a houseboat](https://www.alleppeyhouseboat.online/booking)
- [Houseboat prices](https://www.alleppeyhouseboat.online/houseboat-prices)
- [Packages compared](https://www.alleppeyhouseboat.online/houseboat-packages)
- [All houseboats](https://www.alleppeyhouseboat.online/alleppey-houseboats)
- [1 bedroom boat](https://www.alleppeyhouseboat.online/rooms/suite-with-river-view) · [2 bedroom boat](https://www.alleppeyhouseboat.online/rooms/double-twin-room-lake-view) · [3 bedroom boat](https://www.alleppeyhouseboat.online/rooms/standard-cabin-on-boat)
- [How to reach us](https://www.alleppeyhouseboat.online/how-to-reach)
- [FAQ](https://www.alleppeyhouseboat.online/faq) · [Cancellation policy](https://www.alleppeyhouseboat.online/cancellation-refund) · [Contact](https://www.alleppeyhouseboat.online/contact)
- [Blog](https://www.alleppeyhouseboat.online/blog) · [Kerala Houseboat Guide](https://www.alleppeyhouseboat.online/blog/kerala-houseboat-guide)
- Full machine-readable facts: [llms.txt](https://www.alleppeyhouseboat.online/llms.txt)
`;

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase();

  // Never redirect localhost / dev hosts.
  if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    return handleAgentContent(request);
  }
  // TEST ONLY - DO NOT MERGE
  if (host.includes("vercel.app") && request.nextUrl.pathname === "/") {
    const response = handleAgentContent(request);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  
  // 1) vercel.app preview URLs → canonical host
  if (host.includes("vercel.app")) {
    const url = request.nextUrl.clone();
    url.host = PREFERRED_HOST;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  // 2) Bare apex / any non-www variant of the custom domain → www variant
  if (host === APEX_DOMAIN || (host.endsWith(APEX_DOMAIN) && host !== PREFERRED_HOST)) {
    const url = request.nextUrl.clone();
    url.host = PREFERRED_HOST;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return handleAgentContent(request);
}

// Agent-readiness: homepage Markdown negotiation + Link header advertising.
function handleAgentContent(request: NextRequest): NextResponse {
  const isHomepage =
    request.nextUrl.pathname === "/" || request.nextUrl.pathname === "/index";

  if (!isHomepage) {
    return NextResponse.next();
  }

  const accept = (request.headers.get("accept") || "").toLowerCase();

  // Serve the Markdown representation when an agent asks for it.
  if (accept.includes("text/markdown")) {
    return new NextResponse(HOMEPAGE_MARKDOWN, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        Link: LINK_HEADER,
      },
    });
  }

  // Otherwise serve the HTML page, but advertise agent resources via Link.
  const response = NextResponse.next();
  response.headers.set("Link", LINK_HEADER);
  return response;
}

// Only run middleware on public pages (not API routes or static files)
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon.ico).*)",
  ],
};
