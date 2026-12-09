import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MediaCardImage {
  src: string;
  /** Real alt text, never empty for a content photo. */
  alt: string;
}

interface MediaCardProps {
  href: string;
  /** Client, item or service name. Large, in the serif font. */
  title: string;
  /** Small label above the title: a category, "Case study", a service number. */
  label: string;
  /** Optional line under the title. */
  description?: string;
  /** Optional link text with a nudging arrow, e.g. "View case study". */
  cta?: string;
  /**
   * The photo. Leave it out until Edge Isle supplies one and the card renders compact and
   * typographic. Pass it and the same card shows the photo on top, with the same text below, so
   * nothing around it has to change. (Remote images also need an images.remotePatterns entry or the
   * Sanity loader.)
   */
  image?: MediaCardImage;
  /** Photo aspect class. Cards in a grid should share one value. */
  aspect?: string;
  sizes?: string;
  /** Heading level: h3 inside a section that has its own h2, h2 on pages whose cards are the content. */
  as?: "h2" | "h3";
  className?: string;
}

/**
 * The one card for work, services and merchandise.
 *  - no photo: a compact dark typographic card: small label, thin orange accent line, the name in
 *    large serif, a faint Edge Isle mark in the corner. No empty image box, no placeholder text.
 *  - with photo: a frosted glass card with the photo on top and the same text beneath.
 * Photo needed per card (kept out of the visible UI on purpose, see docs/content-gaps.md #21):
 *  case studies 4:3 photo of the project; products 1:1 plain and branded mock-up; categories 1:1.
 */
export function MediaCard({
  href,
  title,
  label,
  description,
  cta,
  image,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  as: Heading = "h3",
  className,
}: MediaCardProps) {
  const ctaRow = cta ? (
    <span className="mt-auto inline-flex items-center gap-1 pt-4 font-medium">
      {cta}
      <ArrowRight
        aria-hidden="true"
        className="size-5 transition-transform duration-150 ease-(--ease-out) group-hover:translate-x-1"
      />
    </span>
  ) : null;

  if (image) {
    return (
      <Link href={href} className={cn("glass group flex h-full flex-col p-3", className)}>
        <div className={cn("relative w-full overflow-hidden rounded-xl", aspect)}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-300 ease-(--ease-out) group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
          <p className="text-muted-ui mb-1 text-sm font-medium">{label}</p>
          <Heading className="text-3xl">{title}</Heading>
          {description ? <p className="text-muted-ui mt-2 text-sm">{description}</p> : null}
          {ctaRow}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(135deg,#1d1e20_0%,#111214_55%,#0a0a0b_100%)] p-5 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] transition-[transform,border-color] duration-200 ease-(--ease-out) hover:-translate-y-0.5 hover:border-white/25 md:p-6",
        className,
      )}
    >
      {/* Faint Edge Isle mark in the corner */}
      <Image
        src="/brand/edge-isle-mark-reversed.svg"
        alt=""
        width={120}
        height={120}
        unoptimized
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 h-auto w-24 opacity-[0.07] md:w-28"
      />
      <p className="relative mb-3 text-sm font-medium text-white/70">{label}</p>
      <span aria-hidden="true" className="relative mb-4 block h-0.5 w-10 bg-brand" />
      <Heading className="relative text-3xl md:text-4xl">{title}</Heading>
      {description ? (
        <p className="relative mt-3 text-sm leading-relaxed text-white/70">{description}</p>
      ) : null}
      {ctaRow ? <div className="relative flex flex-1 flex-col">{ctaRow}</div> : null}
    </Link>
  );
}
