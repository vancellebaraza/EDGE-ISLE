import { z } from "zod";

/**
 * The enquiry form's rules. Imported by the form (inline errors, via React Hook Form) and by the
 * Server Action (the check that actually counts). One schema, so both always agree.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "That name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(200, "That email address is too long.")
    .email("Please enter a valid email address."),
  // Optional: empty is fine, anything else must look like a phone number.
  phone: z
    .string()
    .trim()
    .max(30, "That phone number is too long.")
    .refine((value) => value === "" || /^\+?[\d\s().-]{7,}$/.test(value), {
      message: "Please enter a valid phone number, or leave it empty.",
    }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least a sentence so we know how to help.")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** What the browser sends to the Server Action: the fields plus the anti-spam extras. */
export interface ContactSubmission extends ContactValues {
  /** Honeypot. Real visitors never see or fill it, so anything in here means a bot. */
  website: string;
  /** Cloudflare Turnstile token from the widget. */
  turnstileToken: string;
  /** Which page or form this came from, e.g. "contact". Goes into the email for Edge Isle. */
  source: string;
}

export type ContactResult =
  | { status: "success" }
  | {
      status: "error";
      /** Friendly, shown above the button. */
      message: string;
      /** Per-field messages when server validation fails. */
      fieldErrors?: Partial<Record<keyof ContactValues, string>>;
    };
