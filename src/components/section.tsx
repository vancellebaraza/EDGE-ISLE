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
  /** Optional background (e.g. AtmosphereBackdrop). Use with a dark tone. */
  background?: React.ReactNode;
  children?: React.ReactNode;
}

// Two looks: a near-black gradient and off-white. "grey", "black" and "brand" are kept as aliases
// so existing pages keep working: grey and black render dark, white renders light.
// Orange is never a section background any more: it is for buttons and small accents.
const toneClasses: Record<Tone, string> = {
  white: "tone-light",
  grey: "tone-dark",
  black: "tone-dark",
  brand: "tone-dark",
};

const eyebrowTone: Record<Tone, string> = {
  white: "text-grey-700",
  grey: "text-white/70",
  black: "text-white/70",
  brand: "text-white/70",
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
  background,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(toneClasses[tone], background && "relative isolate overflow-hidden", className)}
    >
      {background}
      <div
        className={cn(
          "mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12",
          compact ? "py-6 md:py-8" : "py-12 md:py-16",
        )}
      >
        {eyebrow && !srOnlyTitle ? (
          <p className={cn("eyebrow mb-3", eyebrowTone[tone])}>{eyebrow}</p>
        ) : null}
        <Heading id={headingId} className={cn(srOnlyTitle ? "sr-only" : "mb-6 md:mb-8", headingClassName)}>
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}
