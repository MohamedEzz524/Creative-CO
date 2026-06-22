"use client";

import { useEffect } from "react";

export type ScriptItem = { src: string; module?: boolean };

/**
 * Vendor libraries the ported pages expect as globals (window.gsap, window.Lenis).
 * Loaded from the same CDN/versions the original static site used, so behaviour
 * is byte-for-byte identical.
 */
const CDN: ScriptItem[] = [
  { src: "https://unpkg.com/gsap@3.12.5/dist/gsap.min.js" },
  { src: "https://unpkg.com/gsap@3.12.5/dist/ScrollTrigger.min.js" },
  { src: "https://unpkg.com/lenis@1.1.18/dist/lenis.min.js" },
];

function loadScript({ src, module }: ScriptItem): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-cc-src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    // Dynamically created scripts default to async; force ordered execution so
    // the page scripts run after their dependencies, exactly like document order.
    s.async = false;
    if (module) s.type = "module";
    s.dataset.ccSrc = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(s);
  });
}

/**
 * Runs the page's vanilla interaction scripts after React has hydrated, so
 * their DOM mutations never race hydration. Because the real
 * DOMContentLoaded / load events already fired before mount, we replay them
 * for scripts that gate on the page lifecycle (e.g. the hero preloader).
 */
export default function Effects({ scripts }: { scripts: ScriptItem[] }) {
  useEffect(() => {
    let cancelled = false;

    // Last-resort reveal: if a CDN/script fails (or WebGL is unavailable) and
    // nothing flips the reveal gates, show the content anyway so the page is
    // never left blank. The pages' own nets fire sooner on a healthy load.
    const failsafe = window.setTimeout(() => {
      if (cancelled) return;
      document.documentElement.classList.add("reveal-done");
      document.body.classList.add("cc-ready");
    }, 6000);

    (async () => {
      // Individual failures are non-fatal: a blocked CDN must not stop the
      // page's own scripts (which carry no-GSAP / reduced-motion fallbacks).
      for (const item of CDN) {
        if (cancelled) return;
        await loadScript(item).catch((e) => console.warn(e.message));
      }
      for (const item of scripts) {
        if (cancelled) return;
        await loadScript(item).catch((e) => console.warn(e.message));
      }
      if (cancelled) return;
      // The real DOMContentLoaded / load events fired before mount; replay them
      // for vanilla scripts that gate on the page lifecycle (e.g. the preloader).
      requestAnimationFrame(() => {
        document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
        window.dispatchEvent(new Event("load"));
      });
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
