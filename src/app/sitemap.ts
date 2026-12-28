import type { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

// ============================================================================
// SITEMAP FOR GOOGLE SEARCH CONSOLE
// Automatically generated for all public indexable pages
// Submit at: https://search.google.com/search-console > Sitemaps
// URL: https://www.alleppeyhouseboat.online/sitemap.xml
// ============================================================================

// Regenerate hourly so newly published blog posts appear without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.alleppeyhouseboat.online";

  // Pull every published blog post so each article is submitted to Google.
  // Wrapped in try/catch: if the DB is unreachable at build time, the static
  // routes below are still returned and the build never breaks.
  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
    });
    // Blog lastModified reflects the real database update time.
    blogEntries = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));
  } catch {
    blogEntries = [];
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    // Homepage - highest priority
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Booking page - high commercial intent
    {
      url: `${baseUrl}/booking`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Book-now marketing landing (ad traffic) & guest photos (social proof)
    {
      url: `${baseUrl}/book-now`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guest-photos`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    // Individual houseboat pages
    {
      url: `${baseUrl}/rooms/standard-cabin-on-boat`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/rooms/double-twin-room-lake-view`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/rooms/suite-with-river-view`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // SEO Landing Pages
    {
      url: `${baseUrl}/alleppey-houseboats`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/alleppey-backwaters`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/budget-houseboat-alleppey`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/houseboat-packages`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/houseboat-prices`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/houseboat-cost-calculator`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/luxury-houseboats`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/overnight-houseboat`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/day-cruise-houseboat-alleppey`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/honeymoon-houseboat-alleppey`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/group-booking`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Enquiry-focused pages for the new boat and proposed extended cruise.
    { url: `${baseUrl}/four-bedroom-houseboat`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/kochi-to-alleppey-cruise`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/international-travellers`, changeFrequency: "monthly", priority: 0.7 },
    // Blog
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // Long-tail SEO pages
    {
      url: `${baseUrl}/how-to-reach`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/alleppey-vs-kumarakom`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/vembanad-lake-houseboat`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/kuttanad-houseboat`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/kainakari-houseboat`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // Trust / info pages
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cancellation-refund`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/shipping`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [...staticRoutes, ...blogEntries];
}

