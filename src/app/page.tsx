import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";
import { SITE_NAME, SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Lord of the Mysteries & Reverend Insanity Atlas | MERIDIAN",
  },
  description:
    "Spoiler-safe visual lore atlas for Lord of the Mysteries (22 Pathways, 9 Sefirot, Tarot Club) and Reverend Insanity (Ranks 1–9, Ten Venerables, Five Regions).",
  keywords: [
    "Lord of the Mysteries visual guide",
    "LOTM 22 pathways",
    "Tarot Club guide",
    "Reverend Insanity cultivation guide",
    "Reverend Insanity ranks",
    "Fang Yuan",
    "Ten Venerables",
    "Chinese web fiction atlas",
  ],
  alternates: {
    canonical: "/",
  },
  ...buildSocialMeta({
    title: "Lord of the Mysteries & Reverend Insanity Atlas | MERIDIAN",
    description:
      "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries and Reverend Insanity.",
    url: "/",
  }),
};

export default function GalleryHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Lord of the Mysteries & Reverend Insanity Visual Atlas",
    url: SITE_URL,
    inLanguage: "en",
    description:
      "Interactive visual atlas and spoiler-safe lore diagrams for Lord of the Mysteries and Reverend Insanity.",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    hasPart: [
      {
        "@type": "CollectionPage",
        name: "All Exhibitions Directory — MERIDIAN Atlas",
        url: `${SITE_URL}/exhibitions`,
      },
      {
        "@type": "WebPage",
        name: "Lord of the Mysteries 22 Pathways & Sefirot Chart",
        url: `${SITE_URL}/novels/lord-of-the-mysteries`,
      },
      {
        "@type": "WebPage",
        name: "Reverend Insanity Ranks 1–9, Venerables & Map",
        url: `${SITE_URL}/novels/reverend-insanity`,
      },
      {
        "@type": "WebApplication",
        name: "Lord of the Mysteries Pathway Quiz (22 Pathways)",
        url: `${SITE_URL}/quiz/lotm-pathway`,
      },
      {
        "@type": "CollectionPage",
        name: "LOTM & Reverend Insanity Deep Lore Guides",
        url: `${SITE_URL}/guides`,
      },
      {
        "@type": "AboutPage",
        name: "About MERIDIAN Web Fiction Visual Atlas",
        url: `${SITE_URL}/about`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryShowcase />
    </>
  );
}
