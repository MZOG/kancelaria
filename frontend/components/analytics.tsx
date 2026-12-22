"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

const websiteId = "7e21c825-ce9d-4d49-9e8e-f2ee6a9487c7";

/** Sends a custom event to Umami. Does nothing before the script loads or on localhost. */
export function trackEvent(event: string, data?: Record<string, string>) {
  window.umami?.track(event, data);
}

/**
 * Where on the page a link sits. An explicit data-track-area on an ancestor wins,
 * otherwise the landmark decides.
 */
function areaOf(link: HTMLElement) {
  const explicit = link.closest<HTMLElement>("[data-track-area]")?.dataset.trackArea;
  if (explicit) return explicit;
  if (link.closest('[role="dialog"]')) return "Menu mobilne";
  if (link.closest("header")) return "Nawigacja";
  if (link.closest("footer")) return "Stopka";
  return "Treść strony";
}

function labelOf(link: HTMLAnchorElement) {
  return (link.getAttribute("aria-label") ?? link.textContent ?? "").replace(/\s+/g, " ").trim();
}

/**
 * Umami counts page views on its own, including client-side navigation.
 * This adds one click listener for every link on the site: the event name is the
 * area ("Stopka", "Nawigacja"…), the data holds the link text and target,
 * so Umami → Events shows which links people use, per area.
 */
export function Analytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as HTMLElement | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      trackEvent(`Klik: ${areaOf(link)}`, {
        link: labelOf(link) || href,
        cel: href,
        strona: window.location.pathname,
      });
    }
    // Capture phase: runs before navigation, also for links that stop propagation.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      // Count only the live site, not localhost or Vercel previews.
      data-domains="kancelariaweb.pl,www.kancelariaweb.pl"
      strategy="afterInteractive"
    />
  );
}
