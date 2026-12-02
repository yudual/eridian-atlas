import type { Metadata } from "next";
import { RiHero } from "@/components/ri/RiHero";
import { CultivationLadder } from "@/components/ri/CultivationLadder";
import { FangYuanDossier } from "@/components/ri/FangYuanDossier";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title:
    "蛊真人设定图鉴 (Reverend Insanity) — 一至九转境界、十大尊者、五域两天与方源",
  description:
    "《蛊真人》(Reverend Insanity) 交互式全设定图鉴：一转到九转真元仙元境界划分、古今十大尊者、五域两天地理图谱、方源五百年逆流时间线与《人祖传》寓言全解析，支持中英双语与防剧透浏览。",
  keywords: [
    "蛊真人",
    "蛊真人 境界划分",
    "蛊真人 一到九转",
    "蛊真人 十大尊者",
    "蛊真人 五域两天",
    "方源",
    "大爱仙尊",
    "春秋蝉",
    "人祖传",
    "逆流河",
    "Reverend Insanity cultivation ranks",
    "Fang Yuan Reverend Insanity",
    "Gu Zhen Ren explained",
    "Spring Autumn Cicada",
    "Ten Venerables Reverend Insanity",
  ],
  alternates: {
    canonical: "/novels/reverend-insanity",
  },
};

export default function ReverendInsanityPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "蛊真人 (Reverend Insanity) — 一至九转境界、十大尊者与方源编年史图鉴",
      inLanguage: ["zh-CN", "en"],
      description:
        "交互式图解《蛊真人》一至九转蛊师修仙等级、十大九转尊者、五域两天与方源五百年历程。",
      author: { "@type": "Organization", name: "MERIDIAN Atlas" },
      about: {
        "@type": "Book",
        name: "蛊真人",
        alternateName: "Reverend Insanity",
        author: { "@type": "Person", name: "蛊真人 (Gu Zhen Ren)" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "《蛊真人》一转到九转境界和真元颜色怎么划分？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "一到五转为凡人蛊师（青铜、赤铁、白银、黄金、紫晶真元）；经历升仙劫碎窍后跨入六至八转蛊仙（青提、红枣、白荔仙元，体内开辟福地或洞天）；九转为亘古无敌的尊者（黄杏仙元），三百万年仅诞生十位。",
          },
        },
        {
          "@type": "Question",
          name: "《蛊真人》十大九转尊者有哪些？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "包括元始仙尊、星宿仙尊、无极魔尊、狂蛮魔尊、红莲魔尊、元莲仙尊、盗天魔尊、巨阳仙尊、幽冥魔尊与乐土仙尊，此后方源突破九转自封大爱仙尊（炼天魔尊）。",
          },
        },
      ],
    },
  ];

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <RiHero />

      <CultivationLadder />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Reverend Insanity Cultivation Guide" />

      <FangYuanDossier />

      <NextExhibitionBanner target="lotm" />
    </div>
  );
}
