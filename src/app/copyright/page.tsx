import type { Metadata } from "next";
import { CopyrightContent } from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Copyright & DMCA Notice · 版权声明",
  description:
    "Zero-piracy policy, original visual commentary statement, and DMCA contact guidelines for MERIDIAN Atlas.",
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return <CopyrightContent />;
}
