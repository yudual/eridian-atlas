import type { Metadata } from "next";
import { PrivacyContent } from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Privacy Policy & Cookies · 隐私政策",
  description:
    "Privacy policy, local storage preferences, and Google AdSense cookie disclosure for MERIDIAN Atlas.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
