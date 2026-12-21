import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-config";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/careers",
    "/blog",
    "/security",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.7,
  }));

  const postRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
