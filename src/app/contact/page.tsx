import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "投稿与交流 · Contribute & Contact",
  description:
    "投稿设定勘误、书友圈热梗、新书展厅建议或交流合作，联系邮箱 368685189@qq.com。",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
