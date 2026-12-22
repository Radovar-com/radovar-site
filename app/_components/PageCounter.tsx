"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { countPage, knownPageId, referrerSource } from "../analytics/pageCounts";

/** Removes what the optional analytics, retired in December 2026, left in returning visitors' browsers. */
function forgetRetiredAnalytics() {
  document.cookie = "radovar_consent=; Max-Age=0; Path=/; SameSite=Lax";
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith("owned_analytics:radovar:")) localStorage.removeItem(key);
  } catch { /* Storage can be blocked; then there is nothing to remove. */ }
}

/** Cookieless page counts, the only measurement on this website. */
export function PageCounter() {
  const pathname = usePathname();
  const counted = useRef<string | null>(null);
  useEffect(forgetRetiredAnalytics, []);
  useEffect(() => {
    if (location.hostname !== "radovar.com" || counted.current === pathname) return;
    const first = counted.current === null;
    counted.current = pathname;
    if (first) {
      // A reload or back/forward is not a new page view.
      const type = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
      if (type === "reload" || type === "back_forward") return;
    }
    countPage(pathname, knownPageId(pathname), first ? referrerSource(document.referrer, location.origin) : "internal");
  }, [pathname]);
  return null;
}
