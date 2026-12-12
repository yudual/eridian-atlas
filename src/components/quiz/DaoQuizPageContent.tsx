"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, ShieldAlert, Sparkles } from "lucide-react";
import { DaoFactionQuiz } from "@/components/dao/DaoFactionQuiz";
import { DAO_QUIZ_RESULTS } from "@/data/dao";
import { useLanguage } from "@/context/LanguageContext";

const DAO_QUIZ_FAQS = [
  {
    enQ: "Is the Da Nuo Fate Trial safe to take before finishing Dao of the Bizarre Immortal?",
    zhQ: "还没读完《道诡异仙》，做这个「大傩命格抉择」测试会被剧透吗？",
    enA: "Yes. The five dilemmas are framed around Da Nuo survival instincts—recognizing Mahjong tiles, dealing with the Surveillance Bureau, or paying physical prices—without spoiling endgame identities or final plot twists.",
    zhA: "可以放心体验。五关情景抉择主要围绕大傩江湖规矩、麻将牌局试探与监天司作风设计，不涉及后期大结局身份反转或关键剧透。",
  },
  {
    enQ: "Why does every result include a Cost Warning and a Sitting Oblivion Resistance score?",
    zhQ: "为什么每个道统结果都会标注「必付代价」和「抗坐忘道耍弄指数」？",
    enA: "Unlike standard cultivation novels where leveling up feels purely rewarding, Foxtail Quill's Da Nuo forces practitioners to pay in bodily mutilation, sanity, lifespan, or duty—while Sitting Oblivion Dao scammers constantly exploit people's blind spots.",
    zhA: "《道诡异仙》最大的魅力在于「力量必有代价」：借神通要挨刀、吃腐肉或折寿，而在大傩行走若没有极强的识局定力，转眼就会被坐忘道骗进连环局。",
  },
  {
    enQ: "How many lineages can you match with in this quiz?",
    zhQ: "这套测试一共覆盖了多少种大傩道统与结局分支？",
    enA: "Seven distinct outcomes: Heartless / Xin-Su (Li Huowang's path), Sitting Oblivion Dao (Three Dragons), Ao Jing Sect (Ba-Hui pain-siphoning), Surveillance Bureau, White Lotus Sect, Military Halberd Warpath, and Three Ancient Ones Causal Observer.",
    zhA: "共设七条代表性路线：心素信诚、坐忘道（大三元）、袄景教（窃痛登阶）、监天司、白莲教、兵家甲戟与三清因果观测者。",
  },
];

export function DaoQuizPageContent() {
  const { lang, t } = useLanguage();
  const outcomes = Object.values(DAO_QUIZ_RESULTS);

  return (
    <div className="bg-canvas text-ink">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted"
        >
          <Link href="/" className="hover:text-talisman">
            {t("Gallery", "主展厅")}
          </Link>
          <span>/</span>
          <Link
            href="/novels/dao-of-the-bizarre-immortal"
            className="hover:text-talisman"
          >
            {t("Dao of the Bizarre Immortal", "道诡异仙")}
          </Link>
          <span>/</span>
          <span className="text-ink-secondary">
            {t("Da Nuo Fate Quiz", "大傩命格测试")}
          </span>
        </nav>
      </div>

      {/* Editorial Intro + Artwork */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-talisman">
            {t("Interactive Folk-Horror Trial", "大傩民俗生存性格测试")}
          </span>
          <h1 className="mt-2 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
            {t(
              "Dao of the Bizarre Immortal: Which Da Nuo Path Claims You?",
              "《道诡异仙》大傩命格测试：你会落入哪一门道统？"
            )}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {t(
              "Step across the threshold between modern reality and Da Nuo's blood-red sky. Answer five tense survival dilemmas to discover your aligned sect, mandatory price, and resistance against Sitting Oblivion scams.",
              "穿过现代病房与大傩红月之间的裂隙，面对五场环环相扣的生存抉择，测出你的归属派系、修真代价与识破坐忘道骗局的定力指数。"
            )}
          </p>
        </div>

        <figure className="surface-plate mt-6 overflow-hidden rounded-2xl">
          <div className="aspect-[21/9] w-full overflow-hidden bg-stage">
            <img
              src="/images/art/dao-art-daqianlu.webp"
              alt={t(
                "Folk-horror bamboo scroll and talisman key art inspired by Dao of the Bizarre Immortal",
                "《道诡异仙》大千录竹简与大傩朱砂符箓主题原创插画"
              )}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="border-t border-line/10 px-4 py-2.5 text-xs text-ink-muted sm:px-5">
            {t(
              "Original MERIDIAN talisman key art for the Dao of the Bizarre Immortal Da Nuo Fate Trial.",
              "MERIDIAN 原创《道诡异仙》大千录与大傩命格试炼题图。"
            )}
          </figcaption>
        </figure>
      </div>

      {/* Interactive Quiz Widget */}
      <DaoFactionQuiz standalone />

      {/* Static All-Lineages Compendium */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <section>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-talisman">
            {t("All 7 Possible Fates", "七大归属道统全图鉴")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
            {t(
              "Sects, Prices & Sitting Oblivion Resistance Breakdown",
              "七大道统门墙、必付代价与抗骗指数详表"
            )}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-ink-secondary">
            {t(
              "Every faction in Foxtail Quill's universe operates on a grim ledger of trade-offs. Below are all seven outcomes you can unlock in the trial—explaining how each sect survives Da Nuo and what price its followers must pay.",
              "在狐尾的笔构建的大傩江湖里，没有任何力量是没有标价的。下表汇总了测试全部七种道统归属的生存法则与对应代价："
            )}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {outcomes.map((item) => (
              <div
                key={item.id}
                className="surface-plate flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-talisman">
                        {lang === "zh" ? item.sect.zh : item.sect.en}
                      </div>
                      <h3 className="mt-1 font-cinzel text-lg font-bold text-ink">
                        {lang === "zh" ? item.title.zh : item.title.en}
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-talisman/35 bg-talisman/10 font-serif text-lg font-bold text-talisman">
                      {item.sealChar}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {lang === "zh" ? item.summary.zh : item.summary.en}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-line/10 pt-3.5 text-xs">
                  <div className="flex items-start gap-2 text-cinnabar">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {lang === "zh" ? item.costWarning.zh : item.costWarning.en}
                    </span>
                  </div>
                  <div className="font-mono font-semibold text-ink-muted">
                    {t(
                      `Sitting Oblivion Resistance: ${item.trollResistance}/100`,
                      `抗坐忘道耍弄定力：${item.trollResistance}/100`
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Navigation Cards */}
        <section className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
              <Compass className="h-4 w-4" />
              <span>{t("Visual Atlas", "主展厅")}</span>
            </div>
            <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
              {t("Dao of the Bizarre Atlas", "《道诡异仙》视觉展厅")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t(
                "Explore the full Siming pantheon, 50 Heavenly Daos, and triple-world projection map.",
                "进入白玉京司命图谱、五十天道极性与三维投影宇宙全图。"
              )}
            </p>
            <Link
              href="/novels/dao-of-the-bizarre-immortal"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-talisman hover:underline"
            >
              <span>{t("Open Exhibition", "进入展厅")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
              <BookOpen className="h-4 w-4" />
              <span>{t("Companion Essay", "深度导读")}</span>
            </div>
            <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
              {t("Triple-World & Siming Guide", "三界投影与司命详解")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t(
                "Decode how Baiyu Capital, Da Nuo, and modern hospital life mirror one another.",
                "拆解白玉京、大傩与现代世界如何互为投影，以及残缺天道克制链。"
              )}
            </p>
            <Link
              href="/guides/dao-bizarre-triple-world-and-siming-explained"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-talisman hover:underline"
            >
              <span>{t("Read Guide", "阅读解析")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <Sparkles className="h-4 w-4" />
              <span>{t("Another Quiz", "另一套测试")}</span>
            </div>
            <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
              {t("LOTM Beyonder Pathway Quiz", "《诡秘之主》非凡途径测试")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t(
                "Prefer Victorian occult mystery? Discover which of the 22 Sequence 9 potions fits you.",
                "偏爱维多利亚蒸汽神秘学？去测测哪条序列 9 魔药途径最契合你。"
              )}
            </p>
            <Link
              href="/quiz/lotm-pathway"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
            >
              <span>{t("Take LOTM Quiz", "前往诡秘测试")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Semantic FAQ Section */}
        <section className="mt-12 border-t border-line/10 pt-10">
          <h2 className="font-cinzel text-2xl font-bold text-ink">
            {t("Da Nuo Fate Quiz FAQ", "大傩命格测试常见问题")}
          </h2>
          <div className="mt-5 space-y-3">
            {DAO_QUIZ_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="surface-plate group overflow-hidden rounded-2xl"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-ink transition hover:bg-stage/45 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                  <span>{lang === "zh" ? faq.zhQ : faq.enQ}</span>
                  <span className="shrink-0 font-mono text-xs text-talisman transition-transform group-open:rotate-45">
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
      </div>
    </div>
  );
}
