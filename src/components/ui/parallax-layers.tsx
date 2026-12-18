import * as React from "react";
import { AtmosphereImage, type ATMOSPHERE } from "@/components/atmosphere-image";
import { MediaSurface } from "@/components/media-slot";
import { cn } from "@/lib/utils";

/**
 * Static markup for the parallax band. No GSAP in this file: it is also the
 * server-rendered / no-JS / reduced-motion fallback, so the band is never empty.
 * `speed` = how far (in % of its own height) the layer travels down by the end of the scroll.
 */
export type ParallaxLayer =
  | {
      type: "placeholder";
      /** e.g. "Golf photo, layer 1 - supplied by Edge Isle". Never a demo image URL. */
      label: string;
      speed: number;
      /** Tailwind classes that position/size the layer. Defaults to full-bleed. */
      className?: string;
    }
  | {
      type: "image";
      image: (typeof ATMOSPHERE)[keyof typeof ATMOSPHERE];
      speed: number;
      className?: string;
    }
  | { type: "content"; content: React.ReactNode; speed: number };

export interface ParallaxLayersProps {
  /** Back-to-front order. Last item renders on top. */
  layers: ParallaxLayer[];
  /** Tailwind height class for the band. */
  heightClassName?: string;
  layersRef?: React.Ref<HTMLDivElement>;
  className?: string;
}

const FULL_BLEED = "left-0 top-[-17.5%] h-[117.5%] w-full";

export function ParallaxLayers({
  layers,
  heightClassName = "min-h-[28rem] md:min-h-[34rem]",
  layersRef,
  className,
}: ParallaxLayersProps) {
  return (
    <div className={cn("tone-dark relative w-full overflow-hidden", className)}>
      <div className={cn("relative z-[2] flex items-center justify-center", heightClassName)}>
        <div className="absolute inset-x-0 top-0 h-[120%]">
          <div ref={layersRef} className="absolute inset-0 overflow-hidden">
            {layers.map((layer, i) =>
              layer.type === "image" ? (
                <div
                  key={i}
                  data-parallax-speed={layer.speed}
                  className={cn("absolute will-change-transform", layer.className ?? FULL_BLEED)}
                >
                  <AtmosphereImage image={layer.image} />
                  <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
                </div>
              ) : layer.type === "placeholder" ? (
                <div
                  key={i}
                  data-parallax-speed={layer.speed}
                  className={cn("absolute will-change-transform", layer.className ?? FULL_BLEED)}
                >
                  <MediaSurface
                    label={layer.label}
                    className={cn(layer.className ? "rounded-2xl border border-white/10" : "")}
                  />
                </div>
              ) : (
                <div
                  key={i}
                  data-parallax-speed={layer.speed}
                  className="absolute inset-x-0 top-0 flex h-[83%] items-center justify-center will-change-transform"
                >
                  {layer.content}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
