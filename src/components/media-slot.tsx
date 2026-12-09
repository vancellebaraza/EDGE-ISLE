import Image from "next/image";
import { cn } from "@/lib/utils";

interface MediaSurfaceProps {
  /** What photo goes here, e.g. "Golf event photo, 16:9, supplied by Edge Isle". */
  label: string;
  className?: string;
  /** Hide the label (the parent already names it). */
  quiet?: boolean;
}

/**
 * The designed stand-in for a photo Edge Isle still owes us: a dark surface with a soft
 * gradient, a faint Edge Isle mark and a small quiet label. Fills its parent. Never a stock image,
 * never a dashed box.
 */
export function MediaSurface({ label, className, quiet = false }: MediaSurfaceProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative h-full w-full overflow-hidden bg-[linear-gradient(135deg,#2a2b2e_0%,#161719_55%,#0b0b0c_100%)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(40rem_20rem_at_20%_0%,rgb(255_255_255/0.08),transparent_70%)]"
      />
      <Image
        src="/brand/edge-isle-mark-reversed.svg"
        alt=""
        width={160}
        height={160}
        unoptimized
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-auto w-1/4 max-w-40 min-w-14 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      />
      {quiet ? null : (
        <span className="absolute inset-x-0 bottom-0 p-3 text-xs text-white/60 md:p-4">{label}</span>
      )}
    </div>
  );
}

interface MediaSlotProps {
  label: string;
  className?: string;
  /** Tailwind aspect class, default 4:3. */
  aspect?: string;
}

/**
 * Photo placeholder with a fixed aspect ratio and rounded corners.
 * Development builds only: once real media exists the slot is replaced; in production
 * an empty image slot must hide its section (see docs/content-model.md).
 */
export function MediaSlot({ label, className, aspect = "aspect-[4/3]" }: MediaSlotProps) {
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl border border-white/10", aspect, className)}>
      <MediaSurface label={label} />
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
    <p className={cn("text-muted-ui border-l-2 border-brand py-1 pl-3 text-sm", className)}>
      <strong className="font-semibold">[CONTENT NEEDED:</strong> {children}
      <strong className="font-semibold">]</strong>
    </p>
  );
}
