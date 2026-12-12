"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, RotateCcw, Share2, Sparkles } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { TalismanSealStamp } from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { DAO_QUIZ_QUESTIONS, DAO_QUIZ_RESULTS } from "@/data/dao";

export function DaoFactionQuiz({ standalone = false }: { standalone?: boolean }) {
  const { lang, t } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalCount = DAO_QUIZ_QUESTIONS.length;
  const allAnswered = answeredCount === totalCount;

  const result = useMemo(() => {
    const scores: Record<string, number> = {};
    for (const q of DAO_QUIZ_QUESTIONS) {
      const chosenId = answers[q.id];
      const opt = q.options.find((o) => o.id === chosenId);
      if (!opt) continue;
      for (const [k, w] of Object.entries(opt.weights)) {
        scores[k] = (scores[k] ?? 0) + w;
      }
    }
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const winnerId = sorted[0]?.[0] ?? "xinsu";
    return DAO_QUIZ_RESULTS[winnerId] ?? DAO_QUIZ_RESULTS.xinsu;
  }, [answers]);

  const handleCopyResult = async () => {
    const sharePath = "/quiz/dao-bizarre";
    const shareUrl =
      typeof window !== "undefined" && window.location.origin
        ? `${window.location.origin}${sharePath}`
        : `https://yudual.net${sharePath}`;
    const text =
      lang === "zh"
        ? `我在 MERIDIAN《道诡异仙》大傩试炼测出命格：【${result.title.zh}】（${result.sect.zh} · 识骗定力 ${result.trollResistance}%）。测测你的大傩道统：${shareUrl}`
        : `My Da Nuo Fate in MERIDIAN's Dao of the Bizarre Immortal Trial: ${result.title.en} (${result.sect.en} · Deception Guard ${result.trollResistance}%). Test yours: ${shareUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(
        lang === "zh" ? "复制下方测试结果分享：" : "Copy your quiz result below:",
        text
      );
    }
  };

  return (
    <section
      id="dao-quiz"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="talisman"
          eyebrow={{
            en: "02C · Da Nuo Fate Trial",
            zh: "02C · 入大傩，你会坐在哪一桌？",
          }}
          title={{
            en: "Which Path Claims Your Sanity in Da Nuo?",
            zh: "五关抉择 · 看看你的归属道统与必付代价",
          }}
          description={{
            en: "Five folk-horror dilemmas to see which sect or Siming lineage marks you—and how much you resist Sitting Oblivion.",
            zh: "走过五场大傩凶险抉择，看看最后落入哪一派门墙、背上什么代价，又有多大定力不被坐忘道耍进局里。",
          }}
          rightSlot={
            <span className="rounded-xl border border-talisman/30 bg-surface px-3.5 py-2 font-mono text-xs font-semibold text-talisman">
              {answeredCount} / {totalCount}
            </span>
          }
        />

        <Reveal delay={0.08} className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="space-y-6">
              {DAO_QUIZ_QUESTIONS.map((q, qIdx) => (
                <div
                  key={q.id}
                  className="border-b border-line/10 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider text-talisman">
                    {t(`Dilemma 0${qIdx + 1}`, `第 0${qIdx + 1} 关抉择`)}
                  </div>
                  <h3 className="mt-1 font-cinzel text-base font-bold text-ink sm:text-lg">
                    {lang === "zh" ? q.prompt.zh : q.prompt.en}
                  </h3>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const active = answers[q.id] === opt.id;
                      const handleCopyResult = async () => {
    const sharePath = "/quiz/dao-bizarre";
    const shareUrl =
      typeof window !== "undefined" && window.location.origin
        ? `${window.location.origin}${sharePath}`
        : `https://yudual.net${sharePath}`;
    const text =
      lang === "zh"
        ? `我在 MERIDIAN《道诡异仙》大傩试炼测出命格：【${result.title.zh}】（${result.sect.zh} · 识骗定力 ${result.trollResistance}%）。测测你的大傩道统：${shareUrl}`
        : `My Da Nuo Fate in MERIDIAN's Dao of the Bizarre Immortal Trial: ${result.title.en} (${result.sect.en} · Deception Guard ${result.trollResistance}%). Test yours: ${shareUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(
        lang === "zh" ? "复制下方测试结果分享：" : "Copy your quiz result below:",
        text
      );
    }
  };

  return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: opt.id,
                            }));
                            setSubmitted(false);
                          }}
                          className={`rounded-xl border p-3.5 text-left text-xs leading-relaxed transition sm:text-sm ${
                            active
                              ? "border-talisman/55 bg-talisman/12 font-semibold text-ink"
                              : "border-line/12 bg-surface text-ink-secondary hover:border-talisman/35 hover:text-ink"
                          }`}
                        >
                          {lang === "zh" ? opt.text.zh : opt.text.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/12 pt-5">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setSubmitted(true)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                  allAnswered
                    ? "btn-luxury-talisman"
                    : "cursor-not-allowed border border-line/15 bg-stage text-ink-muted"
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {allAnswered
                    ? t("Reveal My Da Nuo Fate", "揭晓我的大傩命格")
                    : t(
                        `Answer ${totalCount - answeredCount} more`,
                        `还差 ${totalCount - answeredCount} 题`
                      )}
                </span>
              </button>

              {(answeredCount > 0 || submitted) && (
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line/15 bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t("Reset Trial", "重置测试")}</span>
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {submitted && (
                <m.div
                  key={result.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="surface-plate-talisman mt-6 rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/12 pb-4">
                    <div className="flex items-center gap-3">
                      <TalismanSealStamp char={result.sealChar} size="lg" />
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-talisman">
                          {lang === "zh" ? result.sect.zh : result.sect.en}
                        </span>
                        <h4 className="font-cinzel text-xl font-bold text-ink sm:text-2xl">
                          {lang === "zh" ? result.title.zh : result.title.en}
                        </h4>
                      </div>
                    </div>

                    <div className="rounded-xl border border-talisman/30 bg-surface px-3.5 py-2 text-right">
                      <div className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-muted">
                        {t("Deception Guard", "识骗定力")}
                      </div>
                      <div className="font-mono text-lg font-bold text-talisman">
                        {result.trollResistance}%
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {lang === "zh" ? result.summary.zh : result.summary.en}
                  </p>

                  <div className="mt-4 rounded-xl border border-talisman/25 bg-talisman/8 p-3.5 text-xs font-medium text-talisman">
                    {lang === "zh"
                      ? result.costWarning.zh
                      : result.costWarning.en}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-4">
                    <span className="text-xs text-ink-muted">
                      {standalone
                        ? t(
                            "Share your Da Nuo verdict with fellow readers.",
                            "复制大傩命格战绩，邀请书友一起测一测。"
                          )
                        : t(
                            "Challenge friends on the standalone Da Nuo Trial page.",
                            "分享给书友测一测谁最不容易被坐忘道骗进局。"
                          )}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyResult}
                      className="btn-luxury-talisman inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{t("Result Copied!", "已复制分享文案")}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          <span>{t("Copy Result to Share", "复制结果去分享")}</span>
                        </>
                      )}
                    </button>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
