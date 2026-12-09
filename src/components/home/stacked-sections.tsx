"use client";

import { useEffect, useRef } from "react";

/**
 * Cover-over scroll effect for two stacked homepage sections.
 *  - `under` (What we do) is pinned with CSS `position: sticky` while `over` (the Golf band)
 *    scrolls up and covers it. If `under` is taller than the screen it is pinned by its bottom edge
 *    (so all of it can be read first): a ResizeObserver measures it into --stack-under-h and the
 *    CSS in globals.css (.stack-under) works the pin offset out from that. No hard-coded pixels.
 *  - while `over` covers it, `under` scales to about 0.96 and fades a little (GSAP + ScrollTrigger,
 *    scrubbed, transform and opacity only). The wrapper is black, so the fade reads as darkening.
 *    GSAP is imported on demand; Lenis (site-wide) drives the same scroll position.
 *  - everything here, including the data-stack flag that switches the pin on, exists only under
 *    prefers-reduced-motion: no-preference. Otherwise (and with JS off) the sections are an
 *    ordinary static stack: no pinning, no scaling. Sticky does not change layout flow, so turning
 *    it on causes no jump and leaves no gap below the band.
 */
export function StackedSections({
  under,
  over,
}: {
  under: React.ReactNode;
  over: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const underRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const underEl = underRef.current;
    const overEl = overRef.current;
    if (!root || !underEl || !overEl) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          // Measure the pinned section and publish its height for the CSS pin offset.
          const publish = () => root.style.setProperty("--stack-under-h", `${underEl.offsetHeight}px`);
          publish();
          let frame = 0;
          const observer = new ResizeObserver(() => {
            publish();
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => ScrollTrigger.refresh());
          });
          observer.observe(underEl);
          observer.observe(overEl);

          // Switch the pin on only now (reduced motion and no-JS keep the static layout).
          root.dataset.stack = "on";

          // Scroll position at which the band's top edge is at viewport y.
          const overTopAt = (y: number) => overEl.getBoundingClientRect().top + window.scrollY - y;

          gsap.fromTo(
            underEl,
            { scale: 1, opacity: 1 },
            {
              scale: 0.96,
              opacity: 0.72,
              ease: "none",
              scrollTrigger: {
                trigger: overEl,
                // Covering starts when the band's top meets the pinned section's bottom edge,
                // and ends when the band's top reaches the top of the screen.
                start: () => overTopAt(Math.min(underEl.offsetHeight, window.innerHeight)),
                end: () => overTopAt(0),
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );

          return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            delete root.dataset.stack;
            root.style.removeProperty("--stack-under-h");
          };
        });
        teardown = () => mm.revert();
      },
    );

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="stack isolate bg-ink">
      <div ref={underRef} className="stack-under">
        {under}
      </div>
      {/* The band: above the pinned section, rounded top corners, soft shadow on its top edge */}
      <div
        ref={overRef}
        className="relative z-10 overflow-hidden rounded-t-[2rem] shadow-[0_-24px_48px_rgb(0_0_0/0.3)]"
      >
        {over}
      </div>
    </div>
  );
}
