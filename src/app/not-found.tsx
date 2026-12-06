import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested archive page could not be found on MERIDIAN Atlas.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
