"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PATHWAYS, SEFIROT, type Sefirah } from "@/data/lotm";
import type { SefirahEssay } from "@/data/lotm-sefirot-essays";
import {
  LOTM_CHARACTERS_ZH,
  LOTM_PATHWAYS_ZH,
  LOTM_SEFIROT_ZH,
  TIER_ZH,
} from "@/data/zh-lore";
import { useLanguage } from "@/context/LanguageContext";

interface SefirahDetailContentProps {
  sefirah: Sefirah;
  essay: SefirahEssay;
}

export function SefirahDetailContent({
  sefirah,
  essay,
}: SefirahDetailContentProps) {
  const { lang, t } = useLanguage();
  const zhSef = LOTM_SEFIROT_ZH[sefirah.id];

  const governedPathways = sefirah.pathwayIds
    .map((pid) => PATHWAYS.find((p) => p.id === pid))
    .filter((p): p is (typeof PATHWAYS)[number] => Boolean(p));

  const siblingSefirot = SEFIROT.filter((s) => s.id !== sefirah.id);

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted"
      >
        <Link href="/" className="hover:text-gold">
          {t("Gallery", "主展厅")}
        </Link>
        <span>/</span>
        <Link href="/novels/lord-of-the-mysteries" className="hover:text-gold">
          {t("Lord of the Mysteries", "诡秘之主")}
        </Link>
        <span>/</span>
        <Link
          href="/novels/lord-of-the-mysteries#sefirot"
          className="hover:text-gold"
        >
          {t("9 Sefirot", "九大源质")}
        </Link>
        <span>/</span>
        <span className="text-ink-secondary">
          {lang === "zh" ? sefirah.zhName : sefirah.name}
        </span>
      </nav>

      {/* Header */}
      <header className="mt-6 border-b border-line/10 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
            {lang === "zh"
              ? zhSef?.pillarStatus ?? sefirah.pillarStatus
              : sefirah.pillarStatus}
          </span>
          <span className="rounded-full border border-line/12 bg-stage px-3 py-1 text-xs font-medium text-ink-secondary">
            {lang === "zh"
              ? `旧日支配者：${zhSef?.greatOldOne ?? sefirah.greatOldOne}`
              : `Great Old One: ${sefirah.greatOldOne}`}
          </span>
          <span className="rounded-full border border-line/12 bg-stage px-3 py-1 text-xs font-medium text-ink-secondary">
            {lang === "zh" ? zhSef?.domain ?? sefirah.domain : sefirah.domain}
          </span>
        </div>

        <h1 className="mt-4 font-cinzel text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-[2.6rem]">
          {lang === "zh"
            ? `${sefirah.zhName}（${sefirah.name}）— 途径序列与旧日档案`
            : `${sefirah.name} — Pathways, Sequences 9–0 & Great Old One Lore`}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {lang === "zh" ? essay.zhSubtitle : essay.enSubtitle}
        </p>

        {/* Pathway Jump Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            {t("Governed Pathways:", "下辖途径：")}
          </span>
          {governedPathways.map((p) => {
            const pZh = LOTM_PATHWAYS_ZH[p.id];
            return (
              <a
                key={p.id}
                href={`#pathway-${p.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-surface px-3.5 py-1 text-xs font-semibold text-ink transition hover:border-gold hover:text-gold"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <span>
                  {lang === "zh"
                    ? `${pZh?.name ?? p.zhName}途径`
                    : `${p.name} Pathway`}
                </span>
              </a>
            );
          })}
        </div>
      </header>

      {/* Editorial Artwork */}
      <figure className="surface-plate mt-8 overflow-hidden rounded-2xl">
        <div className="relative aspect-[21/9] w-full overflow-hidden bg-stage">
          <img
            src="/images/art/lotm-hero.webp"
            alt={lang === "zh" ? essay.zhImgAlt : essay.enImgAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <figcaption className="border-t border-line/10 px-4 py-2.5 text-xs text-ink-muted sm:px-5">
          {lang === "zh" ? essay.zhImgCaption : essay.enImgCaption}
        </figcaption>
      </figure>

      {/* Curatorial Overview & Switching Rules */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="surface-plate rounded-2xl p-6 sm:p-8 lg:col-span-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <BookOpen className="h-4 w-4" />
            <span>{t("Cosmological Overview", "源质定位与宇宙职责")}</span>
          </div>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink">
            {lang === "zh"
              ? `为什么「${sefirah.zhName}」在诡秘体系中至关重要？`
              : `Understanding ${sefirah.name} in the Beyonder Hierarchy`}
          </h2>
          <div className="mt-4 space-y-4 text-[15.5px] leading-[1.82] text-ink-secondary">
            {(lang === "zh" ? essay.zhSummary : essay.enSummary).map(
              (para, i) => (
                <p key={i}>{para}</p>
              )
            )}
          </div>

          <div className="mt-6 rounded-xl border border-gold/25 bg-stage/60 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <ArrowLeftRight className="h-4 w-4" />
              <span>
                {t(
                  "Neighboring Pathway Switching Analysis",
                  "高序列相邻途径互换解析"
                )}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {lang === "zh"
                ? essay.zhSwitchingAnalysis
                : essay.enSwitchingAnalysis}
            </p>
          </div>
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <div className="surface-plate-gold rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <Crown className="h-4 w-4" />
              <span>{t("Quick Dossier", "档案速览")}</span>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="border-b border-line/10 pb-2.5">
                <dt className="text-xs text-ink-muted">
                  {t("Above-the-Sequence Title", "旧日支配者尊称")}
                </dt>
                <dd className="mt-0.5 font-cinzel text-base font-bold text-ink">
                  {lang === "zh"
                    ? zhSef?.greatOldOne ?? sefirah.greatOldOne
                    : sefirah.greatOldOne}
                </dd>
              </div>
              <div className="border-b border-line/10 pb-2.5">
                <dt className="text-xs text-ink-muted">
                  {t("Core Authority", "核心权柄领域")}
                </dt>
                <dd className="mt-0.5 font-medium text-ink-secondary">
                  {lang === "zh"
                    ? zhSef?.domain ?? sefirah.domain
                    : sefirah.domain}
                </dd>
              </div>
              <div className="border-b border-line/10 pb-2.5">
                <dt className="text-xs text-ink-muted">
                  {t("Modern Analogy", "通俗概念类比")}
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {lang === "zh"
                    ? zhSef?.analogy ?? sefirah.analogy
                    : sefirah.analogy}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">
                  {t("Pathway Count", "下辖途径数量")}
                </dt>
                <dd className="mt-0.5 font-mono font-semibold text-gold">
                  {governedPathways.length}{" "}
                  {governedPathways.length === 1
                    ? t("Pathway (Single-Pathway Sefirah)", "条途径（唯一单途径源质）")
                    : t("Interchangeable Pathways", "条相邻可互换途径")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-jade">
              <ShieldCheck className="h-4 w-4" />
              <span>{t("Spoiler-Safe Reading Note", "防剧透阅读提示")}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              {lang === "zh" ? essay.zhReadingNote : essay.enReadingNote}
            </p>
            <Link
              href="/novels/lord-of-the-mysteries#sefirot"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>
                {t(
                  "Inspect in Interactive Sefirot Gallery →",
                  "回到交互展厅查看源质星图 →"
                )}
              </span>
            </Link>
          </div>
        </aside>
      </div>

      {/* Complete Sequence 9 to 0 Tables for Every Governed Pathway */}
      <section className="mt-12 space-y-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {t("Complete Sequence Ladders", "完整序列阶梯档案")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
            {lang === "zh"
              ? `${sefirah.zhName}下辖途径：序列 9 至序列 0 全表`
              : `${sefirah.name} Pathways: Sequence 9 to Sequence 0 Reference`}
          </h2>
        </div>

        {governedPathways.map((pathway) => {
          const pZh = LOTM_PATHWAYS_ZH[pathway.id];
          const seqs = [...pathway.sequences].sort((a, b) => b.seq - a.seq);

          return (
            <div
              key={pathway.id}
              id={`pathway-${pathway.id}`}
              className="surface-plate scroll-mt-24 overflow-hidden rounded-2xl"
            >
              <div className="border-b border-line/10 bg-stage/60 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-line/20"
                      style={{ backgroundColor: pathway.color }}
                    />
                    <h3 className="font-cinzel text-xl font-bold text-ink sm:text-2xl">
                      {lang === "zh"
                        ? `${pZh?.name ?? pathway.zhName}途径（${pathway.name}）`
                        : `${pathway.name} Pathway`}
                    </h3>
                  </div>
                  <span className="rounded-full border border-line/15 bg-surface px-3 py-1 text-xs font-semibold text-ink-secondary">
                    {lang === "zh"
                      ? pZh?.archetype ?? pathway.archetype
                      : pathway.archetype}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-secondary">
                  {lang === "zh"
                    ? pZh?.shortRole ?? pathway.shortRole
                    : pathway.shortRole}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line/12 bg-stage/30 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      <th className="px-4 py-3 sm:px-5">
                        {t("Seq", "序列")}
                      </th>
                      <th className="px-4 py-3 sm:px-5">
                        {t("Title", "魔药名称")}
                      </th>
                      <th className="px-4 py-3 sm:px-5">
                        {t("Tier", "位格")}
                      </th>
                      <th className="px-4 py-3 sm:px-5">
                        {t("Core Power & Acting Guidance", "核心能力与扮演法则")}
                      </th>
                      <th className="px-4 py-3 sm:px-5">
                        {t("Notable Figure", "代表人物")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/10">
                    {seqs.map((item) => {
                      const zhPower = pZh?.powers[item.seq];
                      const zhTip = pZh?.actingTips?.[item.seq];
                      const charName =
                        lang === "zh"
                          ? LOTM_CHARACTERS_ZH[item.notableCharacter] ??
                            item.notableCharacter
                          : item.notableCharacter;

                      return (
                        <tr
                          key={item.seq}
                          className="transition hover:bg-stage/25"
                        >
                          <td className="px-4 py-3.5 align-top font-mono font-bold text-gold sm:px-5 whitespace-nowrap">
                            Seq {item.seq}
                          </td>
                          <td className="px-4 py-3.5 align-top font-semibold text-ink sm:px-5 whitespace-nowrap">
                            {lang === "zh"
                              ? `${item.zhName} (${item.name})`
                              : item.name}
                          </td>
                          <td className="px-4 py-3.5 align-top text-xs font-medium text-ink-muted sm:px-5 whitespace-nowrap">
                            {lang === "zh" ? TIER_ZH[item.tier] : item.tier}
                          </td>
                          <td className="px-4 py-3.5 align-top leading-relaxed text-ink-secondary sm:px-5">
                            <p>
                              {lang === "zh" && zhPower ? zhPower : item.power}
                            </p>
                            {item.actingTip && (
                              <p className="mt-1.5 text-xs text-gold">
                                <Sparkles className="mr-1 inline h-3 w-3" />
                                <strong>
                                  {t("Acting:", "扮演：")}
                                </strong>{" "}
                                {lang === "zh" && zhTip
                                  ? zhTip
                                  : item.actingTip}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-3.5 align-top text-xs font-medium text-ink sm:px-5">
                            {charName}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </section>

      {/* Semantic FAQ Section */}
      <section className="mt-14 border-t border-line/10 pt-10">
        <h2 className="font-cinzel text-2xl font-bold text-ink">
          {t("Frequently Asked Questions", "常见疑问精答")}
        </h2>
        <div className="mt-5 space-y-3">
          {essay.faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="surface-plate group overflow-hidden rounded-2xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-ink transition hover:bg-stage/45 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                <span>{lang === "zh" ? faq.zhQ : faq.enQ}</span>
                <span className="shrink-0 font-mono text-xs text-gold group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="border-t border-line/10 px-5 py-4 text-sm leading-relaxed text-ink-secondary">
                {lang === "zh" ? faq.zhA : faq.enA}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Sibling Sefirot Directory */}
      <section className="mt-14 border-t border-line/10 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {t("All 9 Primordial Sefirot", "九大源质全览目录")}
            </span>
            <h2 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
              {t(
                "Explore the Other 8 Sefirot & Pathway Groups",
                "继续查阅其余 8 座源质与途径档案"
              )}
            </h2>
          </div>
          <Link
            href="/quiz/lotm-pathway"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gold/35 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold/15"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("Take Pathway Quiz", "测测你的本命途径")}</span>
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {siblingSefirot.map((sib) => {
            const sibZh = LOTM_SEFIROT_ZH[sib.id];
            return (
              <Link
                key={sib.id}
                href={`/novels/lord-of-the-mysteries/sefirot/${sib.id}`}
                className="surface-plate group rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-gold/45"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {lang === "zh"
                    ? sibZh?.pillarStatus ?? sib.pillarStatus
                    : sib.pillarStatus}
                </div>
                <div className="mt-1.5 font-cinzel text-base font-bold text-ink group-hover:text-gold">
                  {lang === "zh" ? sib.zhName : sib.name}
                </div>
                <div className="mt-1 text-xs text-ink-muted">
                  {sib.pathwayIds
                    .map((pid) => {
                      const p = PATHWAYS.find((x) => x.id === pid);
                      return lang === "zh"
                        ? p?.zhName ?? pid
                        : p?.name ?? pid;
                    })
                    .join(" · ")}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom Links */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link
          href="/novels/lord-of-the-mysteries"
          className="inline-flex items-center gap-1.5 font-medium text-gold hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>
            {t(
              "Back to Lord of the Mysteries Visual Atlas",
              "返回《诡秘之主》总览展厅"
            )}
          </span>
        </Link>
        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <Link
            href="/guides/lotm-acting-method-and-neighboring-pathways"
            className="inline-flex items-center gap-1 text-ink-secondary hover:text-gold"
          >
            <span>{t("Acting Method Guide", "扮演法与互换解析")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/guides/lotm-tarot-club-members-guide"
            className="inline-flex items-center gap-1 text-ink-secondary hover:text-gold"
          >
            <span>{t("Tarot Club Roster", "塔罗会成员指南")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
