"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureUtmParams } from "@/lib/utm-tracking";
import { classifyMarketingLink, pageGroup } from "@/lib/marketing-intent";
import { trackEvent } from "@/components/GoogleAnalytics";

// A single delegated listener covers server-rendered links and dynamically
// rendered buttons expressed as anchors. Clicks are only intent signals.
export default function MarketingAttribution() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !pageGroup(pathname)) return;
    captureUtmParams();
    function onClick(event: MouseEvent) {
      if (event.button !== 0) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      const group = pageGroup(window.location.pathname);
      if (!href || !group) return;
      const action = classifyMarketingLink(href, window.location.href);
      if (action) trackEvent("booking_intent_click", { action, page_group: group });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return null;
}
