"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { submitProject } from "@/app/actions/project";
import {
  ErrorLine,
  Field,
  FormError,
  Honeypot,
  OptionRow,
  SubmitButton,
  inputClass,
} from "@/components/forms/fields";
import { Turnstile } from "@/components/forms/turnstile";
import { WAYS_TO_WORK } from "@/lib/constants";
import {
  PROJECT_NEEDS,
  projectSchema,
  type ProjectValues,
} from "@/lib/forms/project-schema";
import { cn } from "@/lib/utils";

/** Service pages link here with ?service=<slug>. Map it to the matching "What do you need?" option. */
const SERVICE_TO_NEED: Record<string, (typeof PROJECT_NEEDS)[number]> = {
  "strategy-marketing-communications": "Strategy",
  "creative-design-brand": "Creative & Brand",
  "advertising-pr-digital": "Advertising/PR/Digital",
  events: "Event or Activation",
  "golf-tournaments": "Golf Tournament",
  "branding-merchandise-production": "Merchandise",
  "content-photography-video": "Content/Photo/Video",
};

const CARD = "glass p-6 md:p-8";

/**
 * Start a project: one page, four grouped sections (what you need, how you would like to work,
 * details, contact), the fields the brief lists and nothing else. Same styling, honeypot,
 * Turnstile and email pipeline as the contact form, with its own schema and `submitProject`
 * action. Ways to work and the service pages pre-select options through ?type= and ?service=.
 * On success it goes to /thank-you/project.
 */
export function ProjectForm({ source = "start-a-project" }: { source?: string }) {
  const router = useRouter();
  const params = useSearchParams();

  const presetNeed = SERVICE_TO_NEED[params.get("service") ?? ""];
  const presetWay = WAYS_TO_WORK.find((way) => way.slug === params.get("type"))?.title ?? "";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      needs: presetNeed ? [presetNeed] : [],
      workWith: presetWay,
      objective: "",
      targetDate: "",
      budget: "",
      audience: "",
      name: "",
      organisation: "",
      role: "",
      email: "",
      phone: "",
      heardAbout: "",
      consent: false,
    },
    mode: "onTouched",
  });

  const [token, setToken] = useState("");
  const [widgetKey, setWidgetKey] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const needsToken = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    if (needsToken && !token) {
      setFormError("Please wait a moment for the security check to finish, then send again.");
      return;
    }

    try {
      const result = await submitProject({
        ...values,
        website: honeypotRef.current?.value ?? "",
        turnstileToken: token,
        source,
      });

      if (result.status === "success") {
        setRedirecting(true); // keep the button disabled while the next page loads
        router.push("/thank-you/project");
        return;
      }
      setFormError(result.message);
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as keyof ProjectValues, { message });
      }
    } catch {
      setFormError("Sorry, we could not send that. Please check your connection and try again.");
    }
    // A Turnstile token works once, so get a fresh one for the next attempt.
    setToken("");
    setWidgetKey((key) => key + 1);
  });

  const needsError = errors.needs?.message as string | undefined;

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-3xl space-y-4">
      {/* 1. What do you need? */}
      <section aria-labelledby="needs-heading" className={CARD}>
        <h2 id="needs-heading" className="mb-1 text-3xl">
          What do you need?
        </h2>
        <p className="text-muted-ui mb-5">Tick one or more.</p>
        <div
          role="group"
          aria-labelledby="needs-heading"
          aria-describedby={needsError ? "needs-error" : undefined}
          className="grid gap-3 sm:grid-cols-2"
        >
          {PROJECT_NEEDS.map((need) => (
            <OptionRow key={need} type="checkbox" label={need} value={need} {...register("needs")} />
          ))}
        </div>
        {needsError ? <ErrorLine id="needs-error">{needsError}</ErrorLine> : null}
      </section>

      {/* 2. How would you like to work? */}
      <section aria-labelledby="work-heading" className={CARD}>
        <h2 id="work-heading" className="mb-5 text-3xl">
          How would you like to work?
        </h2>
        <div
          role="radiogroup"
          aria-labelledby="work-heading"
          aria-describedby={errors.workWith ? "workWith-error" : undefined}
          className="grid gap-3 sm:grid-cols-2"
        >
          {WAYS_TO_WORK.map((way) => (
            <OptionRow
              key={way.slug}
              type="radio"
              label={way.title}
              value={way.title}
              {...register("workWith")}
            />
          ))}
        </div>
        {errors.workWith ? (
          <ErrorLine id="workWith-error">{errors.workWith.message}</ErrorLine>
        ) : null}
      </section>

      {/* 3. Details */}
      <section aria-labelledby="details-heading" className={cn(CARD, "space-y-5")}>
        <h2 id="details-heading" className="text-3xl">
          Details
        </h2>
        <Field id="objective" label="Objective" error={errors.objective?.message}>
          <textarea
            id="objective"
            rows={5}
            aria-invalid={errors.objective ? true : undefined}
            aria-describedby={errors.objective ? "objective-error" : undefined}
            className={cn(inputClass, "min-h-36 resize-y py-3")}
            {...register("objective")}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="targetDate" label="Target date" hint="(optional)" error={errors.targetDate?.message}>
            <input
              id="targetDate"
              type="date"
              aria-invalid={errors.targetDate ? true : undefined}
              aria-describedby={errors.targetDate ? "targetDate-error" : undefined}
              className={cn(inputClass, "h-14 [color-scheme:dark]")}
              {...register("targetDate")}
            />
          </Field>
          <Field
            id="budget"
            label="Approximate budget range (KES)"
            hint="(optional)"
            error={errors.budget?.message}
          >
            <input
              id="budget"
              type="text"
              aria-invalid={errors.budget ? true : undefined}
              aria-describedby={errors.budget ? "budget-error" : undefined}
              className={cn(inputClass, "h-14")}
              {...register("budget")}
            />
          </Field>
        </div>
        <Field
          id="audience"
          label="Audience size or quantity"
          hint="(optional)"
          error={errors.audience?.message}
        >
          <input
            id="audience"
            type="text"
            aria-invalid={errors.audience ? true : undefined}
            aria-describedby={errors.audience ? "audience-error" : undefined}
            className={cn(inputClass, "h-14")}
            {...register("audience")}
          />
        </Field>
      </section>

      {/* 4. Contact */}
      <section aria-labelledby="contact-heading" className={cn(CARD, "space-y-5")}>
        <h2 id="contact-heading" className="text-3xl">
          Contact
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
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
          <Field id="organisation" label="Organisation" hint="(optional)" error={errors.organisation?.message}>
            <input
              id="organisation"
              type="text"
              autoComplete="organization"
              aria-invalid={errors.organisation ? true : undefined}
              aria-describedby={errors.organisation ? "organisation-error" : undefined}
              className={cn(inputClass, "h-14")}
              {...register("organisation")}
            />
          </Field>
          <Field id="role" label="Role" hint="(optional)" error={errors.role?.message}>
            <input
              id="role"
              type="text"
              autoComplete="organization-title"
              aria-invalid={errors.role ? true : undefined}
              aria-describedby={errors.role ? "role-error" : undefined}
              className={cn(inputClass, "h-14")}
              {...register("role")}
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
          <Field id="phone" label="Phone/WhatsApp" hint="(optional)" error={errors.phone?.message}>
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
          <Field
            id="heardAbout"
            label="How you heard about us"
            hint="(optional)"
            error={errors.heardAbout?.message}
          >
            <input
              id="heardAbout"
              type="text"
              aria-invalid={errors.heardAbout ? true : undefined}
              aria-describedby={errors.heardAbout ? "heardAbout-error" : undefined}
              className={cn(inputClass, "h-14")}
              {...register("heardAbout")}
            />
          </Field>
        </div>

        {/* Consent (the brief requires a consent checkbox on every form) */}
        <div>
          <label className="flex min-h-12 cursor-pointer items-start gap-3 py-2">
            <input
              type="checkbox"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-0.5 size-5 shrink-0 accent-[#F15A22]"
              {...register("consent")}
            />
            <span className="text-base text-white">
              I agree to Edge Isle processing my details to respond to this enquiry, as described in
              the{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent ? <ErrorLine id="consent-error">{errors.consent.message}</ErrorLine> : null}
        </div>
      </section>

      <Honeypot inputRef={honeypotRef} />
      <Turnstile key={widgetKey} onToken={setToken} />
      {formError ? <FormError>{formError}</FormError> : null}
      <SubmitButton pending={isSubmitting || redirecting}>Send project brief</SubmitButton>
    </form>
  );
}
