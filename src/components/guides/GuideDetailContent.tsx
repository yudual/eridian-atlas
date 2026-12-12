"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  Compass,
  Quote,
  ShieldCheck,
  Table2,
} from "lucide-react";
import { LORE_GUIDES, type LoreGuide } from "@/data/guides";
import { getNovelTheme } from "@/data/catalog";
import { getNovelThemeTokens } from "@/lib/exhibition";
import { EDITORIAL_AUTHOR } from "@/lib/seo";
import { useLanguage } from "@/context/LanguageContext";
import { ReadingProgressBar } from "@/components/MotionPrimitives";

export function GuideDetailContent({ guide }: { guide: LoreGuide }) {
  const { lang, t } = useLanguage();
  const guideTheme = getNovelTheme(guide.novelId);
  const tokens = getNovelThemeTokens(guideTheme);
  const sameWork = LORE_GUIDES.filter(
    (g) => g.slug !== guide.slug && g.novelId === guide.novelId
  );
  const differentWork = LORE_GUIDES.filter(
    (g) => g.slug !== guide.slug && g.novelId !== guide.novelId
  );
  const otherGuides = [...sameWork, ...differentWork];

  const [activeSectionId, setActiveSectionId] = useState<string>(
    guide.sections[0]?.id ?? ""
  );
  const [openSpoilers, setOpenSpoilers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ids = guide.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: [0.05, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [guide.sections]);

  const takeaways = lang === "zh" ? guide.zhTakeaways : guide.enTakeaways;
  const tableCount = guide.sections.filter((s) => Boolean(s.table)).length;

  const toggleSpoiler = (sectionId: string) => {
    setOpenSpoilers((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-16 z-40 h-[2.5px]">
        <ReadingProgressBar theme={guideTheme} />
      </div>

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
          <Link href="/guides" className="hover:text-gold">
            {t("Lore Guides", "深度导读")}
          </Link>
          <span>/</span>
          <span className="truncate text-ink-secondary">
            {lang === "zh" ? guide.zhCategoryLabel : guide.enCategoryLabel}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mt-6 border-b border-line/10 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${tokens.badge}`}
            >
              {lang === "zh" ? guide.zhCategoryLabel : guide.enCategoryLabel}
            </span>
            <span className="inline-block rounded-full border border-line/12 bg-stage px-3 py-1 text-xs font-medium text-ink-secondary">
              {lang === "zh" ? guide.zhTopicLabel : guide.enTopicLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line/12 bg-stage px-3 py-1 text-xs font-medium text-ink-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-jade" />
              {lang === "zh" ? guide.zhSpoilerBadge : guide.enSpoilerBadge}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-cinzel text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-[2.5rem]">
            {lang === "zh" ? guide.zhTitle : guide.enTitle}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {lang === "zh" ? guide.zhSubtitle : guide.enSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-gold" />
              {t(EDITORIAL_AUTHOR, "Yu Dual · MERIDIAN 编校台")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {t(`Updated ${guide.updatedAt}`, `更新于 ${guide.updatedAt}`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {t(
                `${guide.readingMinutes} min deep read`,
                `约 ${guide.readingMinutes} 分钟精读`
              )}
            </span>
            {tableCount > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Table2 className="h-3.5 w-3.5 text-gold" />
                {t(
                  `${tableCount} Reference Tables`,
                  `${tableCount} 张结构对照表`
                )}
              </span>
            )}
          </div>
        </header>

        {/* 2-Column Editorial Layout */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Column */}
          <div className="min-w-0 lg:col-span-8">
            {/* Cover Artwork */}
            <figure className="surface-plate mb-6 overflow-hidden rounded-2xl">
              <div className="aspect-[16/9] w-full overflow-hidden bg-stage">
                <img
                  src={guide.coverImage}
                  alt={lang === "zh" ? guide.zhCoverAlt : guide.enCoverAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-line/10 px-4 py-2.5 text-xs text-ink-muted sm:px-5">
                {lang === "zh" ? guide.zhCoverCaption : guide.enCoverCaption}
              </figcaption>
            </figure>

            {/* Key Takeaways */}
            <div className="surface-plate-gold rounded-2xl p-5 sm:p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {t("Key Takeaways", "核心要点速览")}
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                {takeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile/Tablet Compact TOC */}
            <div className="surface-plate mt-5 rounded-2xl p-4 lg:hidden">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {t("In This Monograph", "本文目录")}
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {guide.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block py-0.5 text-ink-secondary transition hover:text-gold"
                    >
                      {lang === "zh" ? sec.zhHeading : sec.enHeading}
                    </a>
                  </li>
                ))}
                {guide.faqs.length > 0 && (
                  <li>
                    <a
                      href="#guide-faq"
                      className="block py-0.5 text-ink-secondary transition hover:text-gold"
                    >
                      {t("Frequently Asked Questions", "常见疑问解答")}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Article Body Sections */}
            <div className="mt-10 space-y-12">
              {guide.sections.map((section) => {
                const paragraphs =
                  lang === "zh" ? section.zhParagraphs : section.enParagraphs;
                const bullets =
                  lang === "zh" ? section.zhBullets : section.enBullets;
                const spoilerOpen = Boolean(openSpoilers[section.id]);

                return (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <h2 className="font-cinzel text-2xl font-bold text-ink sm:text-[1.65rem]">
                      {lang === "zh" ? section.zhHeading : section.enHeading}
                    </h2>

                    <div className="mt-4 space-y-4 text-[16px] leading-[1.82] text-ink-secondary">
                      {paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {/* Structured Reference Table */}
                    {section.table && (
                      <div className="surface-plate mt-6 overflow-hidden rounded-2xl">
                        <div className="border-b border-line/10 bg-stage/60 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold sm:px-5">
                          {lang === "zh"
                            ? section.table.zhCaption
                            : section.table.enCaption}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-line/12 bg-stage/35 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                {(lang === "zh"
                                  ? section.table.zhHeaders
                                  : section.table.enHeaders
                                ).map((hdr, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-4 py-3 sm:px-5"
                                  >
                                    {hdr}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line/10">
                              {(lang === "zh"
                                ? section.table.zhRows
                                : section.table.enRows
                              ).map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="transition hover:bg-stage/30"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3 align-top leading-relaxed sm:px-5 ${
                                        cIdx === 0
                                          ? "font-semibold text-ink whitespace-nowrap"
                                          : "text-ink-secondary"
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Bullets */}
                    {bullets && bullets.length > 0 && (
                      <ul className="surface-plate mt-5 space-y-2.5 rounded-2xl p-5 text-[15px] leading-relaxed text-ink-secondary">
                        {bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tokens.bgDot}`}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Literary Close-Reading Quote */}
                    {section.quote && (
                      <figure
                        className={`mt-6 rounded-2xl border-l-4 bg-stage/70 p-5 sm:p-6 ${tokens.quoteBorder}`}
                      >
                        <div className="flex items-start gap-3">
                          <Quote
                            className={`mt-0.5 h-5 w-5 shrink-0 ${tokens.text}`}
                          />
                          <div>
                            <blockquote className="font-cormorant text-xl italic leading-relaxed text-ink sm:text-[1.32rem]">
                              {lang === "zh"
                                ? section.quote.zhText
                                : section.quote.enText}
                            </blockquote>
                            <figcaption className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                              {lang === "zh"
                                ? section.quote.zhSource
                                : section.quote.enSource}
                            </figcaption>
                            <p className="mt-3 border-t border-line/10 pt-3 text-sm leading-relaxed text-ink-secondary">
                              {lang === "zh"
                                ? section.quote.zhAnalysis
                                : section.quote.enAnalysis}
                            </p>
                          </div>
                        </div>
                      </figure>
                    )}

                    {/* Standard Callout */}
                    {section.callout && (
                      <div
                        className={`mt-5 rounded-2xl border p-5 ${tokens.callout}`}
                      >
                        <div
                          className={`text-xs font-semibold uppercase tracking-[0.16em] ${tokens.text}`}
                        >
                          {lang === "zh"
                            ? section.callout.zhTitle
                            : section.callout.enTitle}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {lang === "zh"
                            ? section.callout.zhBody
                            : section.callout.enBody}
                        </p>
                      </div>
                    )}

                    {/* Collapsible Spoiler-Gated Deep Dive */}
                    {section.spoilerDeepDive && (
                      <div className="mt-6 overflow-hidden rounded-2xl border border-cinnabar/30 bg-surface">
                        <button
                          type="button"
                          aria-expanded={spoilerOpen}
                          onClick={() => toggleSpoiler(section.id)}
                          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-stage/55"
                        >
                          <div className="min-w-0">
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cinnabar">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              <span>
                                {lang === "zh"
                                  ? section.spoilerDeepDive.zhWarning
                                  : section.spoilerDeepDive.enWarning}
                              </span>
                            </div>
                            <div className="mt-1 text-sm font-semibold text-ink sm:text-[15px]">
                              {lang === "zh"
                                ? section.spoilerDeepDive.zhTrigger
                                : section.spoilerDeepDive.enTrigger}
                            </div>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                              spoilerOpen ? "rotate-180 text-cinnabar" : ""
                            }`}
                          />
                        </button>

                        {spoilerOpen && (
                          <div className="space-y-3 border-t border-line/10 bg-stage/35 px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                            {(lang === "zh"
                              ? section.spoilerDeepDive.zhParagraphs
                              : section.spoilerDeepDive.enParagraphs
                            ).map((sp, spIdx) => (
                              <p key={spIdx}>{sp}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Deep Links into Specific Exhibition Entries */}
                    {section.deepLinks && section.deepLinks.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {section.deepLinks.map((dl) => (
                          <Link
                            key={dl.href}
                            href={dl.href}
                            className="surface-plate inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-ink transition hover:border-gold/50 hover:text-gold sm:text-[13px]"
                          >
                            <Compass className="h-3.5 w-3.5 text-gold" />
                            <span>{lang === "zh" ? dl.zhLabel : dl.enLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* FAQ Accordion (Semantic <details> so all answers render in static HTML) */}
            {guide.faqs.length > 0 && (
              <section
                id="guide-faq"
                className="mt-14 scroll-mt-24 border-t border-line/10 pt-10"
              >
                <h2 className="font-cinzel text-2xl font-bold text-ink">
                  {t("Frequently Asked Questions", "常见疑问精答")}
                </h2>
                <div className="mt-5 space-y-3">
                  {guide.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="surface-plate group overflow-hidden rounded-2xl"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-ink transition hover:bg-stage/45 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                        <span>{lang === "zh" ? faq.zhQ : faq.enQ}</span>
                        <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-open:rotate-180 group-open:text-gold" />
                      </summary>
                      <div className="border-t border-line/10 px-5 py-4 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh" ? faq.zhA : faq.enA}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Editorial Verification & Source Note */}
            <aside className="surface-plate mt-10 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {t("Editorial Verification & Source Note", "考据校对与作者说明")}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {t(
                  `Prepared and canon-verified by ${EDITORIAL_AUTHOR} against original Chinese web serial editions and licensed English terminology. Spot a chapter discrepancy or translation nuance?`,
                  "本文由 Yu Dual（MERIDIAN 编校台）对照起点中文网原著文本与官方英文译名逐条校对整理。如发现细节偏差或译名补充建议，欢迎随时联系勘误。"
                )}{" "}
                <Link
                  href="/about#editorial-standards"
                  className="font-medium text-gold hover:underline"
                >
                  {t("Read editorial standards", "查看编校规范")}
                </Link>
                {" · "}
                <Link
                  href="/contact"
                  className="font-medium text-gold hover:underline"
                >
                  {t("Submit a correction", "提交勘误反馈")}
                </Link>
              </p>
            </aside>

            {/* Interactive Exhibition CTA */}
            <div
              className={`mt-12 rounded-2xl p-6 sm:p-8 ${tokens.plate}`}
            >
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <div
                    className={`text-xs font-semibold uppercase tracking-[0.18em] ${tokens.text}`}
                  >
                    {t("Interactive Visual Companion", "搭配交互式图鉴阅读")}
                  </div>
                  <h3 className="mt-1.5 font-cinzel text-xl font-bold text-ink">
                    {lang === "zh" ? guide.zhCtaLabel : guide.enCtaLabel}
                  </h3>
                </div>
                <Link
                  href={guide.ctaHref}
                  className={`${tokens.btn} inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold`}
                >
                  <span>{t("Open Interactive Atlas", "进入交互展厅")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Related Guides */}
            <section className="mt-14 border-t border-line/10 pt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("More Lore Guides", "继续阅读其他导读")}
                </h2>
                <Link
                  href="/guides"
                  className="text-sm font-medium text-gold hover:underline"
                >
                  {t("All Guides →", "全部导读 →")}
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {otherGuides.slice(0, 4).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/guides/${other.slug}`}
                    className="surface-plate group rounded-2xl p-5 transition hover:border-gold/45"
                  >
                    <div className="text-xs font-semibold text-gold">
                      {lang === "zh"
                        ? other.zhCategoryLabel
                        : other.enCategoryLabel}
                    </div>
                    <div className="mt-2 font-cinzel text-base font-bold text-ink group-hover:text-gold">
                      {lang === "zh" ? other.zhTitle : other.enTitle}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {lang === "zh" ? other.zhSubtitle : other.enSubtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Desktop Sidebar TOC */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="surface-plate rounded-2xl p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {t("On This Page", "本文结构目录")}
                </div>
                <ul className="mt-3.5 space-y-2 text-sm">
                  {guide.sections.map((sec) => {
                    const active = activeSectionId === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className={`block border-l-2 py-1 pl-3 text-[13px] leading-snug transition ${
                            active
                              ? `${tokens.quoteBorder} font-semibold text-ink`
                              : "border-line/15 text-ink-muted hover:border-line/40 hover:text-ink"
                          }`}
                        >
                          {lang === "zh" ? sec.zhHeading : sec.enHeading}
                        </a>
                      </li>
                    );
                  })}
                  {guide.faqs.length > 0 && (
                    <li>
                      <a
                        href="#guide-faq"
                        className="block border-l-2 border-line/15 py-1 pl-3 text-[13px] text-ink-muted transition hover:border-line/40 hover:text-ink"
                      >
                        {t("FAQ", "常见疑问")}
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              <div className="surface-plate rounded-2xl p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  {t("Companion Atlas", "关联交互展厅")}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {t(
                    "Jump straight into the interactive charts referenced throughout this monograph.",
                    "直接打开本文对照使用的可视化图鉴与交互实验室。"
                  )}
                </p>
                <Link
                  href={guide.ctaHref}
                  className={`${tokens.btn} mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold`}
                >
                  <span>{lang === "zh" ? guide.zhCtaLabel : guide.enCtaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 font-medium text-gold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("Back to All Guides", "返回导读目录")}</span>
          </Link>
          <Link href="/contact" className="text-ink-muted hover:text-ink">
            {t("Spot a detail to refine? Contact us", "发现勘误？欢迎联系反馈")}
          </Link>
        </div>
      </article>
    </>
  );
}
