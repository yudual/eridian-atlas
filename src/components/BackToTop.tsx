"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const pathname = usePathname();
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
      className={`fixed bottom-6 right-5 z-40 flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider backdrop-blur-xl transition-all duration-300 ${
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
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
