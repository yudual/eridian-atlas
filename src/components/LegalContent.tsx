"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function PrivacyContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        {t("PRIVACY & ADVERTISING DISCLOSURE", "隐私与广告披露")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        {t("Privacy Policy", "隐私政策")}
      </h1>
      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-[#B6BAC9] sm:p-8">
        <p>
          {t(
            "MERIDIAN Atlas is a static informational website. We do not require user registration, accounts, or personal data submissions to browse our exhibitions.",
            "MERIDIAN Atlas 是一个静态科普图鉴网站，浏览全部内容无需注册账号或提交任何个人身份信息。"
          )}
        </p>
        <h2 className="pt-2 font-cinzel text-lg font-semibold text-white">
          {t("1. Local Preferences", "1. 本地偏好存储")}
        </h2>
        <p>
          {t(
            "Your Spoiler Shield, audio, and language settings are saved locally inside your browser’s localStorage and are never transmitted to external servers.",
            "您的防剧透开关、音效与语言偏好仅保存在本地浏览器的 localStorage 中，不会上传至任何服务器。"
          )}
        </p>
        <h2 className="pt-2 font-cinzel text-lg font-semibold text-white">
          {t("2. Third-Party Advertising (Google AdSense)", "2. 第三方广告说明（Google AdSense）")}
        </h2>
        <p>
          {t(
            "When advertising partners such as Google AdSense are active on this domain, third-party vendors may use cookies to serve ads based on a user’s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google’s Ads Settings.",
            "当本站启用 Google AdSense 等广告合作伙伴时，第三方服务商可能使用 Cookie 根据过往访问记录展示相关广告。您可随时在 Google 广告设置中关闭个性化广告。"
          )}
        </p>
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

export function CopyrightContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        {t("INTELLECTUAL PROPERTY & FAIR USE", "知识产权与合理使用声明")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        {t("Copyright & DMCA Policy", "版权与 DMCA 声明")}
      </h1>
      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-[#B6BAC9] sm:p-8">
        <p>
          {t(
            "MERIDIAN Atlas strictly respects authors, publishers, and official translators. ",
            "MERIDIAN Atlas 严格尊重原作者、出版方及官方译者的合法权益。"
          )}
          <strong>
            {t(
              "We do not host, mirror, or distribute copyrighted novel chapters, EPUB/PDF files, or unauthorized third-party illustrations.",
              "本站绝不托管、镜像或分发任何受版权保护的小说正文章节、TXT/EPUB 电子书或未经授权的第三方插画。"
            )}
          </strong>
        </p>
        <p>
          {t(
            "All visual diagrams, SVG emblems, animations, summaries, and cultural commentary on this site are original educational and transformative works created to guide readers toward official, licensed editions.",
            "站内所有交互式 SVG 图解、世界观梳理、动态展示与书友文化解读均为原创转化评论内容，旨在引导读者前往正版平台阅读原著。"
          )}
        </p>
        <p>
          {t(
            "All novel titles, character names, and lore concepts remain the intellectual property of their respective authors and rightsholders. If you are a rightsholder with any concern, please email 368685189@qq.com for prompt review.",
            "所有作品名称、角色与世界观名词的知识产权均归原作者及相关版权方所有。如版权方有任何疑问或移除需求，请致信 368685189@qq.com，我们将第一时间处理。"
          )}
        </p>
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
