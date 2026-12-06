import type { Metadata } from "next";
import { GuidesIndexContent } from "@/components/guides/GuidesIndexContent";
import { LORE_GUIDES } from "@/data/guides";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "LOTM & Reverend Insanity Deep Lore Guides",
  description:
    "Spoiler-safe reading guides, power-system tables, Tarot Club dossiers, and Ten Venerables breakdowns for Lord of the Mysteries and Reverend Insanity.",
  keywords: [
    "Lord of the Mysteries reading guide",
    "Acting Method explained",
    "Reverend Insanity power system explained",
    "Lord of the Mysteries vs Reverend Insanity",
    "LOTM Tarot Club members guide",
    "Reverend Insanity Ten Venerables",
  ],
  alternates: {
    canonical: "/guides",
  },
  ...buildSocialMeta({
    title: "LOTM & Reverend Insanity Deep Lore Guides | MERIDIAN",
    description:
      "Spoiler-safe reading companions and system breakdowns for Lord of the Mysteries and Reverend Insanity.",
    url: "/guides",
  }),
};

export default function GuidesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "MERIDIAN Lore Guides & Companion Essays",
      url: `${SITE_URL}/guides`,
      inLanguage: "en",
      description:
        "Original bilingual guides explaining the magic systems, pacing, and worldbuilding of Lord of the Mysteries and Reverend Insanity.",
      hasPart: LORE_GUIDES.map((guide) => ({
        "@type": "Article",
        headline: guide.enTitle,
        url: `${SITE_URL}/guides/${guide.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Gallery",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lore Guides",
          item: `${SITE_URL}/guides`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuidesIndexContent />
    </>
  );
}
