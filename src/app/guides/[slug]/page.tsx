import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideDetailContent } from "@/components/guides/GuideDetailContent";
import { LORE_GUIDES, getGuideBySlug } from "@/data/guides";
import { SITE_NAME, SITE_URL, buildSocialMeta } from "@/lib/seo";

export function generateStaticParams() {
  return LORE_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: guide.seoTitle,
    description: guide.enDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    ...buildSocialMeta({
      title: `${guide.seoTitle} | ${SITE_NAME}`,
      description: guide.enDescription,
      url: `/guides/${guide.slug}`,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      image: guide.coverImage,
    }),
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/guides/${guide.slug}`;
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.enTitle,
      description: guide.enDescription,
      url: pageUrl,
      inLanguage: "en",
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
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
      image: `${SITE_URL}${guide.coverImage}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Gallery",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lore Guides",
          item: `${SITE_URL}/guides`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: guide.enTitle,
          item: pageUrl,
        },
      ],
    },
  ];

  if (guide.faqs.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.enQ,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.enA,
        },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuideDetailContent guide={guide} />
    </>
  );
}
