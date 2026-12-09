import { z } from "zod";
import { WAYS_TO_WORK } from "@/lib/constants";
import type { FormResult } from "@/lib/forms/result";

/** Step 1 of the brief: "What do you need? Tick one or more." (docs/brief.md) */
export const PROJECT_NEEDS = [
  "Strategy",
  "Creative & Brand",
  "Advertising/PR/Digital",
  "Event or Activation",
  "Golf Tournament",
  "Merchandise",
  "Content/Photo/Video",
] as const;

/** Step 2: "How would you like to work?" Same five options as the Ways to work page. */
export const PROJECT_WAYS: readonly string[] = WAYS_TO_WORK.map((way) => way.title);

/** Phone rule shared with the contact form: empty is fine, anything else must look like a number. */
const optionalPhone = z
  .string()
  .trim()
  .max(30, "That phone number is too long.")
  .refine((value) => value === "" || /^\+?[\d\s().-]{7,}$/.test(value), {
    message: "Please enter a valid phone number, or leave it empty.",
  });

const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters.`);

/**
 * The Start a project brief, as the brief lists it: what they need, how they want to work,
 * details (objective, target date, budget range, audience size or quantity) and contact
 * (name, organisation, role, email, phone/WhatsApp, how they heard about us), plus the consent
 * tick the brief requires on every form. KES budget bands and "heard about us" options are not
 * defined in the brief yet, so those two are free text (docs/content-gaps.md #5).
 */
export const projectSchema = z.object({
  needs: z
    .array(z.enum(PROJECT_NEEDS))
    .min(1, "Please choose at least one.")
    .max(PROJECT_NEEDS.length),
  workWith: z
    .string()
    .min(1, "Please choose how you would like to work.")
    .refine((value) => PROJECT_WAYS.includes(value), "Please choose one of the options."),
  objective: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your objective.")
    .max(3000, "Please keep this under 3,000 characters."),
  targetDate: optionalText(40),
  budget: optionalText(100),
  audience: optionalText(100),
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  organisation: optionalText(150),
  role: optionalText(100),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(200, "That email address is too long.")
    .email("Please enter a valid email address."),
  phone: optionalPhone,
  heardAbout: optionalText(200),
  consent: z.boolean().refine((value) => value === true, {
    message: "Please tick the box so we can respond to your enquiry.",
  }),
});

export type ProjectValues = z.infer<typeof projectSchema>;

export interface ProjectSubmission extends ProjectValues {
  /** Honeypot: real visitors never fill it. */
  website: string;
  turnstileToken: string;
  /** "start-a-project": tells Edge Isle where the brief came from. */
  source: string;
}

export type ProjectResult = FormResult<keyof ProjectValues>;
