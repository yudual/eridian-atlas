"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL } from "@/lib/seo";

export function PrivacyContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("Privacy & Advertising Disclosure", "隐私与广告披露")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
        {t("Privacy Policy", "隐私政策")}
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
        {t("Last Updated: December 12, 2026", "最后更新：2026 年 12 月 12 日")}
      </p>

      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
        <p>
          {t(
            "MERIDIAN Atlas (yudual.net) is a static informational and literary reference website. We do not require user registration, accounts, or personal data submissions to browse any exhibition or lore guide.",
            "MERIDIAN Atlas（yudual.net）是一个静态文学设定图鉴与导读网站。浏览站内全部展厅与文章均无需注册账号或提交任何个人身份信息。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("1. Local Preferences", "1. 本地偏好存储")}
        </h2>
        <p>
          {t(
            "Your theme (light paper or dark ink), interface language (English or Simplified Chinese), and last visited exhibition are saved locally inside your browser’s localStorage and are never transmitted to our servers.",
            "您的主题外观（浅色典籍或夜读深墨）、界面语言偏好（英文或简体中文）以及最近浏览展厅仅保存在本地浏览器的 localStorage 中，不会上传至任何服务器。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t(
            "2. Third-Party Advertising (Google AdSense)",
            "2. 第三方广告说明（Google AdSense）"
          )}
        </h2>
        <p>
          {t(
            "When advertising partners such as Google AdSense are active on this domain, Google and third-party vendors may use cookies or web beacons to serve ads based on a user’s prior visits to this website or other websites on the internet.",
            "当本站启用 Google AdSense 等广告合作伙伴时，Google 及第三方供应商可能使用 Cookie 或网络信标，根据您过往对本站或其他网站的访问记录展示相关广告。"
          )}
        </p>
        <p>
          {t(
            "Users may opt out of personalized advertising at any time by visiting ",
            "您可随时前往 "
          )}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold underline underline-offset-4 hover:text-gold-bright"
          >
            {t("Google Ads Settings", "Google 广告设置")}
          </a>
          {t(" or via the Digital Advertising Alliance opt-out portal at ", " 或通过数字广告联盟选择退出页面 ")}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold underline underline-offset-4 hover:text-gold-bright"
          >
            aboutads.info/choices
          </a>
          {t(", and can learn more about how Google manages data in ad products via ", " 关闭个性化广告，并可在 ")}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gold underline underline-offset-4 hover:text-gold-bright"
          >
            {t(
              "Google’s Partner Sites Policy",
              "Google 合作伙伴网站隐私说明"
            )}
          </a>
          {t(".", " 了解详情。")}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t(
            "3. Regional Rights: EEA, UK, Swiss (GDPR) & California (CCPA/CPRA)",
            "3. 区域隐私权利（欧盟/英国 GDPR 与加州 CCPA/CPRA）"
          )}
        </h2>
        <p>
          {t(
            "MERIDIAN Atlas maintains no user accounts, login databases, or personal profiles. For visitors located in the European Economic Area (EEA), the United Kingdom, or Switzerland, third-party advertising requests respect consent preferences and serve non-personalized ads where consent for personalized cookies is not granted. California residents retain the right to opt out of cross-context behavioral advertising via the Google Ads Settings and aboutads.info links above, and may contact us directly for any data inquiry.",
            "MERIDIAN Atlas 不设用户账号、登录数据库或个人画像库。对于位于欧洲经济区（EEA）、英国与瑞士的访客，第三方广告将严格遵循同意偏好，在未获个性化 Cookie 授权时仅展示非个性化广告；加州访客亦可随时通过上述链接退出跨站定向广告，或联系站长核查与删除相关信息。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("4. Static Hosting, Analytics & Server Logs", "4. 静态托管、无 Cookie 统计与访问日志")}
        </h2>
        <p>
          {t(
            "This website is delivered as pre-built static assets via Cloudflare’s global edge network and uses privacy-first, cookieless Cloudflare Web Analytics to measure aggregate pageviews, referrers, and performance without tracking individuals across sites. Standard edge network telemetry (such as transient IP routing, user agent, and HTTP status codes) may also be processed solely for DDoS mitigation, uptime monitoring, and security.",
            "本站通过 Cloudflare 全球边缘网络分发纯静态资源，并接入注重隐私、不使用追踪 Cookie 的 Cloudflare Web Analytics 统计聚合页面浏览量、访问来源与加载性能，不会跨站追踪个人用户。基础网络请求信息（如临时路由 IP、浏览器标识与响应状态码）仅用于防御恶意攻击、保障访问稳定性与基础设施安全，本站不单独建立用户画像数据库。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("5. External Links", "5. 外部链接")}
        </h2>
        <p>
          {t(
            "Certain essays or references may mention official reading platforms or external resources. We are not responsible for the privacy practices or content of third-party websites.",
            "部分导读或声明可能提及正版阅读平台或外部参考站点。第三方网站的内容与隐私政策由各自运营方负责，请您在访问时注意查阅对方条款。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("6. Contact & Privacy Inquiries", "6. 隐私问题联系")}
        </h2>
        <p>
          {t(
            "If you have any questions about this Privacy Policy, please reach out via our ",
            "如您对本隐私政策有任何疑问，可通过 "
          )}
          <Link
            href="/contact"
            className="font-medium text-gold underline underline-offset-4 hover:text-gold-bright"
          >
            {t("Contact Page", "联系页面")}
          </Link>
          {t(" or email ", " 或直接致信 ")}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono font-medium text-ink underline decoration-gold/50 underline-offset-4 hover:text-gold"
          >
            {CONTACT_EMAIL}
          </a>
          {t(".", " 与我们取得联系。")}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link href="/" className="font-medium text-gold hover:underline">
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <div className="flex flex-wrap gap-5 text-ink-muted">
          <Link href="/about" className="hover:text-ink">
            {t("About MERIDIAN", "关于我们")}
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

export function CopyrightContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("Intellectual Property & Fair Use", "知识产权与合理使用声明")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
        {t("Copyright & DMCA Policy", "版权与 DMCA 声明")}
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
        {t("Last Updated: December 12, 2026", "最后更新：2026 年 12 月 12 日")}
      </p>

      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
        <p>
          {t(
            "MERIDIAN Atlas strictly respects authors, publishers, and official translators. ",
            "MERIDIAN Atlas 严格尊重原作者、出版方及官方译者的合法权益。"
          )}
          <strong className="text-ink">
            {t(
              "We do not host, mirror, or distribute copyrighted novel chapters, EPUB/PDF files, or unauthorized third-party illustrations.",
              "本站绝不托管、镜像或分发任何受版权保护的小说正文章节、TXT/EPUB 电子书或未经授权的第三方插画。"
            )}
          </strong>
        </p>
        <p>
          {t(
            "All visual diagrams, SVG emblems, interactive simulations, lore summaries, and companion essays on this site are original educational and transformative works created to help readers appreciate the worldbuilding and to direct audiences toward official, licensed editions (such as Qidian and WebNovel).",
            "站内所有交互式图解、矢量徽章、世界观梳理、动态展示与导读评论文章均为原创转化教育评述内容，旨在帮助读者理解设定脉络，并引导大家前往起点中文网、WebNovel 等正版平台阅读原著。"
          )}
        </p>
        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("How to Submit a DMCA or Rightsholder Notice", "版权方与 DMCA 通知流程")}
        </h2>
        <p>
          {t(
            "All novel titles, character names, and lore concepts remain the intellectual property of their respective authors and rightsholders. If you are a rightsholder or authorized representative with an attribution, correction, or takedown request, please email ",
            "所有作品名称、角色与世界观名词的知识产权均归原作者及相关版权方所有。如版权方或其授权代表需要补充署名、修正表述或申请移除特定内容，请致信 "
          )}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono font-semibold text-ink underline decoration-gold/50 underline-offset-4 hover:text-gold"
          >
            {CONTACT_EMAIL}
          </a>
          {t(
            " with: (1) the specific MERIDIAN URL(s), (2) identification of the copyrighted work, and (3) your contact information and authorization statement. All verified requests are reviewed and acted upon within 48 hours.",
            "，并在邮件中附带：（1）相关站内页面 URL；（2）所涉版权作品说明；（3）联系信息与权属授权声明。我们将在核实后 48 小时内优先响应并处理。"
          )}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link href="/" className="font-medium text-gold hover:underline">
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <div className="flex flex-wrap gap-5 text-ink-muted">
          <Link href="/about" className="hover:text-ink">
            {t("About MERIDIAN", "关于我们")}
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            {t("Privacy Policy", "隐私政策")}
          </Link>
          <Link href="/terms" className="hover:text-ink">
            {t("Terms of Use", "使用条款")}
          </Link>
          <Link href="/contact" className="hover:text-ink">
            {t("Contact", "联系我们")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TermsContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("Site Charter & Usage Conditions", "站点使用协议与内容边界")}
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl">
        {t("Terms of Use", "使用条款")}
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
        {t("Last Updated: December 12, 2026", "最后更新：2026 年 12 月 12 日")}
      </p>

      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-[15.5px] leading-relaxed text-ink-secondary sm:p-8">
        <p>
          {t(
            "By accessing MERIDIAN Atlas (yudual.net), you agree to the following terms governing use of our visual worldbuilding diagrams, lore monographs, and interactive quizzes.",
            "访问和使用 MERIDIAN Atlas（yudual.net）的交互式设定图鉴、导读文章与互动测试，即表示您理解并同意以下使用条款。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("1. Educational & Transformative Reference Scope", "1. 文学考据与导览性质")}
        </h2>
        <p>
          {t(
            "MERIDIAN Atlas is an independent literary commentary, taxonomy, and visualization project covering Chinese web fiction. The site is provided free of charge for personal study, reading companionship, and lore reference.",
            "MERIDIAN Atlas 是面向华语网络文学读者的独立文学评述、设定整理与可视化图鉴站点，全部页面免费开放，仅供个人阅读参考、世界观查证与文学交流使用。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("2. Original Diagrams, Code & Essay Rights", "2. 原创图表与文章版权")}
        </h2>
        <p>
          {t(
            "All original bilingual essays, comparative tables, custom SVG seals, bespoke illustrations, and interactive interface code published on yudual.net are the intellectual property of MERIDIAN Atlas unless otherwise noted. Short quotations with clear attribution and a link back to the source page are welcome; bulk scraping, mirroring, or automated republishing without prior written permission is prohibited.",
            "除原著作品固有名词外，站内全部原创中英双语导读、对照表格、定制矢量徽章、插画及交互代码均归 MERIDIAN Atlas 所有。欢迎在注明出处并附带原文链接的前提下少量引用；未经书面许可，禁止整站抓取、镜像或批量搬运。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("3. No Official Affiliation Disclaimer", "3. 非官方独立声明")}
        </h2>
        <p>
          {t(
            "MERIDIAN Atlas is not affiliated with, endorsed by, or officially connected to China Literature (Yuewen), Qidian, WebNovel, or the individual authors of Lord of the Mysteries, Reverend Insanity, or Dao of the Bizarre Immortal.",
            "本站为独立读者向档案库，与阅文集团、起点中文网、WebNovel 及《诡秘之主》《蛊真人》《道诡异仙》原作者均无任何官方从属或代理关系。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("4. Accuracy, External Links & Availability", "4. 准确性与外部链接")}
        </h2>
        <p>
          {t(
            "While we cross-check lore against original editions, long-running serialized fiction may contain ambiguous canon details or regional translation differences. Content is provided \"as is\" without warranty, and external links are governed by their respective operators' terms.",
            "尽管我们力求对照原著文本核校每一处细节，长篇连载作品仍可能存在版本差异或开放解读空间。本站内容按“现状”提供，外部链接的可用性与条款由对应平台自行负责。"
          )}
        </p>

        <h2 className="pt-2 font-cinzel text-xl font-semibold text-ink">
          {t("5. Contact", "5. 联系方式")}
        </h2>
        <p>
          {t(
            "Questions regarding these Terms of Use may be sent to ",
            "如对本使用条款有任何疑问，欢迎致信 "
          )}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono font-semibold text-ink underline decoration-gold/50 underline-offset-4 hover:text-gold"
          >
            {CONTACT_EMAIL}
          </a>
          {t(".", "。")}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link href="/" className="font-medium text-gold hover:underline">
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <div className="flex flex-wrap gap-5 text-ink-muted">
          <Link href="/about" className="hover:text-ink">
            {t("About MERIDIAN", "关于我们")}
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            {t("Privacy Policy", "隐私政策")}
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
