"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Eye, HeartHandshake, Hospital, Scale, Sparkles } from "lucide-react";
import {
  ExhibitionHero,
  type HeroPlateConfig,
} from "@/components/exhibition/ExhibitionHero";
import {
  type CoreLawItem,
  ExhibitionCoreLaws,
} from "@/components/exhibition/ExhibitionOverviewBlocks";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { TalismanSealStamp } from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  COST_LEDGER_ROWS,
  DAO_CORE_LAWS,
  DAO_STORY_STAGES,
  REALITY_MIRROR_SCENES,
} from "@/data/dao";

const DAO_HERO_PLATE: HeroPlateConfig = {
  title: { en: "Four Layers of Da Nuo & Baiyu", zh: "大傩四重宇宙裂隙图卷" },
  hint: { en: "Tap Seals", zh: "点击印章" },
  imageSrc: "/images/art/dao-hero.webp",
  imageAlt: {
    en: "Li Huowang standing between Da Nuo folk horror and White Tower Asylum",
    zh: "李火旺立于大傩民俗诡域与现代白塔医院裂隙之间",
  },
  pinStyle: "seal",
  defaultNodeId: "li-huowang",
  frameClass: "border-talisman/35 bg-[#151013] text-[#F5EDE9]",
  headerTextClass: "text-[#B8A9AD]",
  hintTextClass: "text-[#E697A4]",
  captionBgClass: "bg-[#0F0B0D]/90",
  gradientBottomClass: "from-[#151013] via-transparent to-black/25",
  pinActiveClass:
    "scale-110 border-[#F6C8D0] bg-[#8F2D42] text-[#FDFBF7] shadow-[0_0_16px_rgba(212,122,136,0.85)]",
  pinIdleClass:
    "border-[#D47A88]/60 bg-[#151013]/85 text-[#F2D8DC] hover:scale-110 hover:border-[#F6C8D0]",
  mobileActivePillClass: "border-[#D47A88] bg-[#8F2D42]/30 text-[#F6C8D0]",
  mobileIdlePillClass: "border-white/15 bg-white/5 text-[#C8BCB8]",
  annotationTitleClass: "text-[#E697A4]",
  renderSealStamp: (node, lang) => {
    const char = node.seal
      ? lang === "zh"
        ? node.seal.zh
        : node.seal.en
      : "I";
    return <TalismanSealStamp char={char} size="sm" />;
  },
  nodes: [
    {
      id: "baiyu-gate",
      seal: { en: "I", zh: "京" },
      label: { en: "Baiyu Capital & Yak Gate", zh: "白玉京 · 牦之门" },
      left: "28%",
      top: "18%",
      note: {
        en: "Timeless chaos above the stars where 50 Heavenly Daos tangle via umbilical cords—shattered by Fu Shengtian's passing gaze.",
        zh: "繁星之上的无时间混沌，“无往亦无前”；福生天路过一瞥令大傩与众司命彻底疯癫。",
      },
    },
    {
      id: "li-huowang",
      seal: { en: "II", zh: "火" },
      label: { en: "Li Huowang (Xinsu)", zh: "李火旺 · 铜钱面罩" },
      left: "50%",
      top: "42%",
      note: {
        en: "Strayed One carrying Primordial Breath—hidden behind chained bronze coins while wielding Spine Sword and Profound Records.",
        zh: "身负先天一炁的心素；细旧铁链串就的铜钱面罩之下，既是最痛的凡人，也是未来的迷惘司命季灾。",
      },
    },
    {
      id: "danuo-folk",
      seal: { en: "III", zh: "傩" },
      label: { en: "Five Parallel Histories", zh: "大傩 · 五重并行历史" },
      left: "20%",
      top: "66%",
      note: {
        en: "Great Liang overlays unfallen Great Qi atop the same terrain; every folkloric miracle demands immediate flesh or sanity.",
        zh: "大梁、大齐、天陈并存于同一疆域不同历史维；民俗修真遵循“凡借异力，必剜血肉”。",
      },
    },
    {
      id: "spine-rift",
      seal: { en: "IV", zh: "骨" },
      label: { en: "Spine Sword & Xinpan", zh: "脊骨剑 · 心蟠锚点" },
      left: "44%",
      top: "74%",
      note: {
        en: "Forged from Zhuge Yuan's bones; tears spatial rifts between parallel histories and turns unshakeable belief into reality.",
        zh: "挚友诸葛渊遗骨所炼太虚剑，一剑劈开并行历史缝隙，亦是心素“化假为真”的信念支柱。",
      },
    },
    {
      id: "modern-ward",
      seal: { en: "V", zh: "院" },
      label: { en: "White Tower Projection", zh: "白塔医院 · 现世投影" },
      left: "78%",
      top: "44%",
      note: {
        en: "Not a cheap asylum dream—a lower-plane projection of Baiyu Capital sharing simultaneous wounds and causality.",
        zh: "并非廉价“全是幻觉”，而是白玉京在可理解维度下的真实投影；雨夜生火与扭灯罩皆同步改写大傩。",
      },
    },
  ],
};

const CORE_LAW_ITEMS: CoreLawItem[] = DAO_CORE_LAWS.map((law) => ({
  id: law.id,
  formula: law.formula,
  title: law.title,
  summary: law.summary,
  detail: law.detail,
}));

type PerspectiveMode = "ward" | "danuo" | "friendly";

function RealityFractureLab() {
  const { lang, t } = useLanguage();
  const [perspective, setPerspective] = useState<PerspectiveMode>("danuo");
  const [sceneIdx, setSceneIdx] = useState(0);

  const activeScene =
    REALITY_MIRROR_SCENES[sceneIdx] ?? REALITY_MIRROR_SCENES[0];

  return (
    <Reveal delay={0.1} className="mt-10 sm:mt-14">
      <div className="surface-plate rounded-2xl p-5 sm:p-8">
        <div className="border-b border-line/10 pb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-talisman">
            {t(
              "01C · Interactive Perception Lab",
              "01C ·「分不清」三重视角切换实验"
            )}
          </span>
          <h3 className="mt-1.5 font-cinzel text-xl font-bold text-ink sm:text-2xl">
            {t(
              "White Tower Ward ⇄ Da Nuo Realm ⇄ 'World Full of Love'",
              "白塔病房 ⇄ 大傩诡域 ⇄ 友善滤镜（这个世界充满了爱）"
            )}
          </h3>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-secondary">
            {t(
              "Toggle between clinical records, folkloric blood, and the fan-favorite wholesome euphemism filter—alongside the world's cold Give-and-Take Ledger.",
              "同一幕在病历本、大傩血肉现场与网友整活“友善版”滤镜下截然不同；右侧并附原著等价交换账簿。"
            )}
          </p>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Left: 3-Perspective Mirror */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  {
                    id: "ward",
                    icon: Hospital,
                    en: "White Tower Ward",
                    zh: "现代病房病历",
                  },
                  {
                    id: "danuo",
                    icon: Eye,
                    en: "Da Nuo Reality",
                    zh: "大傩民俗实录",
                  },
                  {
                    id: "friendly",
                    icon: HeartHandshake,
                    en: "Friendly Filter",
                    zh: "友善版滤镜",
                  },
                ] as const
              ).map((mode) => {
                const Icon = mode.icon;
                const active = perspective === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPerspective(mode.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? mode.id === "ward"
                          ? "border-ether/50 bg-ether/15 text-ether"
                          : mode.id === "friendly"
                          ? "border-jade/50 bg-jade/15 text-jade"
                          : "border-talisman/50 bg-talisman/15 text-talisman"
                        : "border-line/12 bg-stage/60 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{lang === "zh" ? mode.zh : mode.en}</span>
                  </button>
                );
              })}
            </div>

            <div className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {REALITY_MIRROR_SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    sceneIdx === idx
                      ? "border-talisman/50 bg-talisman/12 text-talisman"
                      : "border-line/10 bg-surface text-ink-muted hover:text-ink"
                  }`}
                >
                  {lang === "zh" ? sc.chapterRef.zh : sc.chapterRef.en}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={`${activeScene.id}-${perspective}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  perspective === "ward"
                    ? "border-ether/35 bg-ether/[0.06]"
                    : perspective === "friendly"
                    ? "border-jade/35 bg-jade/[0.06]"
                    : "surface-plate-talisman"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span
                    className={
                      perspective === "ward"
                        ? "text-ether"
                        : perspective === "friendly"
                        ? "text-jade"
                        : "text-talisman"
                    }
                  >
                    {lang === "zh"
                      ? activeScene.chapterRef.zh
                      : activeScene.chapterRef.en}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Sparkles className="h-3.5 w-3.5" />
                    {perspective === "ward"
                      ? t("Clinical Log", "病历记录")
                      : perspective === "friendly"
                      ? t("Euphemism Mode", "世界充满爱")
                      : t("Da Nuo Log", "大傩现场")}
                  </span>
                </div>
                <h4 className="mt-2 font-cinzel text-lg font-bold text-ink sm:text-xl">
                  {lang === "zh" ? activeScene.title.zh : activeScene.title.en}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-ink sm:text-[15px]">
                  {perspective === "ward"
                    ? lang === "zh"
                      ? activeScene.wardView.zh
                      : activeScene.wardView.en
                    : perspective === "friendly"
                    ? lang === "zh"
                      ? activeScene.friendlyView.zh
                      : activeScene.friendlyView.en
                    : lang === "zh"
                    ? activeScene.danuoView.zh
                    : activeScene.danuoView.en}
                </p>
                <div className="mt-4 border-t border-line/10 pt-3 text-sm leading-relaxed text-ink-secondary">
                  {lang === "zh" ? activeScene.note.zh : activeScene.note.en}
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Right: Give-and-Take Price Ledger */}
          <div className="min-w-0 lg:col-span-5">
            <div className="surface-stage-dao rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2 border-b border-line/12 pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-talisman">
                <Scale className="h-4 w-4" />
                <span>
                  {t("Da Nuo Price Ledger", "大傩等价交换账簿（得 / 付）")}
                </span>
              </div>

              <div className="mt-3.5 divide-y divide-line/10">
                {COST_LEDGER_ROWS.map((row) => (
                  <div key={row.id} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="text-[11px] font-semibold text-ink-muted">
                      {lang === "zh" ? row.school.zh : row.school.en}
                    </div>
                    <div className="mt-1 grid grid-cols-2 gap-3 text-xs sm:text-[13px]">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-ether">
                          {t("GAIN · ", "得：")}
                        </span>
                        <span className="font-medium text-ink">
                          {lang === "zh" ? row.gain.zh : row.gain.en}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-talisman">
                          {t("PRICE · ", "付：")}
                        </span>
                        <span className="font-medium text-ink">
                          {lang === "zh" ? row.price.zh : row.price.en}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function DaoHeroBanner() {
  return (
    <ExhibitionHero
      theme="talisman"
      ambientDensity={50}
      eyebrow={{
        en: "Exhibit 03 · Foxtail Quill",
        zh: "03 号展厅 · 狐尾的笔 著",
      }}
      title={{
        en: "DAO OF THE BIZARRE",
        zh: "道诡异仙 · 设定图鉴",
      }}
      pitch={{
        en: "50 Heavenly Daos · 5 Parallel Histories · When Madness Becomes the Last Shield",
        zh: "五十天道 · 五重历史 · 分不清真假，便以迷惘重塑乾坤",
      }}
      quote={{
        en: "“Mom!! I can't tell!! I truly can't tell what's real anymore!!”",
        zh: "“妈！！我分不清！！我是真的分不清啊啊啊！！”",
      }}
      stats={[
        { value: 50, label: { en: "Heavenly Daos", zh: "大衍五十天道" } },
        { value: 5, label: { en: "Parallel Histories", zh: "五重并行历史" } },
        { value: 1021, label: { en: "Canon Chapters", zh: "正文章节数" } },
      ]}
      ctas={[
        {
          label: { en: "Explore Siming Pantheon", zh: "探索白玉京司命" },
          targetHash: "siming-pantheon",
          variant: "primary",
        },
        {
          label: { en: "3D Triple-World Helix", zh: "三界三维投影实验室" },
          targetHash: "triple-world",
          variant: "secondary",
        },
      ]}
      plate={DAO_HERO_PLATE}
    />
  );
}

export function DaoOverviewContent() {
  const { lang } = useLanguage();

  return (
    <section className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Balanced 6-Stage Story Grid (3x2 on desktop, single smooth snap row on mobile) */}
        <Reveal>
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            <span>
              {lang === "zh"
                ? "全书六幕剧情脉络总览"
                : "Story at a Glance · Six Acts"}
            </span>
            <span className="text-talisman">
              {lang === "zh"
                ? "第 1 章 → 第 1021 章 · 官方五卷"
                : "Ch. 1 → Ch. 1,021 · 5 Official Vols"}
            </span>
          </div>

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {DAO_STORY_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="surface-plate flex h-full w-[82vw] max-w-[320px] shrink-0 snap-start flex-col justify-between rounded-2xl p-5 sm:w-auto sm:max-w-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-talisman">
                      {lang === "zh" ? stage.stageTag.zh : stage.stageTag.en}
                    </span>
                    <span className="font-mono text-ink-muted">
                      {lang === "zh" ? stage.chapters.zh : stage.chapters.en}
                    </span>
                  </div>
                  <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
                    {lang === "zh" ? stage.title.zh : stage.title.en}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {lang === "zh" ? stage.summary.zh : stage.summary.en}
                  </p>
                </div>

                <div className="mt-4 border-t border-line/10 pt-2.5 text-xs font-medium text-ink-muted">
                  {lang === "zh" ? stage.identity.zh : stage.identity.en}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <ExhibitionCoreLaws
          theme="talisman"
          heading={{
            en: "Three Iron Laws of Da Nuo (Tap to expand)",
            zh: "《道诡异仙》三大底层铁律（点击展开详情）",
          }}
          items={CORE_LAW_ITEMS}
          defaultOpenFirst
        />

        <RealityFractureLab />
      </div>
    </section>
  );
}
