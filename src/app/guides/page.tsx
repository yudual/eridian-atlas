import type { Metadata } from "next";
import { GuidesIndexContent } from "@/components/guides/GuidesIndexContent";
import { LORE_GUIDES } from "@/data/guides";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chinese Web Fiction Lore Guides & Deep Analyses",
  description:
    "Spoiler-safe reading guides, power-system tables, folk-horror breakdowns, and cultivation glossaries for Lord of the Mysteries, Reverend Insanity, and Dao of the Bizarre Immortal.",
  keywords: [
    "Lord of the Mysteries reading guide",
    "Acting Method explained",
    "Reverend Insanity power system explained",
    "Dao of the Bizarre Immortal guide",
    "Chinese webnovel cultivation glossary",
    "LOTM Tarot Club members guide",
    "Reverend Insanity Ten Venerables",
  ],
  alternates: {
    canonical: "/guides",
  },
  ...buildSocialMeta({
    title: "Chinese Web Fiction Lore Guides & Deep Analyses | MERIDIAN",
    description:
      "Spoiler-safe reading companions, system breakdowns, and cultivation glossaries for Lord of the Mysteries, Reverend Insanity, and Dao of the Bizarre Immortal.",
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
        "Original bilingual guides explaining the magic systems, pacing, folkloric roots, and worldbuilding of Lord of the Mysteries, Reverend Insanity, and Dao of the Bizarre Immortal.",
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
