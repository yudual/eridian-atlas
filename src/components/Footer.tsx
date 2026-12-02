"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#06070A] text-sm text-[#8E93A4]">
      <div className="hairline-divider" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 font-cinzel text-sm font-semibold tracking-[0.26em] text-[#F4F1EA]">
              <BrandMark theme="gold" size="sm" />
              <span>MERIDIAN</span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#8E93A4]">
              {t(
                "An interactive visual atlas of Chinese web fiction—translating complex cultivation systems, power pathways, and Chinese reader culture into spoiler-safe diagrams.",
                "中国网文交互式设定图鉴——用零剧透的可视化图表与书友视角，呈现《诡秘之主》《蛊真人》等作品的庞大世界观。"
              )}
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">
              {t("Exhibitions", "交互展厅")}
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="inline-block py-1 transition hover:text-white"
                >
                  {t("Exhibition Gallery", "总览主展厅")}
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/lord-of-the-mysteries"
                  className="inline-block py-1 transition hover:text-gold"
                >
                  {t("Lord of the Mysteries (诡秘之主)", "诡秘之主 · 22途径与源质")}
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/reverend-insanity"
                  className="inline-block py-1 transition hover:text-cinnabar"
                >
                  {t("Reverend Insanity (蛊真人)", "蛊真人 · 九转与五域")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">
              {t("Exchange & Legal", "交流与声明")}
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-1 transition hover:text-gold-bright"
                >
                  {t("Submissions & Contact", "投稿与交流")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-1 transition hover:text-white"
                >
                  {t("Privacy Policy & Cookies", "隐私政策")}
                </Link>
              </li>
              <li>
                <Link
                  href="/copyright"
                  className="inline-block py-1 transition hover:text-white"
                >
                  {t("Copyright & DMCA Notice", "版权声明")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#666B7E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MERIDIAN Atlas.{" "}
            {t(
              "No copyrighted novel chapters or unauthorized third-party illustrations are hosted on this site.",
              "本站仅展示原创交互设定图表与评论解读，不提供任何盗版小说正文或未授权插画。"
            )}
          </p>
          <a
            href="mailto:368685189@qq.com"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wider text-[#B8B4AA] transition hover:border-gold/50 hover:text-gold-bright"
          >
            <Mail className="h-3 w-3 text-gold" />
            <span>{t("Email: 368685189@qq.com", "投稿交流邮箱：368685189@qq.com")}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
