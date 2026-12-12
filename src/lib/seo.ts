import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yudual.net";
export const SITE_NAME = "MERIDIAN Atlas";
export const CONTACT_EMAIL = "contact@yudual.net";
export const EDITORIAL_AUTHOR = "Yu Dual · MERIDIAN Curatorial Desk";

export const DEFAULT_OG_IMAGE = {
  url: "/og-cover.png",
  width: 1200,
  height: 630,
  alt: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
};

interface SocialMetaInput {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string | { url: string; width?: number; height?: number; alt?: string };
}

export function buildSocialMeta({
  title,
  description,
  url,
  type = "website",
  publishedTime,
  modifiedTime,
  image,
}: SocialMetaInput): Pick<Metadata, "openGraph" | "twitter"> {
  const resolvedImage =
    typeof image === "string"
      ? { url: image, alt: title }
      : image ?? DEFAULT_OG_IMAGE;

  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          locale: "en_US",
          siteName: SITE_NAME,
          title,
          description,
          url,
          images: [resolvedImage],
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
        }
      : {
          type: "website",
          locale: "en_US",
          siteName: SITE_NAME,
          title,
          description,
          url,
          images: [resolvedImage],
        };

  return {
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
  };
}
