"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll parallax for the hero (parallax-scroll-effect skill, adapted). Every child marked
 * `data-hero-speed="N"` travels N% of the hero height downward while the hero scrolls out.
 * GSAP is imported on demand after hydration, so it never blocks the first paint. Under
 * prefers-reduced-motion nothing is registered and the layers stay put (the static layout is
 * already the final state). Server-rendered, so it also works with JS off.
 */
export function HeroParallax({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const hero = root.closest<HTMLElement>("section");
    if (!hero) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          gsap.utils.toArray<HTMLElement>("[data-hero-speed]", root).forEach((el) => {
            const speed = Number(el.dataset.heroSpeed);
            tl.to(el, { y: () => (hero.offsetHeight * speed) / 100, ease: "none" }, 0);
          });
        });
        revert = () => mm.revert();
      },
    );

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      {children}
    </div>
  );
}
