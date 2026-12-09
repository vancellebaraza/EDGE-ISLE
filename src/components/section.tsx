import Link from "next/link";
import { cn } from "@/lib/utils";

type Tone = "white" | "black" | "grey";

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
  children?: React.ReactNode;
}

const toneClasses: Record<Tone, string> = {
  white: "bg-paper text-ink",
  black: "bg-ink text-white",
  grey: "bg-grey-100 text-ink",
};

/**
 * One `<section>` per page block, always named by its own heading via aria-labelledby.
 * Basic skeleton styling only: bands alternate white / black / grey.
 */
export function Section({
  id,
  title,
  level = 2,
  eyebrow,
  tone = "white",
  srOnlyTitle = false,
  className,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <section id={id} aria-labelledby={headingId} className={cn(toneClasses[tone], className)}>
      <div className="mx-auto w-full max-w-site px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        {eyebrow && !srOnlyTitle ? (
          <p className={cn("eyebrow mb-3", tone === "black" ? "text-brand" : "text-grey-700")}>
            {eyebrow}
          </p>
        ) : null}
        <Heading id={headingId} className={cn(srOnlyTitle && "sr-only", !srOnlyTitle && "mb-8")}>
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}

/** Link-style button for the skeleton. Real Button variants arrive in M2. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "onDark";
  className?: string;
}) {
  const variants = {
    primary: "bg-brand text-ink hover:bg-brand-hover",
    secondary: "bg-ink text-white hover:bg-ink-soft",
    onDark: "bg-white text-ink hover:bg-grey-100",
  } as const;
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center px-6 py-3 font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98]",
    variants[variant],
    className,
  );
  // Internal routes use next/link; wa.me, tel: and mailto: stay plain anchors.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
