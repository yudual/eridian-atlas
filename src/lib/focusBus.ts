"use client";

import { useEffect } from "react";

export interface FocusPayload {
  section: string;
  id: string;
  subId?: string;
}

const EVENT_NAME = "meridian:focus";
export const TAB_EVENT_NAME = "meridian:navigate-hash";
export const OPEN_SEARCH_EVENT = "meridian:open-search";
export const FOCUS_HASH_PREFIX = "#focus:";

let lastFocus: { payload: FocusPayload; ts: number } | null = null;

export function buildFocusHref(baseRoute: string, payload: FocusPayload): string {
  const params = new URLSearchParams({
    section: payload.section,
    id: payload.id,
  });
  if (payload.subId) {
    params.set("sub", payload.subId);
  }
  return `${baseRoute}${FOCUS_HASH_PREFIX}${params.toString()}`;
}

export function parseFocusFromLocation(): FocusPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const hash = window.location.hash;
    if (hash.startsWith(FOCUS_HASH_PREFIX)) {
      const params = new URLSearchParams(hash.slice(FOCUS_HASH_PREFIX.length));
      const section = params.get("section");
      const id = params.get("id");
      const subId = params.get("sub") ?? undefined;
      if (section && id) {
        return { section, id, subId };
      }
    }

    const searchParams = new URLSearchParams(window.location.search);
    const section = searchParams.get("focusSection");
    const id = searchParams.get("focusId");
    const subId = searchParams.get("focusSub") ?? undefined;
    if (section && id) {
      return { section, id, subId };
    }
  } catch {
    // Ignore invalid URL search/hash
  }
  return null;
}

export function dispatchOpenSearch() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT));
}

export function dispatchFocus(payload: FocusPayload) {
  lastFocus = { payload, ts: Date.now() };
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<FocusPayload>(EVENT_NAME, { detail: payload }));
}

export function dispatchHashJump(hash: string) {
  if (typeof window === "undefined") return;
  const cleanHash = hash.replace(/^#/, "");
  window.dispatchEvent(
    new CustomEvent<{ hash: string }>(TAB_EVENT_NAME, {
      detail: { hash: cleanHash },
    })
  );
}

export function scrollToExhibitionTarget(
  targetId: string,
  barId: string,
  isWorkspaceTop: boolean
): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  const el = document.getElementById(targetId);
  if (!el) return false;

  const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 64;
  const barH = document.getElementById(barId)?.getBoundingClientRect().height ?? 54;
  const offset = isWorkspaceTop ? headerH : headerH + barH + 8;
  const targetTop = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - offset));
  window.scrollTo({ top: targetTop, behavior: "smooth" });
  return true;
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
    let handled = false;
    const initial = parseFocusFromLocation();
    if (initial && initial.section === section) {
      handled = true;
      handler(initial.id, initial.subId);
    }

    // Apply recent focus event fired right before tab mount
    if (
      !handled &&
      lastFocus &&
      lastFocus.payload.section === section &&
      Date.now() - lastFocus.ts < 2500
    ) {
      handler(lastFocus.payload.id, lastFocus.payload.subId);
    }

    const listener = (ev: Event) => {
      const custom = ev as CustomEvent<FocusPayload>;
      if (custom.detail?.section === section && custom.detail?.id) {
        handler(custom.detail.id, custom.detail.subId);
      }
    };

    const hashListener = () => {
      const parsed = parseFocusFromLocation();
      if (parsed && parsed.section === section) {
        handler(parsed.id, parsed.subId);
      }
    };

    window.addEventListener(EVENT_NAME, listener);
    window.addEventListener("hashchange", hashListener);
    return () => {
      window.removeEventListener(EVENT_NAME, listener);
      window.removeEventListener("hashchange", hashListener);
    };
  }, [section, handler]);
}
