import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SpoilerProvider } from "@/context/SpoilerContext";
import { SoundProvider } from "@/context/SoundContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08090D",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://yudual.net"
  ),
  title: {
    default: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
    template: "%s | MERIDIAN Atlas",
  },
  description:
    "Interactive lore diagrams, power systems, spoiler-safe timelines, and Chinese fandom insights for Lord of the Mysteries, Reverend Insanity, and iconic Chinese web novels.",
  keywords: [
    "Lord of the Mysteries pathways explained",
    "Reverend Insanity cultivation ranks",
    "Chinese webnovel xianxia xuanhuan",
    "progression fantasy cultivation guide",
    "LOTM Klein Moretti Tarot Club",
    "Fang Yuan Reverend Insanity",
    "A Record of a Mortal's Journey to Immortality RMJI",
  ],
  openGraph: {
    type: "website",
    siteName: "MERIDIAN Atlas",
    title: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
    description:
      "Spoiler-safe interactive power systems, Sefirot diagrams, Tarot Club dossiers, and Gu World maps for global webnovel readers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
    description:
      "Interactive visual atlas for Lord of the Mysteries (#LOTM) & Reverend Insanity (#RI) — spoiler-safe & wiki-clutter free.",
  },
  other: {
    "google-adsense-account": "ca-pub-7060661031618843",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7060661031618843"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-[100dvh] bg-[#08090D] font-sans text-[#F4F1EA] antialiased selection:bg-gold/30 selection:text-gold-bright">
        <SoundProvider>
          <SpoilerProvider>
            <Navbar />
            <main className="min-h-[calc(100dvh-4rem)]">{children}</main>
            <Footer />
            <BackToTop />
          </SpoilerProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
