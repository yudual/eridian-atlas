"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <m.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
    >
      {children}
    </m.div>
  );
}
