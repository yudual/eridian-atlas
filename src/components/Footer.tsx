"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage } from "@/context/LanguageContext";
import { getFeaturedNovels, getLiveNovels } from "@/data/catalog";
import { getNovelThemeTokens } from "@/lib/exhibition";
import { CONTACT_EMAIL } from "@/lib/seo";

export function Footer() {
  const { lang, t } = useLanguage();
  const featured = getFeaturedNovels(3);
  const totalLive = getLiveNovels().length;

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
                "中国网文交互式设定图鉴——用零剧透的可视化图表与深度导读，呈现经典东方长篇的庞大世界观。"
              )}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {t("Explore", "展厅与导读")}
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
                  href="/exhibitions"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("All Exhibitions", "全部作品展厅")}
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("Lore Guides & Essays", "深度导读文章")}
                </Link>
              </li>
              <li>
                <Link
                  href="/quiz/lotm-pathway"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("LOTM Pathway Quiz", "诡秘途径测试")}
                </Link>
              </li>
              <li>
                <Link
                  href="/quiz/dao-bizarre"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-talisman"
                >
                  {t("Da Nuo Fate Quiz", "道诡大傩命格测试")}
                </Link>
              </li>
              {featured.map((novel) => {
                const novelTokens = getNovelThemeTokens(novel.theme);
                return (
                  <li key={novel.id}>
                    <Link
                      href={novel.href ?? "/exhibitions"}
                      className={`inline-block py-0.5 text-ink-secondary transition ${novelTokens.hoverText}`}
                    >
                      {lang === "zh" ? novel.zhTitle : novel.title}
                    </Link>
                  </li>
                );
              })}
              {totalLive > featured.length && (
                <li>
                  <Link
                    href="/exhibitions"
                    className="inline-block py-0.5 text-xs font-semibold text-gold hover:underline"
                  >
                    {t(
                      `View all ${totalLive} exhibits →`,
                      `查看全部 ${totalLive} 座展厅 →`
                    )}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {t("About & Legal", "关于与声明")}
            </div>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-gold"
                >
                  {t("About MERIDIAN", "关于我们")}
                </Link>
              </li>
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
                  href="/terms"
                  className="inline-block py-0.5 text-ink-secondary transition hover:text-ink"
                >
                  {t("Terms of Use", "使用条款")}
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
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line/15 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink-secondary transition hover:border-gold/50 hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5 text-gold" />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
