"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { submitContact } from "@/app/actions/contact";
import { Field, FormError, Honeypot, SubmitButton, inputClass } from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/turnstile";
import { contactSchema, type ContactValues } from "@/lib/forms/contact-schema";
import { cn } from "@/lib/utils";

/**
 * The enquiry form: name, email, phone (optional), message. React Hook Form + the shared Zod schema
 * for inline errors, then the `submitContact` Server Action, which validates again, checks
 * Turnstile and sends the emails. The success message replaces the form.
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
      <div ref={successRef} tabIndex={-1} role="status" className="enter-fade rounded-xl outline-none">
        <h3 className="mb-3 text-4xl">Thank you</h3>
        <p className="text-muted-ui">We have your message and will reply within one business day.</p>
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
          className={cn(inputClass, "h-14")}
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
          className={cn(inputClass, "h-14")}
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
          className={cn(inputClass, "h-14")}
          {...register("phone")}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, "min-h-40 resize-y py-3")}
          {...register("message")}
        />
      </Field>

      <Honeypot inputRef={honeypotRef} />
      <Turnstile key={widgetKey} onToken={setToken} />
      {formError ? <FormError>{formError}</FormError> : null}
      <SubmitButton pending={isSubmitting}>Send message</SubmitButton>
    </form>
  );
}
