"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getNovelByPathname } from "@/data/catalog";
import { getNovelThemeTokens } from "@/lib/exhibition";

export function BackToTop() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  const novel = getNovelByPathname(pathname);
  const tokens = getNovelThemeTokens(novel?.theme);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-10 w-10 items-center justify-center gap-1.5 rounded-full text-xs font-medium backdrop-blur-xl transition-all duration-300 active:scale-95 sm:bottom-6 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-2 ${tokens.plate} ${
        novel ? tokens.text : "text-ink"
      } ${tokens.borderHover} ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
      <span className="hidden sm:inline">{t("Top", "顶部")}</span>
    </button>
  );
}
