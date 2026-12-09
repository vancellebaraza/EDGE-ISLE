"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/video/hero.mp4";
const POSTER = "/video/hero-poster.jpg";

/**
 * Optional hero video, behind the layers. It only appears when /public/video/hero.mp4 exists:
 * on desktop widths, without reduced motion or save-data, a HEAD request confirms the file and
 * only then is a <video> rendered. Otherwise nothing renders and the brand-graphic layers show,
 * so there is never an empty box. Muted, looping, playsInline, preload metadata, and it plays
 * only while on screen. (No autoplay video on mobile: CLAUDE.md.)
 * When the first frame is ready it flags the hero with data-video="on" so the opaque backdrop fades.
 */
export function HeroVideo() {
  const [available, setAvailable] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduced || !desktop || saveData) return;

    const controller = new AbortController();
    fetch(SRC, { method: "HEAD", signal: controller.signal })
      .then((res) => {
        if (res.ok && (res.headers.get("content-type") ?? "").startsWith("video")) {
          setAvailable(true);
        }
      })
      .catch(() => {
        /* missing or offline: keep the brand layers */
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!available || !video) return;
    const hero = video.closest<HTMLElement>("section");

    // Play only while the hero is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      delete hero?.dataset.video;
    };
  }, [available]);

  if (!available) return null;

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover"
      src={SRC}
      poster={POSTER}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={(event) => {
        event.currentTarget.closest<HTMLElement>("section")?.setAttribute("data-video", "on");
      }}
      onError={(event) => {
        event.currentTarget.closest<HTMLElement>("section")?.removeAttribute("data-video");
        setAvailable(false);
      }}
    />
  );
}
