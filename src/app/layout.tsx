import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SpoilerProvider } from "@/context/SpoilerContext";
import { SoundProvider } from "@/context/SoundContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PageTransition } from "@/components/PageTransition";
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
  themeColor: "#F6F2EA",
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
    "Interactive, spoiler-safe visual atlas of Chinese web fiction: explore Lord of the Mysteries' 22 Beyonder Pathways, 9 Sefirot, Tarot Club, and 5 Epochs, plus Reverend Insanity's 9 Gu Ranks, Ten Venerables, Five Regions, and Fang Yuan's 500-year chronicle.",
  keywords: [
    "Lord of the Mysteries pathways explained",
    "LOTM 22 pathways chart",
    "Sefirah Castle Tarot Club",
    "Klein Moretti Fool pathway",
    "Reverend Insanity cultivation ranks",
    "Fang Yuan Reverend Insanity",
    "Spring Autumn Cicada",
    "Ten Venerables Reverend Insanity",
    "Chinese webnovel cultivation guide",
    "MERIDIAN Visual Atlas",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MERIDIAN Atlas",
    title: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
    description:
      "Interactive, spoiler-safe lore atlas for Lord of the Mysteries (22 Pathways, 9 Sefirot, Tarot Club) & Reverend Insanity (Ranks 1–9 Gu, Five Regions, Ten Venerables).",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
    description:
      "Interactive, spoiler-safe visual atlas for Lord of the Mysteries & Reverend Insanity.",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "MERIDIAN — Visual Atlas of Chinese Web Fiction",
      },
    ],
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
      suppressHydrationWarning
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('meridian_theme')==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7060661031618843"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-[100dvh] bg-canvas font-sans text-ink antialiased selection:bg-gold/25 selection:text-ink">
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              <SoundProvider>
                <SpoilerProvider>
                  <Navbar />
                  <main className="min-h-[calc(100dvh-4rem)]">
                    <PageTransition>{children}</PageTransition>
                  </main>
                  <Footer />
                  <BackToTop />
                </SpoilerProvider>
              </SoundProvider>
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
