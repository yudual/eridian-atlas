import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";

export const metadata: Metadata = {
  title: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
  description:
    "Interactive museum-grade visual guides to Chinese web fiction's greatest universes: Lord of the Mysteries, Reverend Insanity, power systems, and Chinese fandom lore.",
};

export default function GalleryHomePage() {
  return <GalleryShowcase />;
}
