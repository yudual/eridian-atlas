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
    default:
      "MERIDIAN — 诡秘之主 & 蛊真人设定图鉴 | Visual Atlas of Chinese Web Fiction",
    template: "%s | MERIDIAN Atlas",
  },
  description:
    "交互式中国网文世界观图鉴：《诡秘之主》(Lord of the Mysteries) 22条非凡途径、九大源质、塔罗会与五纪元解析；《蛊真人》(Reverend Insanity) 一至九转修仙境界、十大尊者与方源五百年编年史，中英双语且支持防剧透浏览。",
  keywords: [
    "诡秘之主",
    "诡秘之主 22条途径",
    "诡秘之主 途径图解",
    "诡秘之主 九大源质",
    "诡秘之主 塔罗会",
    "诡秘之主 时间线",
    "克莱恩 莫雷蒂",
    "愚者先生",
    "蛊真人",
    "蛊真人 境界划分",
    "蛊真人 九转",
    "蛊真人 十大尊者",
    "方源 蛊真人",
    "春秋蝉",
    "人祖传",
    "Lord of the Mysteries pathways explained",
    "LOTM 22 pathways chart",
    "Reverend Insanity cultivation ranks",
    "Fang Yuan Reverend Insanity",
    "Chinese webnovel cultivation guide",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "MERIDIAN Atlas",
    title: "MERIDIAN — 诡秘之主 & 蛊真人交互式设定图鉴",
    description:
      "中英双语、防剧透的《诡秘之主》22途径/源质/塔罗会图解与《蛊真人》九转境界/五域两天/十大尊者百科。",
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
    title: "MERIDIAN — 诡秘之主 & 蛊真人 Visual Atlas",
    description:
      "Interactive bilingual visual atlas for Lord of the Mysteries (诡秘之主) & Reverend Insanity (蛊真人).",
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
