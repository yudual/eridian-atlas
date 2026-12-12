import type { Metadata } from "next";
import { TermsContent } from "@/components/LegalContent";
import { SITE_URL, buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Use & Content Charter",
  description:
    "Terms of Use, literary commentary scope, original diagram copyright, and non-affiliation disclaimer for MERIDIAN Atlas.",
  alternates: { canonical: "/terms" },
  ...buildSocialMeta({
    title: "Terms of Use & Content Charter | MERIDIAN",
    description:
      "Terms of Use, literary commentary scope, and original diagram copyright for MERIDIAN Atlas.",
    url: "/terms",
  }),
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Gallery", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms of Use",
        item: `${SITE_URL}/terms`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsContent />
    </>
  );
}
