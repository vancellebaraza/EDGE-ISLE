"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ParallaxLayers, type ParallaxLayersProps } from "@/components/ui/parallax-layers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type ParallaxScrollingProps = Omit<ParallaxLayersProps, "layersRef">;

/**
 * Layered scroll parallax (from the parallax-scroll-effect skill), adapted for Edge Isle:
 *  - layers are labelled placeholders, never demo image URLs
 *  - nothing animates under prefers-reduced-motion: the static layers are the final state
 *  - GSAP is only reachable through next/dynamic on the home page (see home/golf-band.tsx)
 *  - smooth scroll is NOT handled here: one site-wide Lenis lives in components/site/smooth-scroll.tsx
 */
export function ParallaxScrolling({
  layers,
  heightClassName,
  className,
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
