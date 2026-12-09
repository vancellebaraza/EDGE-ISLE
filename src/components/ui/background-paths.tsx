"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Paths per direction. 9 each way = 18 lines (the original used 36). */
const PATHS_PER_DIRECTION = 9;

function buildPaths(position: 1 | -1) {
  return Array.from({ length: PATHS_PER_DIRECTION }, (_, i) => {
    // Step by 4 so 9 paths span the same area the original's 36 did.
    const k = i * 4;
    const a = 380 - k * 5 * position;
    const b = 312 - k * 5 * position;
    const c = 152 - k * 5 * position;
    const d = 684 - k * 5 * position;
    const e = 616 - k * 5 * position;
    return {
      id: `${position}-${i}`,
      d: `M-${a} -${189 + k * 6}C-${a} -${189 + k * 6} -${b} ${216 - k * 6} ${c} ${343 - k * 6}C${e} ${470 - k * 6} ${d} ${875 - k * 6} ${d} ${875 - k * 6}`,
      width: 0.5 + i * 0.1,
      opacity: 0.08 + i * 0.03,
    };
  });
}

/** Static lines, drawn once. No per-path animation: the whole layer moves instead (see CSS). */
function PathLayer({ position }: { position: 1 | -1 }) {
  return (
    <svg
      className="h-full w-full text-white"
      viewBox="0 0 696 316"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {buildPaths(position).map((path) => (
        <path
          key={path.id}
          d={path.d}
          stroke="currentColor"
          strokeWidth={path.width}
          strokeOpacity={path.opacity}
        />
      ))}
    </svg>
  );
}

/**
 * Flowing line background (adapted from the 21st.dev "background paths" component) for a dark
 * section: 18 faint white lines over the dark gradient, drawn once as static SVG. Only the two
 * layers as a whole drift, with a slow CSS transform loop (translate + a small rotation, 44s and
 * 56s, alternating direction, compositor only, no JS animation loop). The loop is paused while the
 * section is off screen and removed under prefers-reduced-motion (see `.paths-layer` in globals.css).
 * Renders a <section>: pass `id` and `aria-labelledby`. Content goes on top.
 */
export function BackgroundPaths({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-paths-running={inView}
      className={cn("tone-dark relative isolate overflow-hidden", className)}
      {...props}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Oversized so the drift and rotation never reveal an edge */}
        <div className="paths-layer paths-layer-a absolute -inset-[8%] will-change-transform">
          <PathLayer position={1} />
        </div>
        <div className="paths-layer paths-layer-b absolute -inset-[8%] will-change-transform">
          <PathLayer position={-1} />
        </div>
      </div>
      {children}
    </section>
  );
}
