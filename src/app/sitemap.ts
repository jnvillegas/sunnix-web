import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const SITE_URL = "https://sunnixsoft.com";

const SOLUTION_SLUGS = [
  "sunnix-erp",
  "sunnix-efact",
  "sunnix-rrhh",
  "sunnix-crm",
  "sunnix-bi",
  "sunnix-ai",
  "sunnix-web",
  "sunnix-account",
  "sunnix-meli",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getAllPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const solutionRoutes: MetadataRoute.Sitemap = SOLUTION_SLUGS.map((slug) => ({
    url: `${SITE_URL}/soluciones/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...solutionRoutes, ...blogRoutes];
}
