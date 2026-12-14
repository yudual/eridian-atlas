"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Sparkles } from "lucide-react";
import { PathwayQuiz } from "@/components/lotm/PathwayQuiz";
import { useLanguage } from "@/context/LanguageContext";
import { buildFocusHref } from "@/lib/focusBus";

const QUIZ_ARCHETYPES = [
  {
    id: "fool",
    pathway: "Fool Pathway",
    zhPathway: "愚者途径",
    seq9: "Seer",
    zhSeq9: "占卜家",
    sefirah: "Sefirah Castle",
    zhSefirah: "源堡",
    enStyle:
      "Preparation, spirit-pendulum divination, paper substitutes, and puppet mastery—never fighting unprepared.",
    zhStyle:
      "灵摆占卜、纸人替身、秘偶操纵与充分踩点，绝不打无准备之仗。",
  },
  {
    id: "error",
    pathway: "Error Pathway",
    zhPathway: "错误途径",
    seq9: "Marauder",
    zhSeq9: "偷盗者",
    sefirah: "Sefirah Castle",
    zhSefirah: "源堡",
    enStyle:
      "Exploiting loopholes, stealing abilities, decrypting hidden contracts, and parasitizing rivals' blind spots.",
    zhStyle:
      "窃取能力、篡改契约漏洞、寄生分身，专攻规则边缘与信息盲区。",
  },
  {
    id: "door",
    pathway: "Door Pathway",
    zhPathway: "门途径",
    seq9: "Apprentice",
    zhSeq9: "学徒",
    sefirah: "Sefirah Castle",
    zhSefirah: "源堡",
    enStyle:
      "Passing through walls, recording spells from witnesses, spatial blinking, and escaping impossible locks.",
    zhStyle:
      "穿墙遁逃、记录复制他人法术、空间闪现与星界漫游，机动性拉满。",
  },
  {
    id: "visionary",
    pathway: "Visionary Pathway",
    zhPathway: "空想家途径",
    seq9: "Spectator",
    zhSeq9: "观众",
    sefirah: "Chaos Sea",
    zhSefirah: "混沌海",
    enStyle:
      "Reading micro-expressions, planting subtle psychological cues, soothing madness, and scripting outcomes from behind the curtain.",
    zhStyle:
      "洞悉微表情、心理暗示引导、精神安抚与幕后执笔，最优雅的控场派。",
  },
  {
    id: "sun",
    pathway: "Sun Pathway",
    zhPathway: "太阳途径",
    seq9: "Bard",
    zhSeq9: "歌颂者",
    sefirah: "Chaos Sea",
    zhSefirah: "混沌海",
    enStyle:
      "Purifying corrupted darkness, empowering allies with sacred hymns, notarizing ironclad contracts, and burning shadows.",
    zhStyle:
      "圣歌增幅、炽阳净化驱散污秽与公平公证，正统团队不可或缺的光源。",
  },
  {
    id: "darkness",
    pathway: "Darkness Pathway",
    zhPathway: "黑暗途径",
    seq9: "Sleepless",
    zhSeq9: "不眠者",
    sefirah: "Eternal Darkness",
    zhSefirah: "永暗之河",
    enStyle:
      "Thriving at midnight, lulling targets into slumber, concealing secrets from divination, and walking unseen through shadow.",
    zhStyle:
      "深夜越战越强、安眠催眠、隐秘隔绝占卜与影中行军，最稳健的守夜专家。",
  },
  {
    id: "demoness",
    pathway: "Demoness Pathway",
    zhPathway: "魔女途径",
    seq9: "Assassin",
    zhSeq9: "刺客",
    sefirah: "City of Calamity",
    zhSefirah: "灾祸之城",
    enStyle:
      "Lethal first strikes, black flames, frost curses, mirror substitutions, and turning charm into razor-sharp misdirection.",
    zhStyle:
      "极致潜行刺杀、黑焰冰霜咒术与镜面替身，兼具爆发输出与幻术诡变。",
  },
  {
    id: "red-priest",
    pathway: "Red Priest Pathway",
    zhPathway: "红祭司途径",
    seq9: "Hunter",
    zhSeq9: "猎人",
    sefirah: "City of Calamity",
    zhSefirah: "灾祸之城",
    enStyle:
      "Tracking prey across terrain, laying incendiary traps, provoking rivals into fatal mistakes, and commanding armies as one flame.",
    zhStyle:
      "陷阱追踪、精准挑衅破防、火焰爆破与军团统帅，正面战场最凶悍的统御者。",
  },
];

const QUIZ_FAQS = [
  {
    enQ: "Are the Lord of the Mysteries pathway quiz results spoiler-free?",
    zhQ: "这个《诡秘之主》途径测试会有后期剧透吗？",
    enA: "Yes. Every scenario focuses on street-level Backlund instincts and Sequence 9 potion themes so new readers can safely take the quiz before finishing Volume 1.",
    zhA: "全程无剧透。所有情景题均围绕早期贝克兰德风格与序列 9 入门魔药特质设计，新读者也可放心体验。",
  },
  {
    enQ: "Why does the quiz match 8 flagship pathways when the novel has 22 Beyonder Pathways?",
    zhQ: "原著有 22 条非凡途径，为什么测试结果重点匹配这 8 条核心途径？",
    enA: "These eight pathways (Fool, Error, Door, Visionary, Sun, Darkness, Demoness, and Red Priest) represent the sharpest playstyle archetypes across Sefirah Castle, Chaos Sea, Eternal Darkness, and City of Calamity. From your result, you can jump straight into the full 22-Pathway Matrix to inspect all 22 lanes and their neighboring pathways.",
    zhA: "这 8 条途径覆盖了源堡、混沌海、永暗之河与灾祸之城四大最具代表性的行为原型；测出结果后点击下方按钮，即可一键进入完整的 22 条非凡途径图谱查看其余 14 条及相邻途径。",
  },
  {
    enQ: "Can I switch pathways after choosing my Sequence 9 potion?",
    zhQ: "选定序列 9 魔药之后，后续还能换途径吗？",
    enA: "Only at High Sequences (typically Sequence 4 Demigod or above) and strictly between neighboring pathways sharing the same Sefirah—such as Fool, Error, and Door, or Red Priest and Demoness. Switching too early or across non-neighboring groups causes loss of control.",
    zhA: "只能在迈入序列 4 半神以上高序列后，于同一源质组内的相邻途径间切换（如愚者、错误、门之间，或红祭司与魔女之间）；低序列跨途极易失控。",
  },
];

export function LotmQuizPageContent() {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-canvas text-ink">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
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
          <span className="text-ink-secondary">
            {t("Pathway Quiz", "非凡途径测试")}
          </span>
        </nav>
      </div>

      {/* Interactive Quiz Widget */}
      <PathwayQuiz standalone />

      {/* Editorial Artwork */}
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        <figure className="surface-plate overflow-hidden rounded-2xl">
          <div className="aspect-[21/9] w-full overflow-hidden bg-stage">
            <img
              src="/images/art/lotm-hero.webp"
              alt={t(
                "Black and gold tarot-inspired illustration for the Lord of the Mysteries Beyonder Pathway Quiz",
                "《诡秘之主》黑金塔罗风非凡途径测试题图"
              )}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="border-t border-line/10 px-4 py-2.5 text-xs text-ink-muted sm:px-5">
            {t(
              "Original MERIDIAN tarot key art accompanying the 22-Pathway Sequence 9 Aptitude Test.",
              "MERIDIAN 原创《诡秘之主》序列 9 契合度占卜测试题图。"
            )}
          </figcaption>
        </figure>
      </div>

      {/* Rich Companion Content for Topical Depth & SEO */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <section>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {t("Archetype Breakdown", "途径原型速查对照")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
            {t(
              "The 8 Core Beyonder Playstyles in the Quiz",
              "八大核心非凡途径性格与能力对照表"
            )}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-ink-secondary">
            {t(
              "In Cuttlefish That Loves Diving’s Lord of the Mysteries, choosing a Sequence 9 potion is not merely picking a combat class—it is signing a lifelong contract with a specific philosophy under the Acting Method. Compare the eight primary pathways featured in our divination quiz below, or click any pathway to open its complete Sequence 9-to-0 ladder.",
              "在《诡秘之主》的世界观里，选择序列 9 魔药不只是挑一个战斗职业，更意味着要以「扮演法」长期践行该途径的核心哲学。下表梳理了本次测试对应的八大典型途径与 Sequence 9 起点，点击名称可直接跳转展厅查看全十阶魔药："
            )}
          </p>

          <div className="surface-plate mt-6 overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line/12 bg-stage/50 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    <th className="px-4 py-3 sm:px-5">
                      {t("Pathway", "途径名称")}
                    </th>
                    <th className="px-4 py-3 sm:px-5">
                      {t("Seq 9 Start", "序列 9 起点")}
                    </th>
                    <th className="px-4 py-3 sm:px-5">
                      {t("Sefirah Group", "所属源质组")}
                    </th>
                    <th className="px-4 py-3 sm:px-5">
                      {t("Playstyle & Instinct", "核心风格与直觉")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/10">
                  {QUIZ_ARCHETYPES.map((row) => (
                    <tr key={row.id} className="transition hover:bg-stage/35">
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5">
                        <Link
                          href={buildFocusHref("/novels/lord-of-the-mysteries", {
                            section: "pathway",
                            id: row.id,
                            subId: "9",
                          })}
                          className="text-gold hover:underline"
                        >
                          {lang === "zh" ? row.zhPathway : row.pathway} →
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink sm:px-5">
                        {lang === "zh" ? row.zhSeq9 : row.seq9}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-ink-muted sm:px-5">
                        {lang === "zh" ? row.zhSefirah : row.sefirah}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-ink-secondary sm:px-5">
                        {lang === "zh" ? row.zhStyle : row.enStyle}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How the 22 Pathways Cluster */}
        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <Sparkles className="h-4 w-4" />
              <span>{t("Beyond the 8 Quiz Results", "不止于这 8 条途径")}</span>
            </div>
            <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
              {t("Explore All 22 Beyonder Pathways", "查看全部 22 条完整非凡途径")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t(
                "Want to inspect Sailor, Savant, Monster, Apothecary, Lawyer, Arbiter, or Corpse Collector? Open the interactive 22-Pathway Sanctuary to filter by Sefirah group, simulate the Acting Method, and trace every Sequence from 9 down to 0.",
                "想看水手、通识者、怪物、药师、律师、仲裁人或收尸人的全序列魔药名称与核心能力？打开完整的 22 途径互动图谱即可按源质筛选并体验扮演法。"
              )}
            </p>
            <Link
              href="/novels/lord-of-the-mysteries#pathways"
              className="btn-luxury-gold mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t("Open 22 Pathways Chart", "打开 22 条途径全图")}</span>
            </Link>
          </div>

          <div className="surface-plate rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              <BookOpen className="h-4 w-4" />
              <span>{t("Deep Reading Companion", "深度理论导读")}</span>
            </div>
            <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
              {t(
                "Acting Method & Neighboring Pathways",
                "扮演法与相邻途径互换全解"
              )}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t(
                "Learn why drinking a potion without acting invites madness, how the Three Laws of Beyonder Characteristics drive black-market wars, and which neighboring pathways can be switched safely at Sequence 4.",
                "深入理解为什么不按扮演法消化魔药会失控、非凡特性三大定律如何塑造黑市与教会博弈，以及序列 4 跨途径互换的完整分组表。"
              )}
            </p>
            <Link
              href="/guides/lotm-acting-method-and-neighboring-pathways"
              className="surface-plate mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-ink hover:border-gold/50 hover:text-gold"
            >
              <span>{t("Read Deep Guide", "阅读深度解析")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* FAQ Accordion (Semantic <details> so all answers render in static HTML) */}
        <section className="mt-12 border-t border-line/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-cinzel text-2xl font-bold text-ink">
              {t("Pathway Quiz FAQ", "途径测试常见问题")}
            </h2>
            <Link
              href="/quiz/dao-bizarre"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-talisman hover:underline"
            >
              <span>{t("Try the Da Nuo Fate Quiz →", "也试试《道诡异仙》大傩命格测试 →")}</span>
            </Link>
          </div>
          <div className="mt-5 space-y-3">
            {QUIZ_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="surface-plate group overflow-hidden rounded-2xl"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-ink transition hover:bg-stage/45 sm:text-[15px] [&::-webkit-details-marker]:hidden">
                  <span>{lang === "zh" ? faq.zhQ : faq.enQ}</span>
                  <span className="shrink-0 font-mono text-xs text-gold transition-transform group-open:rotate-45">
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
