"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function NotFoundContent() {
  const { t } = useLanguage();

  const quickLinks = [
    {
      href: "/",
      title: t("Exhibition Gallery", "返回主展厅"),
      desc: t("Browse all visual atlases and featured essays.", "浏览全部世界观图鉴与导读。"),
    },
    {
      href: "/novels/lord-of-the-mysteries",
      title: t("Lord of the Mysteries", "《诡秘之主》展厅"),
      desc: t("22 Beyonder Pathways, 9 Sefirot & Tarot Club.", "22 条途径、九大源质与塔罗会档案。"),
    },
    {
      href: "/novels/reverend-insanity",
      title: t("Reverend Insanity", "《蛊真人》展厅"),
      desc: t("Ranks 1–9 Gu Ladder, Ten Venerables & Five Regions.", "一至九转、十大尊者与五域两天舆图。"),
    },
    {
      href: "/guides",
      title: t("Lore Guides & Essays", "深度导读专栏"),
      desc: t("Spoiler-safe reading companions and breakdowns.", "零剧透入坑指南与体系全解。"),
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        <Compass className="h-3.5 w-3.5" />
        <span>404 · {t("Archive Folio Missing", "档案页暂未收录")}</span>
      </div>

      <h1 className="mt-5 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
        {t(
          "This Page Has Drifted Beyond the Grey Fog",
          "这一页迷失在灰雾与光阴长河之中"
        )}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-secondary">
        {t(
          "The folio or exhibition route you requested could not be found. Choose one of the live exhibitions or guides below to continue exploring MERIDIAN Atlas.",
          "你访问的地址不存在或已迁移。你可以直接进入下方的主题展厅或导读专栏继续浏览。"
        )}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {quickLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="surface-plate group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-gold/45"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-cinzel text-lg font-bold text-ink group-hover:text-gold">
                  {item.title}
                </h2>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
              </div>
              <p className="mt-1.5 text-sm text-ink-secondary">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 font-medium text-gold hover:underline"
        >
          <BookOpen className="h-4 w-4" />
          <span>{t("About MERIDIAN Atlas", "关于 MERIDIAN Atlas")}</span>
        </Link>
        <Link href="/contact" className="text-ink-muted hover:text-ink">
          {t("Report a broken link", "反馈失效链接")}
        </Link>
      </div>
    </div>
  );
}
