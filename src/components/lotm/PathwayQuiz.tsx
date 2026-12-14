"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import { PATHWAYS } from "@/data/lotm";
import { LOTM_PATHWAYS_ZH } from "@/data/zh-lore";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { buildFocusHref, dispatchFocus, dispatchHashJump, pulseSectionHighlight } from "@/lib/focusBus";
import { useLanguage } from "@/context/LanguageContext";

type QuizPathwayId =
  | "fool"
  | "error"
  | "door"
  | "visionary"
  | "sun"
  | "darkness"
  | "demoness"
  | "red-priest";

interface QuizOption {
  id: string;
  en: string;
  zh: string;
  weights: Partial<Record<QuizPathwayId, number>>;
}

interface QuizQuestion {
  id: string;
  enPrompt: string;
  zhPrompt: string;
  options: QuizOption[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    enPrompt:
      "A sealed brass box washes onto Backlund’s misty riverbank whispering in an unknown tongue. Your first move?",
    zhPrompt:
      "一只镌刻诡异花纹的黄铜封印盒在贝克兰德迷雾河畔现身，盒内传出低语。你的第一反应是？",
    options: [
      {
        id: "q1-divine",
        en: "Cast a pendulum or dream divination before touching the latch.",
        zh: "绝不贸然触碰，先起灵摆占卜吉凶或入梦窥探源头。",
        weights: { fool: 3, door: 2 },
      },
      {
        id: "q1-observe",
        en: "Step into the crowd and watch who else comes looking for it.",
        zh: "退入人群静静充当观众，观察还有哪些势力在暗中盯梢。",
        weights: { visionary: 3, darkness: 2 },
      },
      {
        id: "q1-loophole",
        en: "Inspect the lock mechanism for a flaw to pry it open without triggering the curse.",
        zh: "仔细研究锁扣规则，寻找机制漏洞「偷天换日」白嫖盒内之物。",
        weights: { error: 3, door: 1 },
      },
      {
        id: "q1-purge",
        en: "Light a purifying flame or strike first to burn away whatever lurks inside.",
        zh: "点燃净化之火或抢先出手，直接焚毁潜伏在暗处的污秽。",
        weights: { sun: 3, "red-priest": 2 },
      },
    ],
  },
  {
    id: "q2",
    enPrompt:
      "You are cornered inside a gaslit cathedral with cultists closing in from both exits. What saves you?",
    zhPrompt:
      "煤气灯忽明忽暗的教堂内，狂热信徒已封死前后两道出口。什么能力最能带你翻盘？",
    options: [
      {
        id: "q2-escape",
        en: "Stepping sideways through a chalked door into thin air.",
        zh: "在墙壁绘出虚幻之门，直接穿墙遁入无人知晓的异空间。",
        weights: { door: 3, fool: 2 },
      },
      {
        id: "q2-conceal",
        en: "Melting into deep shadow where not even divine gaze can spot you.",
        zh: "融入彻底的夜幕与隐秘，在静谧之中逐一剥夺敌人感官。",
        weights: { darkness: 3, demoness: 2 },
      },
      {
        id: "q2-command",
        en: "Turning fear into discipline, rallying allies, and charging the choke point.",
        zh: "点燃狂热斗志与铁血战意，以碾压之势正面凿穿敌阵。",
        weights: { "red-priest": 3, sun: 2 },
      },
      {
        id: "q2-manipulate",
        en: "Planting a subtle suggestion so their leader suspects his own lieutenants.",
        zh: "悄然植入一丝心理暗示，让他们内部瞬间互相猜忌倒戈。",
        weights: { visionary: 3, error: 2 },
      },
    ],
  },
  {
    id: "q3",
    enPrompt:
      "Above the Grey Fog, you may claim one priceless gift. Which draws your hand?",
    zhPrompt:
      "若灰雾之上垂落三件禁忌珍宝，你的手会本能伸向哪一件？",
    options: [
      {
        id: "q3-fate",
        en: "A velvet mask able to fool fate, history, and watching eyes.",
        zh: "一张足以欺瞒宿命、历史与诸神凝视的千面帷幕。",
        weights: { fool: 3, error: 2 },
      },
      {
        id: "q3-mirror",
        en: "A frost-black hand mirror revealing every hidden desire in human hearts.",
        zh: "一面映照万物灾厄与人心深处最隐秘欲望的暗影魔镜。",
        weights: { demoness: 3, darkness: 2 },
      },
      {
        id: "q3-chart",
        en: "An ancient star chart mapping forgotten worlds beyond the Astral Barrier.",
        zh: "一卷记录星界之外未知星海与远古失落坐标的秘传星图。",
        weights: { door: 3, sun: 1 },
      },
      {
        id: "q3-crown",
        en: "A blazing bronze signet uniting broken banners into an invincible legion.",
        zh: "一枚熔铸着火焰与号令权柄的青铜战印，一呼百应。",
        weights: { "red-priest": 3, visionary: 1 },
      },
    ],
  },
  {
    id: "q4",
    enPrompt:
      "Remembering the Acting Method, how would people describe your legend years later?",
    zhPrompt:
      "践行“扮演法”多年后，流传在神秘学地下圈子里的关于你的传说会是？",
    options: [
      {
        id: "q4-enigmatic",
        en: "“Nobody ever saw his true face—only polite smiles and folded paper figurines.”",
        zh: "“从未有人见过他的真面目——世间只流传着礼貌的微笑与纸人残影。”",
        weights: { fool: 2, visionary: 2 },
      },
      {
        id: "q4-trickster",
        en: "“If the rules don’t favor you, check your pocket—he already rewrote the contract.”",
        zh: "“若契约出了漏洞，别惊讶——他早已悄然窃走了整场仪式的规则。”",
        weights: { error: 3, demoness: 1 },
      },
      {
        id: "q4-radiant",
        en: "“Wherever darkness festered, dawn broke in blinding gold and quiet resolve.”",
        zh: "“哪里滋生腐朽与黑暗，哪里便有炽烈晨曦与沉静守望。”",
        weights: { sun: 3, darkness: 2 },
      },
      {
        id: "q4-storm",
        en: "“A relentless strategist—deadly with flame, frost, and shattered mirrors alike.”",
        zh: "“要么是烈焰焚城的铁血统帅，要么是掌控灾厄寒冰的优雅猎手。”",
        weights: { "red-priest": 2, demoness: 2, door: 1 },
      },
    ],
  },
];

export function PathwayQuiz({
  standalone = false,
}: {
  standalone?: boolean;
} = {}) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [step, setStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<QuizPathwayId, number>>({
    fool: 0,
    error: 0,
    door: 0,
    visionary: 0,
    sun: 0,
    darkness: 0,
    demoness: 0,
    "red-priest": 0,
  });
  const [copied, setCopied] = useState(false);

  const isComplete = step >= QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[step];

  const winningId = useMemo<QuizPathwayId>(() => {
    let bestId: QuizPathwayId = "fool";
    let bestScore = -1;
    (Object.keys(scores) as QuizPathwayId[]).forEach((pid) => {
      if (scores[pid] > bestScore) {
        bestScore = scores[pid];
        bestId = pid;
      }
    });
    return bestId;
  }, [scores]);

  const resultPathway = useMemo(
    () => PATHWAYS.find((p) => p.id === winningId) ?? PATHWAYS[0],
    [winningId]
  );

  const resultSeq9 = useMemo(
    () =>
      resultPathway.sequences.find((s) => s.seq === 9) ??
      resultPathway.sequences[0],
    [resultPathway]
  );

  const resultZh = LOTM_PATHWAYS_ZH[resultPathway.id];

  const handleSelectOption = (option: QuizOption) => {
    setScores((prev) => {
      const next = { ...prev };
      (Object.keys(option.weights) as QuizPathwayId[]).forEach((k) => {
        next[k] = (next[k] ?? 0) + (option.weights[k] ?? 0);
      });
      return next;
    });
    setStep((s) => s + 1);
  };

  const handleReset = () => {
    setCopied(false);
    setStep(0);
    setScores({
      fool: 0,
      error: 0,
      door: 0,
      visionary: 0,
      sun: 0,
      darkness: 0,
      demoness: 0,
      "red-priest": 0,
    });
  };

  const handleInspectResultPillar = () => {
    if (standalone) {
      router.push(
        buildFocusHref("/novels/lord-of-the-mysteries", {
          section: "pathway",
          id: resultPathway.id,
          subId: "9",
        })
      );
      return;
    }
    dispatchHashJump("pathways");
    dispatchFocus({ section: "pathway", id: resultPathway.id, subId: "9" });
    const el = document.getElementById("pathways");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      pulseSectionHighlight("pathways");
    }
  };

  const handleCopyShare = async () => {
    const sharePath = standalone
      ? "/quiz/lotm-pathway"
      : "/novels/lord-of-the-mysteries#pathway-quiz";
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${sharePath}`
        : `https://yudual.net${sharePath}`;
    const text =
      lang === "zh"
        ? `我在 MERIDIAN《诡秘之主》图鉴测出了本命非凡途径：【${resultZh?.name ?? resultPathway.zhName}途径】——序列 9「${resultSeq9.zhName}」（${resultZh?.archetype ?? resultPathway.archetype}）。${shareUrl}`
        : `My Beyonder Affinity in MERIDIAN's Lord of the Mysteries Atlas: ${resultPathway.name} Pathway — Sequence 9 ${resultSeq9.name}! ${shareUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const progressPct = isComplete
    ? 100
    : Math.round(((step + 0.25) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section
      id="pathway-quiz"
      className={`relative border-b border-line/10 bg-canvas ${
        standalone ? "pb-12 pt-6 sm:pb-16 sm:pt-8" : "pb-10 pt-9 sm:pb-20 sm:pt-16"
      }`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {standalone ? (
          <Reveal>
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {t("Interactive Divination · Spoiler-Free", "趣味占卜 · 全程无剧透")}
              </span>
              <h1 className="mt-2 font-cinzel text-3xl font-bold tracking-wide text-ink sm:text-4xl lg:text-[2.65rem]">
                {t(
                  "Lord of the Mysteries Pathway Quiz",
                  "《诡秘之主》本命非凡途径占卜测试"
                )}
              </h1>
              <p className="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                {t(
                  "Four quick scenarios across misty Backlund reveal your innate Sequence 9 potion affinity.",
                  "回答 4 道零剧透的诡秘情景选择题，看看哪一份序列 9 魔药最契合你的天性。"
                )}
              </p>
            </div>
          </Reveal>
        ) : (
          <ExhibitionSectionHeader
            theme="gold"
            align="center"
            eyebrow={{
              en: "02B · Interactive Divination · Spoiler-Free",
              zh: "02B · 趣味占卜 · 全程无剧透",
            }}
            title={{
              en: "Discover Your Beyonder Pathway",
              zh: "测测你的本命非凡途径",
            }}
            description={{
              en: "Four quick scenarios across misty Backlund reveal your innate Sequence 9 potion affinity.",
              zh: "回答 4 道零剧透的诡秘情景选择题，看看哪一份序列 9 魔药最契合你的天性。",
            }}
          />
        )}

        <Reveal delay={0.1}>
          <div className="surface-plate-gold mt-8 overflow-hidden rounded-2xl">
            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-stage">
              <m.div
                initial={{ width: "6%" }}
                animate={{ width: `${progressPct}%` }}
                transition={SPRING_SNAPPY}
                className="h-full bg-gradient-to-r from-gold-dim via-gold to-gold-bright"
              />
            </div>

            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {!isComplete && currentQ ? (
                  <m.div
                    key={currentQ.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      <span>
                        {t(
                          `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`,
                          `第 ${step + 1} 题 / 共 ${QUIZ_QUESTIONS.length} 题`
                        )}
                      </span>
                      <span className="text-gold">
                        {t("Tap a choice", "选择你的直觉")}
                      </span>
                    </div>

                    <h3 className="mt-3 font-cinzel text-xl font-bold leading-snug text-ink sm:text-2xl">
                      {lang === "zh" ? currentQ.zhPrompt : currentQ.enPrompt}
                    </h3>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {currentQ.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(opt)}
                          className="group flex items-start justify-between gap-3 rounded-xl border border-line/12 bg-stage/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-gold/55 hover:bg-surface active:scale-[0.99]"
                        >
                          <span className="text-[15px] leading-relaxed text-ink">
                            {lang === "zh" ? opt.zh : opt.en}
                          </span>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                        </button>
                      ))}
                    </div>
                  </m.div>
                ) : (
                  <m.div
                    key="quiz-result"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                  >
                    <div
                      className="rounded-xl border border-gold/30 p-5 sm:p-6"
                      style={{
                        background: `linear-gradient(135deg, ${resultPathway.color}22 0%, transparent 65%)`,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                          <Sparkles className="h-3.5 w-3.5" />
                          {t("Divination Complete · Your Pathway", "占卜结果 · 本命途径")}
                        </span>
                        <span className="rounded-full border border-line/15 bg-surface px-3 py-0.5 text-xs font-medium text-ink-secondary">
                          {lang === "zh"
                            ? resultZh?.archetype ?? resultPathway.archetype
                            : resultPathway.archetype}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-line/20"
                          style={{ backgroundColor: resultPathway.color }}
                        />
                        <h3 className="font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                          {lang === "zh"
                            ? `${resultZh?.name ?? resultPathway.zhName}途径`
                            : `${resultPathway.name} Pathway`}
                        </h3>
                      </div>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-line/12 bg-surface/90 p-4">
                          <div className="text-xs font-semibold uppercase tracking-wider text-gold">
                            {t("Starting Potion · Seq 9", "初始魔药 · 序列 9")}
                          </div>
                          <div className="mt-1 font-cormorant text-2xl font-bold text-ink">
                            {lang === "zh"
                              ? resultSeq9.zhName
                              : resultSeq9.name}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                            {lang === "zh"
                              ? resultZh?.powers[9] ?? resultSeq9.power
                              : resultSeq9.power}
                          </p>
                        </div>

                        <div className="rounded-xl border border-line/12 bg-surface/90 p-4">
                          <div className="text-xs font-semibold uppercase tracking-wider text-gold">
                            {t("Acting Principle", "扮演守则")}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                            {lang === "zh"
                              ? resultZh?.actingTips?.[9] ??
                                resultZh?.shortRole ??
                                resultPathway.shortRole
                              : resultSeq9.actingTip ?? resultPathway.shortRole}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleInspectResultPillar}
                          className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold active:scale-95"
                        >
                          <span>
                            {t("Jump to My Pathway Pillar", "直达我的途径光柱")}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyShare}
                          className="surface-plate inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-ink hover:border-gold/50 active:scale-95"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-700 dark:text-emerald-300">
                                {t("Copied!", "已复制分享文案")}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>{t("Copy Result", "复制结果分享")}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-muted transition hover:text-ink active:scale-95"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>{t("Retake", "重测")}</span>
                        </button>
                      </div>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
