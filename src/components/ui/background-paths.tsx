"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Paths per direction (the original used 36; 9 keeps the look and costs far less). */
const PATHS_PER_DIRECTION = 9;

/** Fixed loop lengths in seconds, so the server and the browser render the same markup. */
const DURATIONS = [22, 27, 31, 24, 29, 33, 25, 30, 28] as const;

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
      duration: DURATIONS[i] ?? 26,
    };
  });
}

const STATIC_STATE = { pathLength: 1, pathOffset: 0, opacity: 0.5 };
const LOOP_STATE = {
  pathLength: [0.3, 1, 0.3],
  pathOffset: [0, 1, 0],
  opacity: [0.3, 0.6, 0.3],
};

function FloatingPaths({ position, animated }: { position: 1 | -1; animated: boolean }) {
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
        <motion.path
          key={path.id}
          d={path.d}
          stroke="currentColor"
          strokeWidth={path.width}
          strokeOpacity={path.opacity}
          initial={STATIC_STATE}
          animate={animated ? LOOP_STATE : STATIC_STATE}
          transition={
            animated
              ? { duration: path.duration, repeat: Infinity, ease: "linear" }
              : { duration: 0.3, ease: "easeOut" }
          }
        />
      ))}
    </svg>
  );
}

/**
 * Flowing line background (adapted from the 21st.dev "background paths" component) for a dark
 * section: faint white lines over the dark gradient, 9 paths each way, fixed durations (no
 * Math.random), paused while the section is off screen, and static lines under reduced motion.
 * Renders a <section>: pass `id` and `aria-labelledby`. Content goes on top.
 */
export function BackgroundPaths({
  children,
  className,
  ...props
}: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animated = inView && !reduceMotion;

  return (
    <section ref={ref} className={cn("tone-dark relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0">
          <FloatingPaths position={1} animated={animated} />
        </div>
        <div className="absolute inset-0">
          <FloatingPaths position={-1} animated={animated} />
        </div>
      </div>
      {children}
    </section>
  );
}
