import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/seo";

const cinzel = localFont({
  src: "./fonts/cinzel-latin.woff2",
  weight: "500 700",
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-latin-normal.woff2",
      weight: "500 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-latin-italic.woff2",
      weight: "500 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F6F2EA",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lord of the Mysteries & Reverend Insanity Visual Atlas",
    template: "%s | MERIDIAN",
  },
  description:
    "Interactive, spoiler-safe visual lore atlas for Lord of the Mysteries (22 Pathways, 9 Sefirot, Tarot Club) and Reverend Insanity (Ranks 1–9, Ten Venerables, Five Regions).",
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
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: "MERIDIAN Web Fiction Visual Atlas",
        url: SITE_URL,
        inLanguage: "en",
      },
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        email: `mailto:${CONTACT_EMAIL}`,
        logo: `${SITE_URL}/icon.svg`,
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('meridian_theme')==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-[100dvh] bg-canvas font-sans text-ink antialiased selection:bg-gold/25 selection:text-ink"
      >
        <Script
          id="adsense-script"
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7060661031618843"
          crossOrigin="anonymous"
        />
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Navbar />
              <main className="min-h-[calc(100dvh-4rem)]">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
              <BackToTop />
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
