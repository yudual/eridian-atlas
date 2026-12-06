import type { Metadata } from "next";
import { PrivacyContent } from "@/components/LegalContent";
import { buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy & AdSense Cookies",
  description:
    "Privacy policy, local storage preferences, and Google AdSense cookie disclosure for MERIDIAN Atlas.",
  alternates: { canonical: "/privacy" },
  ...buildSocialMeta({
    title: "Privacy Policy & AdSense Cookies | MERIDIAN",
    description:
      "Privacy policy, local storage preferences, and Google AdSense cookie disclosure for MERIDIAN Atlas.",
    url: "/privacy",
  }),
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
