"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  MotionConfig,
  domMax,
  m,
  useInView,
  useScroll,
  useSpring,
} from "motion/react";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>{children}</LazyMotion>
    </MotionConfig>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface CountUpNumberProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  suffix = "",
  duration = 900,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    setDisplay(0);

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function ReadingProgressBar({
  theme = "gold",
}: {
  theme?: "gold" | "cinnabar";
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden"
    >
      <m.div
        style={{ scaleX }}
        className={`h-full w-full origin-left bg-gradient-to-r ${
          theme === "cinnabar"
            ? "from-cinnabar via-cinnabar to-jade"
            : "from-gold-dim via-gold to-gold-bright"
        }`}
      />
    </div>
  );
}

export function AtmosphericWash({
  variant = "home",
}: {
  variant?: "home" | "lotm" | "ri";
}) {
  if (variant === "lotm") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl dark:opacity-35 sm:h-[520px] sm:w-[520px]"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--rgb-gold) / 0.24) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full opacity-35 blur-3xl dark:opacity-25 sm:h-[420px] sm:w-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--rgb-crimson) / 0.18) 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  if (variant === "ri") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-20 -top-24 h-[420px] w-[420px] rounded-full opacity-45 blur-3xl dark:opacity-35 sm:h-[520px] sm:w-[520px]"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--rgb-cinnabar) / 0.22) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 right-0 h-[360px] w-[360px] rounded-full opacity-40 blur-3xl dark:opacity-25 sm:h-[440px] sm:w-[440px]"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--rgb-jade) / 0.18) 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -right-24 -top-28 h-[440px] w-[440px] rounded-full opacity-55 blur-3xl dark:opacity-35 sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--rgb-gold) / 0.22) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-28 -left-20 h-[360px] w-[360px] rounded-full opacity-35 blur-3xl dark:opacity-25 sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--rgb-cinnabar) / 0.14) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
