import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yudual.net";
export const SITE_NAME = "MERIDIAN Atlas";
export const CONTACT_EMAIL = "368685189@qq.com";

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
}

export function buildSocialMeta({
  title,
  description,
  url,
  type = "website",
  publishedTime,
  modifiedTime,
}: SocialMetaInput): Pick<Metadata, "openGraph" | "twitter"> {
  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          locale: "en_US",
          siteName: SITE_NAME,
          title,
          description,
          url,
          images: [DEFAULT_OG_IMAGE],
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
          images: [DEFAULT_OG_IMAGE],
        };

  return {
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
