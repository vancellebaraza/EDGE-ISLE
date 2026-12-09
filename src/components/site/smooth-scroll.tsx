"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling for the whole site: ONE instance, mounted in the root layout, driven by
 * the GSAP ticker so ScrollTrigger (hero and Golf band parallax) stays in sync. Off under
 * prefers-reduced-motion (and it switches off if the setting changes while the page is open).
 * Everything is imported on demand after hydration.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let stop: (() => void) | undefined;

    const start = () => {
      if (stop || query.matches) return;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(
        ([{ default: gsap }, { ScrollTrigger }, { default: Lenis }]) => {
          if (cancelled || stop || query.matches) return;
          gsap.registerPlugin(ScrollTrigger);

          const lenis = new Lenis({ anchors: true });
          lenis.on("scroll", ScrollTrigger.update);
          const tick = (time: number) => lenis.raf(time * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);

          stop = () => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
            stop = undefined;
          };
        },
      );
    };

    const onChange = () => {
      if (query.matches) stop?.();
      else start();
    };

    start();
    query.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      query.removeEventListener("change", onChange);
      stop?.();
    };
  }, []);

  return null;
}
