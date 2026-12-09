"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { submitContact } from "@/app/actions/contact";
import { Turnstile } from "@/components/forms/turnstile";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactValues } from "@/lib/forms/contact-schema";
import { cn } from "@/lib/utils";

const INPUT =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white placeholder:text-white/40 transition-[border-color,background-color] duration-150 ease-(--ease-out) hover:bg-white/10 aria-[invalid=true]:border-brand";

function Field({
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
      {error ? (
        // Errors are white text with an orange icon, never orange text.
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm text-white">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The enquiry form: name, email, phone (optional), message. React Hook Form + the shared Zod schema
 * for inline errors, then the `submitContact` Server Action, which validates again, checks
 * Turnstile and sends the emails. Reuse it on Start a project by passing another `source`.
 * The success message replaces the form.
 */
export function ContactForm({ source = "contact" }: { source?: string }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
    mode: "onTouched",
  });

  const [token, setToken] = useState("");
  const [widgetKey, setWidgetKey] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const needsToken = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    if (needsToken && !token) {
      setFormError("Please wait a moment for the security check to finish, then send again.");
      return;
    }

    try {
      const result = await submitContact({
        ...values,
        website: honeypotRef.current?.value ?? "",
        turnstileToken: token,
        source,
      });

      if (result.status === "success") {
        setSent(true);
        return;
      }
      setFormError(result.message);
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as keyof ContactValues, { message });
      }
    } catch {
      setFormError("Sorry, we could not send that. Please check your connection and try again.");
    }
    // A Turnstile token works once, so get a fresh one for the next attempt.
    setToken("");
    setWidgetKey((key) => key + 1);
  });

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="enter-fade rounded-xl outline-none"
      >
        <h3 className="mb-3 text-4xl">Thank you</h3>
        <p className="text-muted-ui">
          We have your message and will reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id="name" label="Name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={cn(INPUT, "h-14")}
          {...register("name")}
        />
      </Field>

      <Field id="email" label="Email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={cn(INPUT, "h-14")}
          {...register("email")}
        />
      </Field>

      <Field id="phone" label="Phone" hint="(optional)" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={cn(INPUT, "h-14")}
          {...register("phone")}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(INPUT, "min-h-40 resize-y py-3")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          ref={honeypotRef}
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <Turnstile key={widgetKey} onToken={setToken} />

      {formError ? (
        <p role="alert" className="flex items-start gap-2 text-white">
          <AlertCircle aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
          {formError}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-5 animate-spin" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
