"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function BackToTop() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  const isRi = pathname?.startsWith("/novels/reverend-insanity");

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
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-10 w-10 items-center justify-center gap-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider backdrop-blur-xl transition-all duration-300 active:scale-95 sm:bottom-6 sm:right-5 sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 ${
        isRi
          ? "surface-plate-cinnabar text-red-100 hover:border-cinnabar"
          : "surface-plate-gold text-gold-bright hover:border-gold"
      } ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">{t("Top", "顶部")}</span>
    </button>
  );
}
