import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";
import { buildSocialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contribute & Contact",
  description:
    "Submit lore corrections, classic fandom memes, or exhibition requests to MERIDIAN Atlas via 368685189@qq.com.",
  alternates: {
    canonical: "/contact",
  },
  ...buildSocialMeta({
    title: "Contribute & Contact | MERIDIAN Atlas",
    description:
      "Submit lore corrections, fan memes, or exhibition requests to MERIDIAN Atlas.",
    url: "/contact",
  }),
};

export default function ContactPage() {
  return <ContactContent />;
}
