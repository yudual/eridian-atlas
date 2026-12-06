"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Mail, MessageSquarePlus, Sparkles, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "368685189@qq.com";

export function ContactContent() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("Submissions & Exchange", "投稿与读者交流")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
        {t("Contribute & Connect", "投稿与交流")}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-secondary">
        {t(
          "Spotted a lore detail to refine, want to share a classic fandom meme, or hope to see your favorite novel built into the next interactive exhibition? Drop an email anytime.",
          "如果你发现设定细节勘误、有好玩的书友圈热梗想投稿，或者希望下一座交互展厅做哪部小说（比如《凡人修仙传》《道诡异仙》等），欢迎随时发邮件交流。"
        )}
      </p>

      {/* Primary Email Card */}
      <div className="surface-plate-gold mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          <Mail className="h-4 w-4" />
          <span>{t("Direct Curator Email", "站长直连邮箱")}</span>
        </div>

        <div className="mt-3.5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${EMAIL}`}
            className="break-all font-mono text-xl font-bold text-ink transition hover:text-gold sm:text-2xl"
          >
            {EMAIL}
          </a>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={`mailto:${EMAIL}`}
              className="btn-luxury-gold inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>{t("Send Email", "发邮件")}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="surface-plate inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-ink hover:border-gold/50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">
                    {t("Copied", "已复制")}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t("Copy", "复制邮箱")}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <p className="mt-4 border-t border-line/10 pt-3.5 text-xs leading-relaxed text-ink-muted">
          {t(
            "Messages are typically reviewed within 48 hours. This inbox also handles copyright/DMCA notices, privacy questions, and editorial collaboration inquiries.",
            "站长通常会在 48 小时内查收并回复邮件。本邮箱同时受理版权/DMCA 沟通、隐私咨询与内容合作事宜。"
          )}
        </p>
      </div>

      {/* What to Send */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <div className="surface-plate rounded-2xl p-5">
          <Wrench className="h-5 w-5 text-gold" />
          <h2 className="mt-3 font-cinzel text-lg font-bold text-ink">
            {t("Lore Corrections", "设定勘误与补充")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {t(
              "Spot an inaccurate sequence power, rank detail, or timeline note? Tell us the chapter or volume.",
              "发现序列能力、境界描述或时间线有偏差？欢迎附带卷数/章节指正。"
            )}
          </p>
        </div>

        <div className="surface-plate rounded-2xl p-5">
          <MessageSquarePlus className="h-5 w-5 text-gold" />
          <h2 className="mt-3 font-cinzel text-lg font-bold text-ink">
            {t("Memes & Insights", "名梗与解读投稿")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {t(
              "Share iconic Chinese reader memes, character nicknames, or insightful lore diagrams.",
              "欢迎投稿经典书友名梗、角色外号或你整理的世界观脑洞。"
            )}
          </p>
        </div>

        <div className="surface-plate rounded-2xl p-5">
          <Sparkles className="h-5 w-5 text-gold" />
          <h2 className="mt-3 font-cinzel text-lg font-bold text-ink">
            {t("Next Exhibits", "新展厅许愿")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {t(
              "Vote on which universe to visualize next—RMJI, Dao of the Bizarre Immortal, or another classic.",
              "想看哪部作品做成图鉴？《凡人修仙传》《道诡异仙》或其他作品都可来信许愿。"
            )}
          </p>
        </div>

        <p className="mt-4 border-t border-line/10 pt-3.5 text-xs leading-relaxed text-ink-muted">
          {t(
            "Messages are typically reviewed within 48 hours. This inbox also handles copyright/DMCA notices, privacy questions, and editorial collaboration inquiries.",
            "站长通常会在 48 小时内查收并回复邮件。本邮箱同时受理版权/DMCA 沟通、隐私咨询与内容合作事宜。"
          )}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link
          href="/"
          className="font-medium text-gold hover:underline"
        >
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <Link
          href="/about"
          className="font-medium text-ink-secondary hover:text-gold"
        >
          {t("Learn about our editorial standards →", "了解本站编辑准则与关于我们 →")}
        </Link>
      </div>
    </div>
  );
}
