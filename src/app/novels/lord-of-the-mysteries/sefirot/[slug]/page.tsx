import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SefirahDetailContent } from "@/components/lotm/SefirahDetailContent";
import { PATHWAYS, SEFIROT } from "@/data/lotm";
import { getSefirahEssay } from "@/data/lotm-sefirot-essays";
import { SITE_NAME, SITE_URL, buildSocialMeta } from "@/lib/seo";

export function generateStaticParams() {
  return SEFIROT.map((sefirah) => ({
    slug: sefirah.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sefirah = SEFIROT.find((s) => s.id === slug);
  const essay = getSefirahEssay(slug);

  if (!sefirah || !essay) {
    return { title: "Sefirah Not Found" };
  }

  const pathwayNames = sefirah.pathwayIds
    .map((pid) => PATHWAYS.find((p) => p.id === pid)?.name)
    .filter((n): n is string => Boolean(n));

  return {
    title: essay.seoTitle,
    description: essay.enDescription,
    keywords: [
      `${sefirah.name} LOTM`,
      sefirah.greatOldOne,
      ...pathwayNames.map((name) => `${name} pathway sequence 0`),
      "Lord of the Mysteries 22 pathways",
      "LOTM Sefirot guide",
    ],
    alternates: {
      canonical: `/novels/lord-of-the-mysteries/sefirot/${sefirah.id}`,
    },
    ...buildSocialMeta({
      title: `${essay.seoTitle} | ${SITE_NAME}`,
      description: essay.enDescription,
      url: `/novels/lord-of-the-mysteries/sefirot/${sefirah.id}`,
      type: "article",
      publishedTime: "2026-12-12",
      modifiedTime: "2026-12-12",
      image: "/images/art/lotm-hero.webp",
    }),
  };
}

export default async function SefirahDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sefirah = SEFIROT.find((s) => s.id === slug);
  const essay = getSefirahEssay(slug);

  if (!sefirah || !essay) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/novels/lord-of-the-mysteries/sefirot/${sefirah.id}`;
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${sefirah.name} — Pathways, Sequences 9–0 & Great Old One Lore`,
      description: essay.enDescription,
      url: pageUrl,
      inLanguage: "en",
      datePublished: "2026-12-12",
      dateModified: "2026-12-12",
      author: {
        "@type": "Person",
        name: "Yu Dual",
        url: `${SITE_URL}/about`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      image: `${SITE_URL}/images/art/lotm-hero.webp`,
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
          name: sefirah.name,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: essay.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.enQ,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.enA,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SefirahDetailContent sefirah={sefirah} essay={essay} />
    </>
  );
}
