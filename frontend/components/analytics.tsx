"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    umami?: {
      track: {
        (event: string, data?: Record<string, string>): void;
        (props: (defaults: Record<string, unknown>) => Record<string, unknown>): void;
      };
    };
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
 * Page views are sent here, not by Umami's auto-tracking: Umami sends a view
 * 300 ms after the URL changes, before Next.js has updated the page title,
 * so views from client-side navigation arrived with an empty title.
 * We wait until the title changes (at most 2 s), then send the view.
 */
function usePageViews() {
  const pathname = usePathname();
  const last = useRef<{ href: string; title: string } | null>(null);

  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => {
      const href = window.location.href;
      if (last.current?.href === href) return window.clearInterval(timer);
      // Next.js briefly empties the title while it streams the new metadata.
      const title = document.title;
      const titleChanged = title !== "" && title !== last.current?.title;
      const timedOut = Date.now() - started > 2000;
      if (!window.umami || !(titleChanged || timedOut)) {
        // Give up if the script never loads (blocked, offline).
        if (Date.now() - started > 10_000) window.clearInterval(timer);
        return;
      }
      window.clearInterval(timer);
      last.current = { href, title };
      window.umami.track((defaults) => ({ ...defaults, url: href, title }));
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname]);
}

/**
 * This also adds one click listener for every link on the site: the event name is the
 * area ("Stopka", "Nawigacja"…), the data holds the link text and target,
 * so Umami → Events shows which links people use, per area.
 */
export function Analytics() {
  usePageViews();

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
      // Served from our domain (rewrite in next.config.ts, events via app/m/api/send),
      // so blockers that block cloud.umami.is do not hide visits.
      src="/m/script.js"
      data-host-url="/m"
      data-website-id={websiteId}
      data-auto-pageview="false"
      // Count only the live site, not localhost or Vercel previews.
      data-domains="kancelariaweb.pl,www.kancelariaweb.pl"
      strategy="afterInteractive"
    />
  );
}
