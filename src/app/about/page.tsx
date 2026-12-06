import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  buildSocialMeta,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "About MERIDIAN Atlas — Editorial Mission & Curation Standards",
  description:
    "Learn about MERIDIAN Atlas: our independent bilingual curation standards, spoiler-safe lore diagrams for Lord of the Mysteries and Reverend Insanity, zero-piracy policy, and contact details.",
  alternates: {
    canonical: "/about",
  },
  ...buildSocialMeta({
    title: "About MERIDIAN Atlas — Editorial Mission & Curation Standards",
    description:
      "Independent bilingual visual archive for Chinese web fiction. Explore our editorial standards, roadmap, and transparency disclosures.",
    url: "/about",
  }),
};

export default function AboutPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About MERIDIAN Atlas",
      url: `${SITE_URL}/about`,
      inLanguage: ["en", "zh-CN"],
      description:
        "Editorial mission, primary-text curation standards, zero-piracy policy, and contact information for MERIDIAN Atlas.",
      mainEntity: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        email: `mailto:${CONTACT_EMAIL}`,
      },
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
          name: "About",
          item: `${SITE_URL}/about`,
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
      <AboutContent />
    </>
  );
}
