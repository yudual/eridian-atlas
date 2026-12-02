"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Mail, MessageSquarePlus, Sparkles, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";

const EMAIL = "368685189@qq.com";

export function ContactContent() {
  const { t } = useLanguage();
  const { playTick, playChime } = useSound();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    playChime();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        {t("SUBMISSIONS & EXCHANGE", "投稿与读者交流")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        {t("Contribute & Connect", "投稿与交流")}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
        {t(
          "Spotted a lore detail to refine, want to share a classic fandom meme, or hope to see your favorite novel built into the next interactive exhibition? Drop an email anytime.",
          "如果你发现设定细节勘误、有好玩的书友圈热梗想投稿，或者希望下一座交互展厅做哪部小说（比如《凡人修仙传》《道诡异仙》等），欢迎随时发邮件交流。"
        )}
      </p>

      {/* Primary Email Card */}
      <div className="surface-plate-gold mt-7 rounded-2xl p-5 sm:p-8">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold">
          <Mail className="h-3.5 w-3.5" />
          <span>{t("DIRECT CURATOR EMAIL", "站长直连邮箱")}</span>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${EMAIL}`}
            onClick={() => playTick()}
            className="break-all font-mono text-xl font-bold text-[#F7F3EA] transition hover:text-gold-bright sm:text-2xl"
          >
            {EMAIL}
          </a>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => playTick()}
              className="btn-luxury-gold inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-bright"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{t("Send Email", "发邮件")}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="surface-plate inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#E9E4D8] hover:border-gold/50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">
                    {t("Copied", "已复制")}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t("Copy", "复制邮箱")}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* What to Send */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="surface-plate rounded-2xl p-5">
          <Wrench className="h-4 w-4 text-gold" />
          <h2 className="mt-2.5 font-cinzel text-base font-bold text-[#F4F1EA]">
            {t("Lore Corrections", "设定勘误与补充")}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7B8]">
            {t(
              "Spot an inaccurate sequence power, rank detail, or timeline note? Tell us the chapter or volume.",
              "发现序列能力、境界描述或时间线有偏差？欢迎附带卷数/章节指正。"
            )}
          </p>
        </div>

        <div className="surface-plate rounded-2xl p-5">
          <MessageSquarePlus className="h-4 w-4 text-gold" />
          <h2 className="mt-2.5 font-cinzel text-base font-bold text-[#F4F1EA]">
            {t("Memes & Insights", "名梗与解读投稿")}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7B8]">
            {t(
              "Share iconic Chinese reader memes, character nicknames, or insightful lore diagrams.",
              "欢迎投稿经典书友名梗、角色外号或你整理的世界观脑洞。"
            )}
          </p>
        </div>

        <div className="surface-plate rounded-2xl p-5">
          <Sparkles className="h-4 w-4 text-gold" />
          <h2 className="mt-2.5 font-cinzel text-base font-bold text-[#F4F1EA]">
            {t("Next Exhibits", "新展厅许愿")}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A3A7B8]">
            {t(
              "Vote on which universe to visualize next—RMJI, Dao of the Bizarre Immortal, or another classic.",
              "想看哪部作品做成图鉴？《凡人修仙传》《道诡异仙》或其他作品都可来信许愿。"
            )}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-widest text-gold hover:underline"
        >
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
      </div>
    </div>
  );
}
