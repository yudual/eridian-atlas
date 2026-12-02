"use client";

import { useEffect } from "react";

export interface FocusPayload {
  section: string;
  id: string;
  subId?: string;
}

const EVENT_NAME = "meridian:focus";

export function dispatchFocus(payload: FocusPayload) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<FocusPayload>(EVENT_NAME, { detail: payload }));
}

export function pulseSectionHighlight(elementId: string) {
  if (typeof document === "undefined" || !elementId) return;
  const el = document.getElementById(elementId);
  if (!el) return;
  el.classList.remove("animate-focus-pulse");
  // Trigger reflow so repeated jumps restart cleanly
  void el.offsetWidth;
  el.classList.add("animate-focus-pulse");
  window.setTimeout(() => {
    el.classList.remove("animate-focus-pulse");
  }, 1800);
}

export function useFocusTarget(
  section: string,
  handler: (id: string, subId?: string) => void
) {
  useEffect(() => {
    // Check URL search parameters on mount
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("focusSection") === section) {
        const id = params.get("focusId");
        const subId = params.get("focusSub") ?? undefined;
        if (id) {
          handler(id, subId);
        }
      }
    } catch {
      // Ignore invalid URL search
    }

    const listener = (ev: Event) => {
      const custom = ev as CustomEvent<FocusPayload>;
      if (custom.detail?.section === section && custom.detail?.id) {
        handler(custom.detail.id, custom.detail.subId);
      }
    };

    window.addEventListener(EVENT_NAME, listener);
    return () => window.removeEventListener(EVENT_NAME, listener);
  }, [section, handler]);
}
