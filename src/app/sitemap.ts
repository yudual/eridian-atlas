import type { MetadataRoute } from "next";
import { NOVEL_CATALOG } from "@/data/catalog";
import { LORE_GUIDES } from "@/data/guides";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-06T00:00:00Z");

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/exhibitions`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/quiz/lotm-pathway`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...NOVEL_CATALOG.filter((n) => n.status === "live" && n.href).map(
      (novel) => ({
        url: `${SITE_URL}${novel.href}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      })
    ),
    {
      url: `${SITE_URL}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...LORE_GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: new Date(`${guide.updatedAt}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/copyright`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
