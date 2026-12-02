import type { Metadata } from "next";
import { LotmHero } from "@/components/lotm/LotmHero";
import { PathwaySanctuary } from "@/components/lotm/PathwaySanctuary";
import { PathwayQuiz } from "@/components/lotm/PathwayQuiz";
import { SefirotGallery } from "@/components/lotm/SefirotGallery";
import { EpochStratigraphy } from "@/components/lotm/EpochStratigraphy";
import { TarotTable } from "@/components/lotm/TarotTable";
import { CultureSection } from "@/components/lotm/CultureSection";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title:
    "诡秘之主设定图鉴 (Lord of the Mysteries) — 22条途径、九大源质、五纪元与塔罗会",
  description:
    "《诡秘之主》(Lord of the Mysteries) 交互式全设定图鉴：完整解析 22 条非凡途径（序列9到序列0真神）、九大源质与旧日支配者、五纪元隐秘历史、塔罗会成员卡牌及人物关系星图，支持中英双语与防剧透浏览。",
  keywords: [
    "诡秘之主",
    "诡秘之主 22条途径",
    "诡秘之主 序列一览",
    "诡秘之主 源质",
    "诡秘之主 塔罗会",
    "诡秘之主 五个纪元",
    "诡秘之主 扮演法",
    "克莱恩 莫雷蒂",
    "愚者途径",
    "阿蒙 单片眼镜",
    "Lord of the Mysteries pathways explained",
    "LOTM 22 pathways chart",
    "Sefirah Castle Tarot Club",
    "Klein Moretti Fool pathway",
    "Lord of the Mysteries spoiler free guide",
  ],
  alternates: {
    canonical: "/novels/lord-of-the-mysteries",
  },
};

export default function LordOfTheMysteriesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "诡秘之主 (Lord of the Mysteries) — 22条非凡途径、九大源质与塔罗会图鉴",
      inLanguage: ["zh-CN", "en"],
      description:
        "交互式图解《诡秘之主》22条序列途径、九大源质、五纪元历史真相与塔罗会成员档案。",
      author: { "@type": "Organization", name: "MERIDIAN Atlas" },
      about: {
        "@type": "Book",
        name: "诡秘之主",
        alternateName: "Lord of the Mysteries",
        author: { "@type": "Person", name: "爱潜水的乌贼 (Cuttlefish That Loves Diving)" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "《诡秘之主》22条非凡途径是什么？相邻途径可以转职吗？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "《诡秘之主》共有22条从序列9到序列0的非凡途径，按九大源质分为9个相邻途径组。只有在高序列（通常序列4半神或序列2天使）时，才能在同一个源质下的相邻途径之间安全互换，跨组转职极易失控发疯。",
          },
        },
        {
          "@type": "Question",
          name: "什么是扮演法（Acting Method）？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "每份魔药都残留着前任非凡者的精神印记，强行吸收会失控。通过践行序列名称的本质（例如占卜家、小丑、观众）来消化魔药，即可在保持理智的前提下快速晋升。",
          },
        },
      ],
    },
  ];

  return (
    <div className="bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <LotmHero />

      <PathwaySanctuary />

      <PathwayQuiz />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Lord of the Mysteries Lore Guide" />

      <SefirotGallery />

      <EpochStratigraphy />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Tarot Club & Reading Roadmap" />

      <TarotTable />

      <CultureSection />

      <NextExhibitionBanner target="ri" />
    </div>
  );
}
