// Classify public CTA destinations without returning any message, phone number,
// query string, personal details or booking identifier.
export type MarketingAction = "whatsapp" | "phone" | "email" | "directions" | "booking" | "browse_boats" | "four_bedroom" | "extended_cruise";

export function pageGroup(pathname: string): string | null {
  const path = pathname.replace(/\/$/, "") || "/";
  if (/^\/(admin|api|payment|login|auth)(\/|$)/.test(path) || path.startsWith("/booking/")) return null;
  if (path === "/") return "home";
  if (path === "/booking" || path === "/book-now") return "booking";
  if (path === "/four-bedroom-houseboat") return "four_bedroom";
  if (path === "/kochi-to-alleppey-cruise") return "extended_cruise";
  if (path === "/international-travellers") return "international";
  if (path === "/contact" || path === "/how-to-reach") return "contact";
  if (path.startsWith("/rooms/")) return "room";
  if (path.startsWith("/blog")) return "blog";
  return "other_public";
}

export function classifyMarketingLink(href: string, currentUrl: string): MarketingAction | null {
  try {
    const url = new URL(href, currentUrl);
    const source = new URL(currentUrl);
    if (url.protocol === "tel:") return "phone";
    if (url.protocol === "mailto:") return "email";
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (["wa.me", "api.whatsapp.com", "web.whatsapp.com", "www.whatsapp.com"].includes(url.hostname)) return "whatsapp";
    if (url.hostname === "maps.google.com" || url.hostname === "maps.app.goo.gl" || (url.hostname === "www.google.com" && url.pathname.startsWith("/maps"))) return "directions";
    if (url.origin !== source.origin) return null;
    if (url.pathname === "/booking" || url.pathname === "/book-now") {
      if (source.pathname !== url.pathname || source.search !== url.search) return "booking";
    }
    if (url.pathname === "/" && url.hash === "#rooms") return "browse_boats";
    if (url.pathname === "/alleppey-houseboats") return "browse_boats";
    if (url.pathname === "/four-bedroom-houseboat") return "four_bedroom";
    if (url.pathname === "/kochi-to-alleppey-cruise") return "extended_cruise";
    return null;
  } catch {
    return null;
  }
}
