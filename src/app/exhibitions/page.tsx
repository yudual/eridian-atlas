import type { Metadata } from "next";
import { ExhibitionsDirectoryContent } from "@/components/exhibitions/ExhibitionsDirectoryContent";
import { NOVEL_CATALOG } from "@/data/catalog";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "All Exhibitions Directory — Chinese Web Fiction Visual Atlases",
  description:
    "Browse MERIDIAN Atlas's complete directory of interactive web fiction exhibitions, filterable by genre, completion status, and power system.",
  keywords: [
    "Chinese web fiction visual atlas",
    "Lord of the Mysteries interactive guide",
    "Reverend Insanity cultivation atlas",
    "webnovel lore directory",
  ],
  alternates: {
    canonical: "/exhibitions",
  },
  ...buildSocialMeta({
    title: "All Exhibitions Directory | MERIDIAN Atlas",
    description:
      "Search and filter all live and upcoming interactive worldbuilding exhibitions on MERIDIAN Atlas.",
    url: "/exhibitions",
  }),
};

export default function ExhibitionsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "All Exhibitions Directory — MERIDIAN Atlas",
      url: `${SITE_URL}/exhibitions`,
      inLanguage: ["en", "zh-CN"],
      description:
        "Complete searchable catalog of live and upcoming Chinese web fiction visual atlases on MERIDIAN.",
      hasPart: NOVEL_CATALOG.filter((n) => n.href).map((novel) => ({
        "@type": "WebPage",
        name: `${novel.title} Visual Atlas`,
        url: `${SITE_URL}${novel.href}`,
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
          name: "Exhibitions Directory",
          item: `${SITE_URL}/exhibitions`,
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
      <ExhibitionsDirectoryContent />
    </>
  );
}
