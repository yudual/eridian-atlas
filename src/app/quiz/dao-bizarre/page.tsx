import type { Metadata } from "next";
import { DaoQuizPageContent } from "@/components/quiz/DaoQuizPageContent";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dao of the Bizarre Immortal Fate & Sect Quiz",
  description:
    "Take a spoiler-safe Dao of the Bizarre Immortal quiz: face five Da Nuo survival dilemmas to discover your sect, mandatory price, and Sitting Oblivion resistance.",
  keywords: [
    "Dao of the Bizarre Immortal quiz",
    "Da Nuo sect test",
    "Sitting Oblivion Dao quiz",
    "Li Huowang Xin-Su",
    "道诡异仙 命格测试",
  ],
  alternates: {
    canonical: "/quiz/dao-bizarre",
  },
  ...buildSocialMeta({
    title: "Dao of the Bizarre Immortal Fate & Sect Quiz | MERIDIAN",
    description:
      "Face five spoiler-safe Da Nuo folk-horror dilemmas to uncover your sect lineage and Sitting Oblivion resistance score.",
    url: "/quiz/dao-bizarre",
    image: "/images/art/dao-art-daqianlu.webp",
  }),
};

export default function DaoBizarreQuizPage() {
  const pageUrl = `${SITE_URL}/quiz/dao-bizarre`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Dao of the Bizarre Immortal — Da Nuo Fate Trial Quiz",
      url: pageUrl,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Any",
      inLanguage: "en",
      description:
        "Spoiler-safe interactive survival quiz matching your choices to seven Dao of the Bizarre Immortal sects and lineages.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Gallery", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Dao of the Bizarre Immortal",
          item: `${SITE_URL}/novels/dao-of-the-bizarre-immortal`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Da Nuo Fate Quiz",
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
          name: "Is the Da Nuo Fate Trial safe to take before finishing Dao of the Bizarre Immortal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The five dilemmas are framed around Da Nuo survival instincts without spoiling endgame identities or final plot twists.",
          },
        },
        {
          "@type": "Question",
          name: "How many lineages can you match with in this quiz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Seven distinct outcomes: Xin-Su, Sitting Oblivion Dao, Ao Jing Sect, Surveillance Bureau, White Lotus Sect, Military Halberd Warpath, and Three Ancient Ones Causal Observer.",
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
      <DaoQuizPageContent />
    </>
  );
}
