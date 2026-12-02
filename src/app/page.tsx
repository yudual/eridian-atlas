import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";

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
  openGraph: {
    title: "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
    description:
      "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries and Reverend Insanity.",
    url: "/",
  },
  twitter: {
    title: "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
    description:
      "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries and Reverend Insanity.",
  },
};

export default function GalleryHomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yudual.net";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MERIDIAN — Lord of the Mysteries & Reverend Insanity Visual Atlas",
    url: siteUrl,
    inLanguage: ["en", "zh-CN"],
    description:
      "Interactive visual atlas and spoiler-safe lore diagrams for Lord of the Mysteries and Reverend Insanity.",
    hasPart: [
      {
        "@type": "WebPage",
        name: "Lord of the Mysteries — 22 Beyonder Pathways, 9 Sefirot & Tarot Club Atlas",
        url: `${siteUrl}/novels/lord-of-the-mysteries`,
      },
      {
        "@type": "WebPage",
        name: "Reverend Insanity — Ranks 1–9 Gu, Ten Venerables & Five Regions Atlas",
        url: `${siteUrl}/novels/reverend-insanity`,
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
