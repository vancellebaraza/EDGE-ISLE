import { cn } from "@/lib/utils";

// Pages import ButtonLink from here; the implementation lives with the other buttons.
export { ButtonLink } from "@/components/ui/button";

type Tone = "white" | "black" | "grey" | "brand";

interface SectionProps {
  /** Stable id: the heading gets `${id}-heading`, the section points at it. */
  id: string;
  title: string;
  /** 1 only for the single page h1. Everything else is an h2. */
  level?: 1 | 2;
  /** Optional small tracked label above the heading. */
  eyebrow?: string;
  tone?: Tone;
  /** Keep the heading for screen readers only (for sections that need a label but no visible title). */
  srOnlyTitle?: boolean;
  className?: string;
  headingClassName?: string;
  /** Slim vertical padding for short strips such as the partner footnote. */
  compact?: boolean;
  children?: React.ReactNode;
}

const toneClasses: Record<Tone, string> = {
  white: "bg-paper text-ink",
  black: "bg-ink text-white",
  grey: "bg-grey-100 text-ink",
  // Black on orange is 6.2:1. The focus ring flips to black inside .bg-brand (globals.css).
  brand: "bg-brand text-ink",
};

const eyebrowTone: Record<Tone, string> = {
  white: "text-grey-700",
  grey: "text-grey-700",
  black: "text-brand",
  brand: "text-ink",
};

/**
 * One `<section>` per page block, always named by its own heading via aria-labelledby.
 * Bands alternate white / black / grey, with orange used sparingly for the closing call to action.
 */
export function Section({
  id,
  title,
  level = 2,
  eyebrow,
  tone = "white",
  srOnlyTitle = false,
  className,
  headingClassName,
  compact = false,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <section id={id} aria-labelledby={headingId} className={cn(toneClasses[tone], className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12",
          compact ? "py-8 md:py-10" : "py-16 md:py-24",
        )}
      >
        {eyebrow && !srOnlyTitle ? (
          <p className={cn("eyebrow mb-3", eyebrowTone[tone])}>{eyebrow}</p>
        ) : null}
        <Heading id={headingId} className={cn(srOnlyTitle ? "sr-only" : "mb-8", headingClassName)}>
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}
