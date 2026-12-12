"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  Mail,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL } from "@/lib/seo";

export function AboutContent() {
  const { t } = useLanguage();

  const standards = [
    {
      icon: BookOpenCheck,
      title: t("Primary-Text Verification", "原著与官方译本双校"),
      body: t(
        "Every sequence table, primeval essence tier, venerable chronicle, and faction map is cross-checked directly against the original Chinese web serials and official English terminology so readers never run into garbled machine-translated wiki fragments.",
        "站内的每一份序列魔药表、真元境界梯、尊者编年史与势力关系图，均对照原著文本与官方译名逐条校验，避免机器翻译与二手传闻造成的设定失真。"
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Spoiler-Safe Onboarding", "零剧透渐进式导览"),
      body: t(
        "Classic Chinese web novels often span millions of words and dozens of intersecting factions. Our exhibitions separate foundational world rules from late-game reveals, helping new and returning readers orient themselves without ruining major plot twists.",
        "长篇经典网文往往动辄数百万字、势力体系盘根错节。我们将基础世界观铁律与高卷数关键信息分层编排，帮助新读者和二刷书友快速厘清脉络而不被关键剧透破坏阅读体验。"
      ),
    },
    {
      icon: Sparkles,
      title: t("Original Visual Craftsmanship", "原创交互图表与文章"),
      body: t(
        "Rather than copying plain wiki lists, MERIDIAN translates lore into interactive workspace tabs, SVG seal emblems, 6-axis combat radars, pathway switching matrices, and long-form bilingual companion essays written specifically for this archive.",
        "本站并非简单搬运百科词条，而是独立设计交互式工作区、矢量徽章、六维战力雷达、相邻途径互换矩阵以及配套的中英双语深度导读，让抽象设定真正实现「一图看懂」。"
      ),
    },
    {
      icon: Scale,
      title: t("Zero-Piracy & Creator Respect", "零盗版与正版支持原则"),
      body: t(
        "MERIDIAN hosts zero copyrighted chapters, EPUBs, or unauthorized third-party scans. All exhibits are original educational and transformative commentary designed to celebrate authors and direct readers to licensed platforms such as Qidian and WebNovel.",
        "MERIDIAN 坚决不提供任何小说正文章节、电子书资源或未授权插画。全部内容均为原创世界观梳理与文学评论，旨在致敬原作者并引导读者支持起点中文网、WebNovel 等正版渠道。"
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("About MERIDIAN Atlas", "关于 MERIDIAN Atlas")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
        {t(
          "An Independent Visual Archive for Chinese Web Fiction",
          "面向东方网文读者的独立视觉图鉴档案馆"
        )}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
        {t(
          "MERIDIAN Atlas (yudual.net) is an independent, bilingual literary reference project founded to make the sprawling worlds of Chinese web fiction immediately clear, searchable, and visually memorable.",
          "MERIDIAN Atlas（yudual.net）是一个独立运营的中英双语网文世界观图鉴项目，致力于将结构庞大、设定精密的东方网络文学体系整理为清晰、可交互、易于查证的视觉档案与深度导读。"
        )}
      </p>

      {/* Mission Card */}
      <section className="surface-plate-gold mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          <Compass className="h-4 w-4" />
          <span>{t("Why We Built MERIDIAN", "建站初衷与定位")}</span>
        </div>
        <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-ink-secondary">
          <p>
            {t(
              "Great web novels like Cuttlefish That Loves Diving’s Lord of the Mysteries and Gu Zhen Ren’s Reverend Insanity build intricate power ladders, cosmological laws, and philosophical parables across thousands of chapters. Yet readers jumping in—or returning after a hiatus—frequently struggle to keep track of 22 Sequence pathways, neighboring-group switching rules, Immortal Essence tiers, or the five historical regions.",
              "以爱潜水的乌贼《诡秘之主》与蛊真人《蛊真人》为代表的优秀作品，在数千章篇幅中构筑了极其严密的境界阶梯、宇宙规则与人物群像。然而无论新入坑的读者，还是隔一段时间重温的老书友，都常常在 22 条魔药途径、相邻途径互换、真元仙元换算或五域两天地理关系中迷失。"
            )}
          </p>
          <p>
            {t(
              "MERIDIAN bridges the gap between dense text wikis and casual reading. Every exhibition is curated in both English and Simplified Chinese so international readers and native Chinese fandoms can explore the same verified lore side by side.",
              "MERIDIAN 希望架起一座连接高密度文字设定与直观阅读体验的桥梁。站内所有核心展厅与导读文章均提供英文与简体中文双语视图，让海外读者与国内书友都能以最直观的方式理解同一套原著脉络。"
            )}
          </p>
        </div>
      </section>

      {/* Editorial Standards */}
      <section id="editorial-standards" className="mt-12 scroll-mt-24">
        <h2 className="font-cinzel text-2xl font-bold text-ink sm:text-[1.7rem]">
          {t("Editorial & Curation Standards", "编辑准则与内容规范")}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
          {t(
            "How we research, structure, and maintain every exhibition and guide published on this domain.",
            "每一座展厅与每一篇导读上线前，我们都遵循以下四项整理与校验标准："
          )}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {standards.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="surface-plate rounded-2xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/12 bg-stage text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-cinzel text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Exhibitions & Roadmap */}
      <section className="mt-12">
        <h2 className="font-cinzel text-2xl font-bold text-ink sm:text-[1.7rem]">
          {t("Live Exhibitions & Roadmap", "已开放展厅与后续规划")}
        </h2>
        <div className="surface-plate mt-5 space-y-4 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
          <p>
            {t(
              "Currently, MERIDIAN features three flagship interactive exhibitions, 9 dedicated Sefirot & Pathway Group dossiers, interactive alignment quizzes, and long-form companion lore guides:",
              "目前 MERIDIAN 已正式上线三座旗舰主题展厅、9 篇源质与途径分组独立档案、两套互动测试以及十余篇深度导读文章："
            )}
          </p>
          <ul className="space-y-2.5 pl-1">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>
                <Link
                  href="/novels/lord-of-the-mysteries"
                  className="font-semibold text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold"
                >
                  {t("Lord of the Mysteries Visual Atlas", "《诡秘之主》视觉展厅")}
                </Link>
                {" — "}
                {t(
                  "All 22 Beyonder Pathways (Sequence 9 to 0), 9 dedicated Sefirot & Great Old Ones dossiers, 5 Epochs stratigraphy, Tarot Club roster, and the interactive Pathway Quiz (/quiz/lotm-pathway).",
                  "覆盖 22 条非凡途径、9 大源质与旧日独立深度档案、五纪元历史地层、塔罗会成员档案及途径契合度测试（/quiz/lotm-pathway）。"
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cinnabar" />
              <span>
                <Link
                  href="/novels/reverend-insanity"
                  className="font-semibold text-ink underline decoration-cinnabar/40 underline-offset-4 hover:text-cinnabar"
                >
                  {t("Reverend Insanity Visual Atlas", "《蛊真人》视觉展厅")}
                </Link>
                {" — "}
                {t(
                  "Ranks 1–9 Primeval & Immortal Essence ladder, Tribulation cycles, Ten Rank 9 Venerables, iconic Gu & 6-axis combat lab, Five Regions & Two Heavens map, and Fang Yuan’s 500-year chronicle.",
                  "涵盖一至九转真元仙元阶梯、灾劫周期、十位九转尊者、传世名蛊与六维战力实验台、五域两天地理图及方源编年史。"
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-talisman" />
              <span>
                <Link
                  href="/novels/dao-of-the-bizarre-immortal"
                  className="font-semibold text-ink underline decoration-talisman/40 underline-offset-4 hover:text-talisman"
                >
                  {t("Dao of the Bizarre Immortal Visual Atlas", "《道诡异仙》视觉展厅")}
                </Link>
                {" — "}
                {t(
                  "Baiyu Capital Siming pantheon, 50 Heavenly Daos polarity chains, triple-world projection helix, five parallel histories topology, folklore origins, and the Da Nuo Fate Trial quiz (/quiz/dao-bizarre).",
                  "涵盖白玉京司命图谱、五十天道极性克制链、三维投影宇宙、五重并行历史拓扑、民俗考据及大傩命格抉择测试（/quiz/dao-bizarre）。"
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>
                <Link
                  href="/guides"
                  className="font-semibold text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold"
                >
                  {t("Lore Guides, Cross-Work Essays & Glossaries", "深度导读、跨作对比与术语专栏")}
                </Link>
                {" — "}
                {t(
                  "Long-form reading guides covering Volume 1 pacing, the Acting Method, Dao Marks, Five Epochs chronology, folk-horror origins, and Western-reader cultivation glossaries.",
                  "围绕第一卷阅读节奏、扮演法、道痕规律、五纪元编年、民俗原型与出海术语撰写的专题导读文章。"
                )}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Curatorial Methodology & Archive Changelog */}
      <section className="mt-12">
        <h2 className="font-cinzel text-2xl font-bold text-ink sm:text-[1.7rem]">
          {t("Curatorial Methodology & Archive Changelog", "编校方法论与档案更新日志")}
        </h2>
        <div className="surface-plate mt-5 space-y-4 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
          <p>
            {t(
              "MERIDIAN Atlas is curated and maintained by Yu Dual (contact@yudual.net). Before an exhibition or guide goes live, every proper noun, sequence formula, cultivation ceiling, and historical milestone is verified side by side against the original Qidian Chinese serials and official WebNovel English terminology to resolve common machine-translation errors found in informal fandom wikis.",
              "MERIDIAN Atlas 由站长 Yu Dual（contact@yudual.net）独立编校维护。每一座展厅与导读文章上线前，均对照起点中文网原著文本与 WebNovel 官方英文译名进行双语互校，重点修正社区流传的机翻错译（如人名、境界阶梯、司命对应关系等）。"
            )}
          </p>
          <ul className="space-y-2 border-t border-line/10 pt-4 text-sm">
            <li>
              <span className="font-mono font-semibold text-gold">2026-12-12</span>
              {" — "}
              {t(
                "Published 9 standalone Sefirot & Pathway Group dossiers, dedicated Dao Bizarre Fate Trial quiz (/quiz/dao-bizarre), Terms of Use, 5 new deep monographs, and original artwork across all guide pages.",
                "上线《诡秘之主》9 篇源质与途径分组独立深度档案、大傩命格测试独立页、使用条款页、5 篇全新长文导读，并为全站导读文章补全原创题图。"
              )}
            </li>
            <li>
              <span className="font-mono font-semibold text-gold">2026-12-10</span>
              {" — "}
              {t(
                "Launched the Dao of the Bizarre Immortal interactive exhibition alongside three dedicated Siming, Triple-World, and three-work comparison guides.",
                "正式开放《道诡异仙》视觉展厅及三篇配套深挖与跨作对比导读。"
              )}
            </li>
            <li>
              <span className="font-mono font-semibold text-gold">2026-12-06</span>
              {" — "}
              {t(
                "Added the /exhibitions directory, /about editorial charter, /quiz/lotm-pathway standalone tool, Tarot Club & Ten Venerables guides, and custom WebP illustrations.",
                "新增全站展厅目录、关于我们、诡秘途径测试独立页、塔罗会与十大尊者专篇及原创 WebP 插画。"
              )}
            </li>
            <li>
              <span className="font-mono font-semibold text-gold">2026-12-02</span>
              {" — "}
              {t(
                "Initial release of MERIDIAN Atlas featuring the Lord of the Mysteries and Reverend Insanity interactive exhibitions.",
                "MERIDIAN Atlas 首批上线《诡秘之主》与《蛊真人》双旗舰视觉展厅。"
              )}
            </li>
          </ul>
        </div>
      </section>

      {/* Independence, Transparency & Contact */}
      <section className="mt-12">
        <h2 className="font-cinzel text-2xl font-bold text-ink sm:text-[1.7rem]">
          {t("Independence, Advertising & Reader Corrections", "独立运营、广告声明与勘误联系")}
        </h2>
        <div className="surface-plate mt-5 space-y-4 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
          <p>
            {t(
              "MERIDIAN Atlas is completely free to read with no user logins, subscriptions, or paywalled charts. To cover static hosting, domain maintenance, and ongoing curation, the site integrates lightweight, policy-compliant display advertising via Google AdSense (disclosed in full on our Privacy Policy page).",
              "MERIDIAN Atlas 全站内容永久免费开放，无需登录注册或付费订阅。为覆盖域名、静态托管及长期整理维护成本，本站按合规标准接入轻量级 Google AdSense 展示广告（具体 Cookie 与数据说明见隐私政策页）。"
            )}
          </p>
          <p>
            {t(
              "Our archives evolve alongside reader feedback. If you spot a canon discrepancy, translation nuance, or broken diagram—or if you are a rightsholder with an inquiry—please contact the curator directly at ",
              "我们的图鉴会持续根据书友反馈修订完善。如果你发现原著细节偏差、译名争议、图表问题，或有版权沟通与合作需求，欢迎随时通过邮箱联系站长："
            )}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono font-semibold text-ink underline decoration-gold/50 underline-offset-4 hover:text-gold"
            >
              {CONTACT_EMAIL}
            </a>
            {t(".", "。")}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>{t("Contact & Submissions", "前往投稿与联系页")}</span>
            </Link>
            <Link
              href="/guides"
              className="surface-plate inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-ink hover:border-gold/50"
            >
              <span>{t("Read Lore Guides", "浏览深度导读")}</span>
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Links */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link href="/" className="font-medium text-gold hover:underline">
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <div className="flex flex-wrap gap-5 text-ink-muted">
          <Link href="/privacy" className="hover:text-ink">
            {t("Privacy Policy", "隐私政策")}
          </Link>
          <Link href="/terms" className="hover:text-ink">
            {t("Terms of Use", "使用条款")}
          </Link>
          <Link href="/copyright" className="hover:text-ink">
            {t("Copyright & DMCA", "版权声明")}
          </Link>
          <Link href="/contact" className="hover:text-ink">
            {t("Contact", "联系我们")}
          </Link>
        </div>
      </div>
    </div>
  );
}
