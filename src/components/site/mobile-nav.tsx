"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { MAIN_NAV, whatsappUrl } from "@/lib/constants";

const FOCUSABLE = "a[href], button:not([disabled])";

/**
 * Phone navigation (md:hidden). The button opens a full-screen frosted glass overlay with a dark
 * gradient: large serif links, a close button top right, and the Start a project and WhatsApp
 * buttons at the bottom. While open the page behind does not scroll, focus stays inside the
 * overlay, Escape or tapping a link closes it, and the floating WhatsApp button hides
 * (html[data-menu-open] in globals.css). The links fade and slide in one after another (CSS only,
 * under 400ms in total, skipped under reduced motion).
 */
export function MobileNav() {
  // The menu counts as open only on the page where it was opened, so any navigation closes it.
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = (returnFocus = true) => {
    setOpenedAt(null);
    if (returnFocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    // Lock the page behind the overlay and tell the floating WhatsApp button to hide.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    root.dataset.menuOpen = "true";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep focus inside the overlay.
      const items = overlayRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    // The menu is phone-only: if the window grows to desktop width, close it and unlock.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) close(false);
    };
    desktop.addEventListener("change", onResize);

    return () => {
      root.style.overflow = previousOverflow;
      delete root.dataset.menuOpen;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
    // `close` only calls state setters and a ref, so it is stable enough for this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // The overlay is portalled to <body>: the header uses backdrop-filter, which would otherwise
  // trap a position:fixed child inside the header's box.
  const overlay = open
    ? createPortal(
        <div
          ref={overlayRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="menu-overlay fixed inset-0 z-50 flex h-dvh flex-col overscroll-contain bg-[linear-gradient(165deg,rgb(8_8_9/0.92)_0%,rgb(20_21_23/0.9)_55%,rgb(34_35_38/0.88)_100%)] text-white backdrop-blur-2xl backdrop-saturate-150 md:hidden"
        >
          <div className="flex shrink-0 justify-end px-3 pt-2">
            <button
              ref={closeRef}
              type="button"
              onClick={() => close()}
              className="inline-flex size-14 items-center justify-center rounded-full transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-white/10 active:scale-[0.94]"
            >
              <span className="sr-only">Close menu</span>
              <X aria-hidden="true" className="size-8" />
            </button>
          </div>

          <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto px-6">
            <ul>
              {MAIN_NAV.map((item, i) => (
                <li
                  key={item.href}
                  className="menu-item border-b border-white/10 last:border-b-0"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={() => close(false)}
                    className="font-display flex min-h-16 items-center py-2 text-5xl tracking-tight text-white transition-colors duration-150 ease-(--ease-out) active:text-white/70"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className="menu-item flex shrink-0 flex-col gap-3 px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            style={{ "--i": MAIN_NAV.length } as React.CSSProperties}
          >
            <ButtonLink href="/start-a-project" size="lg" className="w-full">
              Start a project
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="onDark" size="lg" className="w-full">
              <MessageCircle aria-hidden="true" className="size-5" />
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-haspopup="dialog"
        onClick={() => setOpenedAt(pathname)}
        className="inline-flex size-12 items-center justify-center transition-transform duration-150 ease-(--ease-out) active:scale-[0.96]"
      >
        <span className="sr-only">Open menu</span>
        <Menu aria-hidden="true" className="size-7" />
      </button>
      {overlay}
    </div>
  );
}
