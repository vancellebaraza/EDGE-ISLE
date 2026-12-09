import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Large, touch-friendly input look shared by every form (16px text so iOS never zooms). */
export const inputClass =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/40 transition-[border-color,background-color] duration-150 ease-(--ease-out) hover:bg-white/10 aria-[invalid=true]:border-brand";

/** Inline error: white text with an orange icon, never orange text. */
export function ErrorLine({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm text-white">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
      {children}
    </p>
  );
}

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-sm font-medium text-white">
        {label}
        {hint ? <span className="text-muted-ui font-normal">{hint}</span> : null}
      </label>
      {children}
      {error ? <ErrorLine id={`${id}-error`}>{error}</ErrorLine> : null}
    </div>
  );
}

/** Honeypot: hidden from people and assistive tech, tempting to bots. */
export function Honeypot({ inputRef }: { inputRef: React.Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input
        ref={inputRef}
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}

/** Message above the button when the server (or the network) says no. */
export function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="flex items-start gap-2 text-white">
      <AlertCircle aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
      {children}
    </p>
  );
}

/** Submit button with a loading state. */
export function SubmitButton({
  pending,
  children,
  className,
}: {
  pending: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      aria-busy={pending}
      className={cn("w-full sm:w-auto", className)}
    >
      {pending ? (
        <>
          <Loader2 aria-hidden="true" className="size-5 animate-spin" />
          Sending
        </>
      ) : (
        children
      )}
    </Button>
  );
}

/** A big tappable checkbox or radio row. The orange border shows what is chosen. */
export function OptionRow({
  type,
  label,
  ...props
}: { type: "checkbox" | "radio"; label: string } & Omit<
  React.ComponentProps<"input">,
  "type"
>) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition-[border-color,background-color] duration-150 ease-(--ease-out) hover:bg-white/10 has-[:checked]:border-brand has-[:checked]:bg-white/10">
      <input type={type} className="size-5 shrink-0 accent-[#F15A22]" {...props} />
      <span className="text-base text-white">{label}</span>
    </label>
  );
}
