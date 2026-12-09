import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Edge Isle buttons (docs/design-system.md):
 *  - primary: orange fill, BLACK label (6.2:1). Never white on orange below 18px bold.
 *  - secondary: black fill, white label
 *  - onDark: frosted glass with a white label, for dark bands
 *  - link: text link with an arrow that nudges 4px on hover
 * Press = scale 0.98. Only transform and colour transition, with the strong ease-out
 * (never `transition: all`, never ease-in). Hover states only apply to hover-capable pointers
 * (Tailwind's `hover:` already wraps them in `@media (hover: hover)`).
 */
const buttonVariants = cva(
  "group/button inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-[background-color,color,transform] duration-150 ease-(--ease-out) active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand px-6 py-3 text-ink hover:bg-brand-hover",
        secondary: "bg-ink px-6 py-3 text-white hover:bg-ink-soft",
        // Frosted button for dark bands
        onDark:
          "border border-white/20 bg-white/10 px-6 py-3 text-white backdrop-blur-md hover:bg-white/20",
        outline: "border border-ink/30 px-6 py-3 text-ink hover:bg-ink hover:text-white",
        link: "min-h-0 px-0 py-1 text-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "text-base",
        lg: "min-h-14 px-8 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & ButtonVariantProps & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

/** A link that looks like a button. Internal routes use next/link; wa.me, tel: and mailto: stay anchors. */
function ButtonLink({
  href,
  children,
  className,
  variant,
  size,
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Show the arrow that nudges 4px on hover. */
  arrow?: boolean;
} & ButtonVariantProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  const content = (
    <>
      {children}
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-5 transition-transform duration-150 ease-(--ease-out) group-hover/button:translate-x-1"
        />
      ) : null}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}

export { Button, ButtonLink, buttonVariants };
