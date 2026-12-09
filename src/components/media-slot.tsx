import { cn } from "@/lib/utils";

interface MediaSlotProps {
  /** What photo goes here, e.g. "Golf event photo, 16:9, supplied by Edge Isle". */
  label: string;
  className?: string;
  /** Tailwind aspect class, default 4:3. */
  aspect?: string;
}

/**
 * Grey placeholder for a photo Edge Isle still owes us. Never a stock image.
 * Development builds only: once real media exists the slot is replaced; in production
 * an empty image slot must hide its section (see docs/content-model.md).
 */
export function MediaSlot({ label, className, aspect = "aspect-[4/3]" }: MediaSlotProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "flex w-full items-center justify-center border-2 border-dashed border-grey-40 bg-grey-100 p-4 text-center text-sm text-grey-700",
        aspect,
        className,
      )}
    >
      <span>{label}</span>
    </div>
  );
}

/**
 * Visible note for copy or data the brief does not give us. Lists what is missing so
 * it can be tracked in docs/content-gaps.md. Never invent the copy.
 */
export function ContentNeeded({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "border-l-4 border-dashed border-grey-40 bg-transparent py-1 pl-3 text-sm text-grey-700",
        className,
      )}
    >
      <strong className="font-semibold">[CONTENT NEEDED:</strong> {children}
      <strong className="font-semibold">]</strong>
    </p>
  );
}
