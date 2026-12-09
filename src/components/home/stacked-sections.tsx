"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Cover-over scroll effect for any chain of sections, in order: each section is pinned while the
 * next one slides up and covers it. `sections = [A, B, C]` means B covers A, then C covers B.
 *  - Every section except the last is pinned with CSS `position: sticky`. If it is taller than the
 *    screen it is pinned by its bottom edge (so all of it can be read first): a ResizeObserver
 *    measures each one into its own --stack-h and .stack-layer[data-pinned] in globals.css works
 *    the pin offset out from that. No hard-coded pixels.
 *  - Every section after the first gets rounded top corners, a soft top shadow and a higher z-index,
 *    so it sits above the one it covers.
 *  - While a section is being covered it scales to about 0.96 and a black shade fades in over it
 *    (GSAP + ScrollTrigger, scrubbed, transform and opacity only). A shade is used instead of fading
 *    the section itself, so the section underneath it never shows through. Once fully covered the
 *    section is hidden, so it cannot peek out at the edges of the next one when that scales down.
 *  - GSAP is imported on demand; Lenis (site-wide) drives the same scroll position. A covered
 *    section's own parallax (the Golf band) follows the covering section's range, see
 *    ui/parallax-scrolling.tsx, because a pinned section no longer moves on screen.
 *  - All of it, including the data-stack flag that switches the pin on, exists only under
 *    prefers-reduced-motion: no-preference. Otherwise (and with JS off) it is an ordinary static
 *    stack: no pinning, no scaling. Sticky does not change layout flow, so turning it on causes no
 *    jump and leaves no gap after the last section.
 * Give the last section a min-height of one screen if it could be shorter, so the one before it
 * stays pinned for the whole cover.
 */
export function StackedSections({ sections }: { sections: readonly React.ReactNode[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>(":scope > [data-stack-layer]"));
    if (layers.length < 2) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          // Measure every pinned section and publish its height for the CSS pin offset.
          const publish = () =>
            layers.forEach((layer) => layer.style.setProperty("--stack-h", `${layer.offsetHeight}px`));
          publish();
          let frame = 0;
          const observer = new ResizeObserver(() => {
            publish();
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => ScrollTrigger.refresh());
          });
          layers.forEach((layer) => observer.observe(layer));

          // Switch the pin on only now (reduced motion and no-JS keep the static layout).
          root.dataset.stack = "on";

          // Scroll position at which an element's top edge sits at viewport y.
          const scrollWhenTopAt = (el: HTMLElement, y: number) =>
            el.getBoundingClientRect().top + window.scrollY - y;

          layers.slice(0, -1).forEach((layer, i) => {
            const cover = layers[i + 1];
            const shade = layer.querySelector<HTMLElement>(":scope > [data-stack-shade]");
            if (!cover || !shade) return;

            // Hide a section once it is completely covered; show it again on the way back up.
            const syncVisibility = (self: { progress: number }) => {
              layer.style.visibility = self.progress >= 1 ? "hidden" : "";
            };

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: cover,
                // Covering starts when the cover's top meets the pinned section's bottom edge,
                // and ends when the cover's top reaches the top of the screen.
                start: () => scrollWhenTopAt(cover, Math.min(layer.offsetHeight, window.innerHeight)),
                end: () => scrollWhenTopAt(cover, 0),
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: syncVisibility,
                onRefresh: syncVisibility,
                onLeave: syncVisibility,
                onEnterBack: syncVisibility,
              },
            });
            tl.fromTo(layer, { scale: 1 }, { scale: 0.96, ease: "none" }, 0);
            tl.fromTo(shade, { opacity: 0 }, { opacity: 0.4, ease: "none" }, 0);
          });

          return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            delete root.dataset.stack;
            layers.forEach((layer) => {
              layer.style.removeProperty("--stack-h");
              layer.style.visibility = "";
            });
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
      {sections.map((section, i) => {
        const pinned = i < sections.length - 1;
        return (
          <div
            key={i}
            data-stack-layer=""
            data-pinned={pinned ? "" : undefined}
            style={{ zIndex: i + 1 }}
            className={cn(
              "relative",
              // Every section after the first: rounded top corners and a soft shadow on its top edge
              i > 0 && "overflow-hidden rounded-t-[2rem] shadow-[0_-24px_48px_rgb(0_0_0/0.3)]",
            )}
          >
            {section}
            {pinned ? (
              <div
                data-stack-shade=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0"
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
