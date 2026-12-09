"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * The header's outer shell. On the homepage it floats transparent over the full-screen hero and
 * turns frosted glass once the visitor scrolls past the hero. On every other page it is a sticky
 * frosted bar from the start.
 */
export function HeaderFrame({ children }: { children: React.ReactNode }) {
  const onHome = usePathname() === "/";
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const update = () => setPastHero(window.scrollY > window.innerHeight - 72);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  const frosted = !onHome || pastHero;

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-40 border-b text-white transition-[background-color,border-color] duration-200 ease-(--ease-out)",
        onHome ? "fixed" : "sticky",
        frosted
          ? "border-white/10 bg-black/60 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
