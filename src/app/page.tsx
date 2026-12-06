import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";
import { SITE_NAME, SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
  description:
    "Explore Lord of the Mysteries' 22 Beyonder Pathways, 9 Sefirot, and Tarot Club alongside Reverend Insanity's 9 Gu Ranks, Ten Venerables, Five Regions, and Fang Yuan's 500-year chronicle—interactive and spoiler-safe.",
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
    title:
      "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
    description:
      "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries and Reverend Insanity.",
    url: "/",
  }),
};

export default function GalleryHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
    url: SITE_URL,
    inLanguage: ["en", "zh-CN"],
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
        name: "Lord of the Mysteries — 22 Beyonder Pathways, 9 Sefirot & Tarot Club Atlas",
        url: `${SITE_URL}/novels/lord-of-the-mysteries`,
      },
      {
        "@type": "WebPage",
        name: "Reverend Insanity — Ranks 1–9 Gu, Ten Venerables & Five Regions Atlas",
        url: `${SITE_URL}/novels/reverend-insanity`,
      },
      {
        "@type": "CollectionPage",
        name: "MERIDIAN Lore Guides & Companion Essays",
        url: `${SITE_URL}/guides`,
      },
      {
        "@type": "AboutPage",
        name: "About MERIDIAN Atlas",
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
