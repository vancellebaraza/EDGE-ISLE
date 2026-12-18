"use client";

import dynamic from "next/dynamic";
import { ButtonLink } from "@/components/section";
import { ATMOSPHERE } from "@/components/atmosphere-image";
import { ParallaxLayers, type ParallaxLayer } from "@/components/ui/parallax-layers";
import { STATS } from "@/lib/constants";

const GOLF_STATS = [STATS[3], STATS[4]];

const layers: ParallaxLayer[] = [
  // Temporary AI-generated background (docs/content-gaps.md #22).
  { type: "image", image: ATMOSPHERE.golfFairway, speed: 70 },
  {
    type: "placeholder",
    label: "Golf photo, layer 2 - supplied by Edge Isle",
    speed: 55,
    className: "right-4 top-[2%] h-[38%] w-[45%] md:right-8 md:w-[30%]",
  },
  {
    type: "placeholder",
    label: "Golf photo, layer 3 (foreground) - supplied by Edge Isle",
    speed: 10,
    className: "left-4 bottom-4 h-[24%] w-[40%] md:left-8",
  },
  {
    type: "content",
    // Text barely drifts so the heading and button stay inside the band at every scroll position.
    speed: 6,
    content: (
      <div className="glass mx-4 max-w-site bg-black/55 px-6 py-8 text-center text-white sm:mx-auto sm:px-12">
        <h2 id="golf-heading" className="mb-6">
          Golf and events
        </h2>
        <dl className="mb-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {GOLF_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-muted-ui max-w-[16rem] text-sm">{stat.label}</dt>
              <dd className="font-display text-5xl">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/services/events/golf-tournaments">Golf tournaments</ButtonLink>
      </div>
    ),
  },
];

/** Full screen tall, so when it slides up it can cover the pinned section behind it completely. */
const BAND_HEIGHT = "min-h-svh";

/** Static final state: server-rendered, shown before hydration, with JS off, and if GSAP fails to load. */
function StaticBand() {
  return <ParallaxLayers layers={layers} heightClassName={BAND_HEIGHT} />;
}

// GSAP only ships with this chunk, and only on the home page. `ssr: false` must live in a
// client component, hence this wrapper.
const AnimatedBand = dynamic(
  () => import("@/components/ui/parallax-scrolling").then((m) => m.ParallaxScrolling),
  { ssr: false, loading: () => <StaticBand /> },
);

export function GolfBand() {
  return (
    <section id="golf" aria-labelledby="golf-heading">
      <AnimatedBand layers={layers} heightClassName={BAND_HEIGHT} />
    </section>
  );
}
