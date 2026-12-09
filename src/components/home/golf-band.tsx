"use client";

import dynamic from "next/dynamic";
import { ButtonLink } from "@/components/section";
import { ParallaxLayers, type ParallaxLayer } from "@/components/ui/parallax-layers";
import { STATS } from "@/lib/constants";

const GOLF_STATS = [STATS[3], STATS[4]];

const layers: ParallaxLayer[] = [
  {
    type: "placeholder",
    label: "Golf photo, layer 1 - supplied by Edge Isle",
    speed: 70,
  },
  {
    type: "placeholder",
    label: "Golf photo, layer 2 - supplied by Edge Isle",
    speed: 55,
    className: "right-0 top-[-5%] h-[45%] w-[55%] md:w-[40%]",
  },
  {
    type: "placeholder",
    label: "Golf photo, layer 3 (foreground) - supplied by Edge Isle",
    speed: 10,
    className: "left-0 bottom-0 h-[30%] w-full",
  },
  {
    type: "content",
    // Text barely drifts so the heading and button stay inside the band at every scroll position.
    speed: 6,
    content: (
      <div className="mx-4 max-w-site bg-grey-100/90 px-5 py-8 text-center text-ink sm:mx-auto sm:px-12">
        <h2 id="golf-heading" className="mb-6">
          Golf and events
        </h2>
        <dl className="mb-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {GOLF_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="max-w-[16rem]">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">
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

/** Static final state: server-rendered, shown before hydration, with JS off, and if GSAP fails to load. */
function StaticBand() {
  return <ParallaxLayers layers={layers} />;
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
      <AnimatedBand layers={layers} smoothScroll={false} />
    </section>
  );
}
