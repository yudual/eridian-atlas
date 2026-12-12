import type { Metadata } from "next";
import { LotmExhibitionShell } from "@/components/lotm/LotmExhibitionShell";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Lord of the Mysteries 22 Pathways & Sefirot Chart",
  description:
    "Spoiler-safe Lord of the Mysteries visual guide: all 22 Beyonder Pathways (Seq 9–0), 9 Sefirot, 5 Epochs stratigraphy, and Tarot Club dossiers.",
  keywords: [
    "Lord of the Mysteries pathways explained",
    "LOTM 22 pathways chart",
    "Sefirah Castle Tarot Club",
    "Klein Moretti Fool pathway",
    "Lord of the Mysteries spoiler free guide",
    "LOTM 9 Sefirot",
    "LOTM Acting Method",
    "LOTM 5 Epochs timeline",
    "Amon monocle LOTM",
    "Lord of the Mysteries Tarot Club members",
  ],
  alternates: {
    canonical: "/novels/lord-of-the-mysteries",
  },
  ...buildSocialMeta({
    title: "Lord of the Mysteries 22 Pathways & Sefirot Chart | MERIDIAN",
    description:
      "Explore all 22 Beyonder Pathways, neighboring pathway switching, 9 Sefirot, 5 Epochs, and the Tarot Club.",
    url: "/novels/lord-of-the-mysteries",
    image: "/images/art/lotm-hero.webp",
  }),
};

export default function LordOfTheMysteriesPage() {
  const pageUrl = `${SITE_URL}/novels/lord-of-the-mysteries`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Lord of the Mysteries — 22 Beyonder Pathways, 9 Sefirot & Tarot Club Visual Atlas",
      url: pageUrl,
      inLanguage: "en",
      description:
        "Interactive visual guide to Lord of the Mysteries' 22 Sequence Pathways, 9 Sefirot, Five Epochs history, and Tarot Club dossiers.",
      author: { "@type": "Organization", name: "MERIDIAN Atlas" },
      about: {
        "@type": "Book",
        name: "Lord of the Mysteries",
        alternateName: "Guimi Zhi Zhu",
        author: { "@type": "Person", name: "Cuttlefish That Loves Diving" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Gallery", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Exhibitions",
          item: `${SITE_URL}/exhibitions`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Lord of the Mysteries",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What are the 22 Beyonder Pathways in Lord of the Mysteries, and can Beyonders switch pathways?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Lord of the Mysteries features 22 Beyonder Pathways spanning Sequence 9 to Sequence 0, grouped under 9 Sefirot. Beyonders can only safely switch between neighboring pathways sharing the same Sefirah at high sequences (typically Sequence 4 Demigod or Sequence 2 Angel); switching across non-neighboring groups causes immediate loss of control.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Acting Method in Lord of the Mysteries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every Beyonder potion carries the lingering mental imprint of its previous owner. By embodying the essence of the Sequence's title (such as Seer, Clown, or Spectator), Beyonders digest the potion safely and advance without losing their sanity.",
          },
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
      <LotmExhibitionShell />
    </>
  );
}
