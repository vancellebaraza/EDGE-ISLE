import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Temporary AI-generated atmosphere backgrounds (docs/content-gaps.md #22). Fixed file names so
 * full-size versions or real Edge Isle photos can replace the files without touching code.
 * Hero, Golf band, Services header and About intro only: never case studies, team or products.
 */
export const ATMOSPHERE = {
  eventStage: {
    src: "/images/atmosphere/event-stage.jpg",
    alt: "Dimly lit conference stage with warm spotlights, a lectern and empty rows of seats facing it",
  },
  golfFairway: {
    src: "/images/atmosphere/golf-fairway.jpg",
    alt: "Golf fairway and flag at sunrise with mist over the course",
  },
  studioDesk: {
    src: "/images/atmosphere/studio-desk.jpg",
    alt: "Creative studio desk with an open notebook, camera, colour swatches and printed samples",
  },
} as const;

interface AtmosphereImageProps {
  image: (typeof ATMOSPHERE)[keyof typeof ATMOSPHERE];
  priority?: boolean;
  className?: string;
}

/** Fills its nearest positioned parent. */
export function AtmosphereImage({ image, priority, className }: AtmosphereImageProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes="100vw"
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}

/** Image plus a dark scrim, for section backgrounds that carry text. */
export function AtmosphereBackdrop({ image }: Pick<AtmosphereImageProps, "image">) {
  return (
    <div className="absolute inset-0 -z-10">
      <AtmosphereImage image={image} />
      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
    </div>
  );
}
