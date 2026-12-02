"use client";

import React, { useEffect } from "react";

interface AdSlotProps {
  slotLabel?: string;
  variant?: "banner" | "editorial";
  className?: string;
  adSlotId?: string;
}

export function AdSlot({
  variant = "editorial",
  className = "",
  adSlotId,
}: AdSlotProps) {
  useEffect(() => {
    if (!adSlotId) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors before script loads or under adblockers
    }
  }, [adSlotId]);

  if (!adSlotId) {
    return null;
  }

  return (
    <div className={`mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 ${className}`}>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: variant === "banner" ? 90 : 110 }}
        data-ad-client="ca-pub-7060661031618843"
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
