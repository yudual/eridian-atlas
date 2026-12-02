"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line/10 bg-stage/60 text-sm text-ink-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 font-cinzel text-base font-semibold tracking-[0.22em] text-ink">
              <BrandMark theme="gold" size="sm" />
              <span>MERIDIAN</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {t(
                "An interactive visual atlas of Chinese web fiction—translating complex cultivation systems and pathways into spoiler-safe diagrams.",
                "中国网文交互式设定图鉴——用零剧透的可视化图表与书友视角，呈现《诡秘之主》《蛊真人》等作品的庞大世界观。"
              )}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {t("Exhibitions", "交互展厅")}
            </div>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-ink"
                >
                  {t("Exhibition Gallery", "总览主展厅")}
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/lord-of-the-mysteries"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("Lord of the Mysteries", "诡秘之主 · 22途径与源质")}
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/reverend-insanity"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-cinnabar"
                >
                  {t("Reverend Insanity", "蛊真人 · 九转与五域")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {t("Exchange & Legal", "交流与声明")}
            </div>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("Submissions & Contact", "投稿与交流")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-ink"
                >
                  {t("Privacy Policy", "隐私政策")}
                </Link>
              </li>
              <li>
                <Link
                  href="/copyright"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-ink"
                >
                  {t("Copyright & DMCA", "版权声明")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/10 pt-6 text-[13px] text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MERIDIAN Atlas.{" "}
            {t(
              "No copyrighted novel chapters or unauthorized illustrations are hosted here.",
              "本站仅展示原创交互设定图表与评论解读，不提供任何盗版正文或未授权插画。"
            )}
          </p>
          <a
            href="mailto:368685189@qq.com"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line/15 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink-secondary transition hover:border-gold/50 hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5 text-gold" />
            <span>368685189@qq.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
