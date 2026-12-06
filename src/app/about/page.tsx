import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  buildSocialMeta,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "About MERIDIAN Web Fiction Visual Atlas",
  description:
    "Editorial mission, primary-text verification standards, zero-piracy policy, and contact details for MERIDIAN Web Fiction Visual Atlas.",
  alternates: {
    canonical: "/about",
  },
  ...buildSocialMeta({
    title: "About MERIDIAN Web Fiction Visual Atlas | MERIDIAN",
    description:
      "Independent visual archive for Chinese web fiction. Explore our editorial standards, roadmap, and transparency disclosures.",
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
      inLanguage: "en",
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
