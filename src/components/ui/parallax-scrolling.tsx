"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ParallaxLayers, type ParallaxLayersProps } from "@/components/ui/parallax-layers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ParallaxScrollingProps extends Omit<ParallaxLayersProps, "layersRef"> {
  /**
   * Lenis smooth scroll. OFF on this site: CLAUDE.md and docs/design-system.md forbid
   * page-wide smooth scroll. Lenis is only imported if this is ever set to true.
   */
  smoothScroll?: boolean;
}

/**
 * Layered scroll parallax (from the parallax-scroll-effect skill), adapted for Edge Isle:
 *  - layers are labelled placeholders, never demo image URLs
 *  - nothing animates under prefers-reduced-motion: the static layers are the final state
 *  - GSAP is only reachable through next/dynamic on the home page (see home/golf-band.tsx)
 */
export function ParallaxScrolling({
  layers,
  heightClassName,
  className,
  smoothScroll = false,
}: ParallaxScrollingProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const layersRef = React.useRef<HTMLDivElement>(null);

  // useGSAP reverts everything it created on unmount, so we never kill other ScrollTriggers.
  useGSAP(
    () => {
      const trigger = layersRef.current;
      if (!trigger) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax-speed]", trigger).forEach((el) => {
          tl.to(el, { yPercent: Number(el.dataset.parallaxSpeed), ease: "none" }, 0);
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [layers], revertOnUpdate: true },
  );

  React.useEffect(() => {
    if (!smoothScroll) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [smoothScroll]);

  return (
    <div ref={rootRef}>
      <ParallaxLayers
        layers={layers}
        heightClassName={heightClassName}
        className={className}
        layersRef={layersRef}
      />
    </div>
  );
}
