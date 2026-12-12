import type { Metadata } from "next";
import { LotmQuizPageContent } from "@/components/quiz/LotmQuizPageContent";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Lord of the Mysteries Pathway Quiz (22 Pathways)",
  description:
    "Take a spoiler-free Lord of the Mysteries Beyonder Pathway quiz: discover your Sequence 9 potion affinity across Fool, Error, Door, Visionary, and more.",
  keywords: [
    "Lord of the Mysteries pathway quiz",
    "LOTM Beyonder quiz",
    "which Beyonder pathway am I",
    "Lord of the Mysteries Sequence 9 quiz",
    "LOTM 22 pathways personality test",
  ],
  alternates: {
    canonical: "/quiz/lotm-pathway",
  },
  ...buildSocialMeta({
    title: "Lord of the Mysteries Pathway Quiz (22 Pathways) | MERIDIAN",
    description:
      "Answer four spoiler-free Backlund scenarios to discover your Sequence 9 Beyonder Pathway affinity in Lord of the Mysteries.",
    url: "/quiz/lotm-pathway",
    image: "/images/art/lotm-hero.webp",
  }),
};

export default function LotmPathwayQuizPage() {
  const pageUrl = `${SITE_URL}/quiz/lotm-pathway`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Lord of the Mysteries Pathway Quiz",
      url: pageUrl,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Any",
      inLanguage: "en",
      description:
        "Spoiler-free interactive quiz matching your instincts to a Sequence 9 Beyonder Pathway from Lord of the Mysteries.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Gallery", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lord of the Mysteries",
          item: `${SITE_URL}/novels/lord-of-the-mysteries`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Pathway Quiz",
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
          name: "Are the Lord of the Mysteries pathway quiz results spoiler-free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every scenario focuses on street-level Backlund instincts and Sequence 9 potion themes so new readers can safely take the quiz before finishing Volume 1.",
          },
        },
        {
          "@type": "Question",
          name: "Can you switch Beyonder pathways after choosing a Sequence 9 potion?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only at High Sequences (typically Sequence 4 Demigod or above) and strictly between neighboring pathways sharing the same Sefirah—such as Fool, Error, and Door, or Red Priest and Demoness.",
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
      <LotmQuizPageContent />
    </>
  );
}
