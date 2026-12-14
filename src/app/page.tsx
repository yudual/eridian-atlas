import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";
import { SITE_NAME, SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "LOTM, Reverend Insanity & Dao of the Bizarre Atlas | MERIDIAN",
  },
  description:
    "Spoiler-safe visual lore atlas for Lord of the Mysteries (22 Pathways, 9 Sefirot), Reverend Insanity (Ranks 1–9, Ten Venerables), and Dao of the Bizarre Immortal (Simings, 3D Triple-World).",
  keywords: [
    "Lord of the Mysteries visual guide",
    "LOTM 22 pathways",
    "Tarot Club guide",
    "Reverend Insanity cultivation guide",
    "Fang Yuan",
    "Dao of the Bizarre Immortal",
    "Li Huowang",
    "Siming Baiyu Capital",
    "Chinese web fiction atlas",
  ],
  alternates: {
    canonical: "/",
  },
  ...buildSocialMeta({
    title: "LOTM, Reverend Insanity & Dao of the Bizarre Atlas | MERIDIAN",
    description:
      "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries, Reverend Insanity, and Dao of the Bizarre Immortal.",
    url: "/",
  }),
};

export default function GalleryHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Chinese Web Fiction Visual Atlas — MERIDIAN",
    url: SITE_URL,
    inLanguage: "en",
    description:
      "Interactive visual atlas and spoiler-safe lore diagrams for Lord of the Mysteries, Reverend Insanity, and Dao of the Bizarre Immortal.",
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
        "@type": "WebPage",
        name: "Dao of the Bizarre Immortal Siming Pantheon & Triple-World Atlas",
        url: `${SITE_URL}/novels/dao-of-the-bizarre-immortal`,
      },
      {
        "@type": "WebApplication",
        name: "Lord of the Mysteries Pathway Quiz (22 Pathways)",
        url: `${SITE_URL}/quiz/lotm-pathway`,
      },
      {
        "@type": "WebApplication",
        name: "Dao of the Bizarre Immortal: Da Nuo Fate Quiz",
        url: `${SITE_URL}/quiz/dao-bizarre`,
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
