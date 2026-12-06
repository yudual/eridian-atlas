import type { Metadata } from "next";
import { CopyrightContent } from "@/components/LegalContent";
import { buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Copyright & DMCA Notice",
  description:
    "Zero-piracy policy, original visual commentary statement, and DMCA contact guidelines for MERIDIAN Atlas.",
  alternates: { canonical: "/copyright" },
  ...buildSocialMeta({
    title: "Copyright & DMCA Notice | MERIDIAN Atlas",
    description:
      "Zero-piracy policy, original visual commentary statement, and DMCA contact guidelines for MERIDIAN Atlas.",
    url: "/copyright",
  }),
};

export default function CopyrightPage() {
  return <CopyrightContent />;
}
