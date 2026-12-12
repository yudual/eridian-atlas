import type { Metadata } from "next";
import { DaoExhibitionShell } from "@/components/dao/DaoExhibitionShell";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dao of the Bizarre: Siming & Worlds Atlas",
  description:
    "Spoiler-safe Dao of the Bizarre Immortal (道诡异仙) visual guide: Baiyu Capital Simings, 50 Heavenly Daos, 3D Triple-World Projection, Xinsu/Xinpan/Xinzhuo, and Li Huowang.",
  keywords: [
    "Dao of the Bizarre Immortal",
    "Dao of the Bizarre Immortal guide",
    "Li Huowang",
    "Siming Baiyu Capital",
    "Sitting Oblivion Dao",
    "Strayed One Twisted One Muddled One",
    "Foxtail Quill",
    "道诡异仙",
    "Huo Wang donghua",
  ],
  alternates: {
    canonical: "/novels/dao-of-the-bizarre-immortal",
  },
  ...buildSocialMeta({
    title: "Dao of the Bizarre: Siming & Worlds Atlas | MERIDIAN",
    description:
      "Explore Baiyu Capital Simings, the 3D Triple-World Projection Helix, five parallel histories, folk-horror sects, and Li Huowang's chronicle.",
    url: "/novels/dao-of-the-bizarre-immortal",
    image: "/images/art/dao-hero.webp",
  }),
};

export default function DaoBizarrePage() {
  const pageUrl = `${SITE_URL}/novels/dao-of-the-bizarre-immortal`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Dao of the Bizarre Immortal — Siming Pantheon, Triple-World Projections & Li Huowang Atlas",
      url: pageUrl,
      inLanguage: "en",
      description:
        "Interactive visual atlas for Dao of the Bizarre Immortal covering the four cosmic layers, fifty Heavenly Daos, eight folkloric cultivation sects, and Li Huowang's dual-reality arc.",
      author: { "@type": "Organization", name: "MERIDIAN Atlas" },
      about: {
        "@type": "Book",
        name: "Dao of the Bizarre Immortal",
        alternateName: ["道诡异仙", "Huo Wang"],
        author: { "@type": "Person", name: "Foxtail Quill" },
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
          name: "Dao of the Bizarre Immortal",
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
          name: "What are Xinsu, Xinpan, and Xinzhuo in Dao of the Bizarre Immortal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Xinsu (Strayed One) is an innate constitution carrying Primordial Breath able to turn belief into reality via Cultivating Truth. Xinpan (Twisted One) is a mortal causal anchor selected by a timeless Baiyu Siming. Xinzhuo (Muddled One) instinctively conceals memories, objects, and identities into a void.",
          },
        },
        {
          "@type": "Question",
          name: "Are the modern psychiatric ward and Da Nuo world just a hallucination?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. In canon cosmology, both the Da Nuo world of five parallel histories and the modern ward city are interconnected lower-plane projections of timeless Baiyu Capital, sharing synchronized causality and characters.",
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
      <DaoExhibitionShell />
    </>
  );
}
