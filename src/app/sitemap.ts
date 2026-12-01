import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const BASE = "https://miaretailsolutions.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Blog postovi iz DB
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });

  const locales = ["me", "en", "sq"];

  const staticPaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/o-nama", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/kontakt", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/realizacije", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/pomoc-u-izboru", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/dizajn-enterijera", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/rjesenja/supermarketi", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/rjesenja/mesnice-ribarnice", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/rjesenja/horeca", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/rjesenja/pekare", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/rjesenja/apoteke-drogerije", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/proizvodi/rashladne-vitrine", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/frizideri-komore", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/checkout-kase", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/policni-sistemi", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/kolica-korpe", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/inox-kuhinja", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/proizvodi/usmjeravanje", changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  const staticPages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    staticPaths.map((p) => ({
      url: `${BASE}/${locale}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }))
  );

  const blogPages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    posts.map((post) => ({
      url: `${BASE}/${locale}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...blogPages];
}
