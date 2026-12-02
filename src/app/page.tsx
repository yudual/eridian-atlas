import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";

export const metadata: Metadata = {
  title:
    "MERIDIAN — 诡秘之主 & 蛊真人交互式设定图鉴 | Visual Atlas of Chinese Web Fiction",
  description:
    "探索《诡秘之主》22条非凡途径、九大源质与塔罗会，以及《蛊真人》一至九转境界、十大尊者、五域两天与方源五百年编年史。中英双语、支持防剧透的交互式中国网文图鉴。",
  keywords: [
    "诡秘之主",
    "诡秘之主 设定集",
    "诡秘之主 22条途径",
    "诡秘之主 塔罗会",
    "蛊真人",
    "蛊真人 境界划分",
    "蛊真人 十大尊者",
    "方源",
    "Lord of the Mysteries visual guide",
    "Reverend Insanity cultivation guide",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function GalleryHomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yudual.net";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MERIDIAN — 诡秘之主 & 蛊真人 Visual Atlas",
    url: siteUrl,
    inLanguage: ["zh-CN", "en"],
    description:
      "Interactive visual atlas and lore diagrams for Lord of the Mysteries (诡秘之主) and Reverend Insanity (蛊真人).",
    hasPart: [
      {
        "@type": "WebPage",
        name: "诡秘之主 (Lord of the Mysteries) — 22条途径、九大源质与塔罗会图鉴",
        url: `${siteUrl}/novels/lord-of-the-mysteries`,
      },
      {
        "@type": "WebPage",
        name: "蛊真人 (Reverend Insanity) — 一至九转境界、十大尊者与五域两天图鉴",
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
