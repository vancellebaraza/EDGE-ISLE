"use server";

import { headers } from "next/headers";
import { BRAND, CONTACT } from "@/lib/constants";
import { deliver } from "@/lib/forms/deliver";
import { oneLine } from "@/lib/forms/email";
import {
  projectSchema,
  type ProjectResult,
  type ProjectSubmission,
  type ProjectValues,
} from "@/lib/forms/project-schema";
import { verifyTurnstile } from "@/lib/forms/turnstile";

const or = (value: string) => value || "not given";

/** Every answer, labelled, in the order the form asks them. */
function briefText(values: ProjectValues, source: string): string {
  return [
    `New project brief from the website (${source}).`,
    "",
    "WHAT THEY NEED",
    ...values.needs.map((need) => `- ${need}`),
    "",
    "HOW THEY WOULD LIKE TO WORK",
    values.workWith,
    "",
    "DETAILS",
    `Objective: ${values.objective}`,
    `Target date: ${or(values.targetDate)}`,
    `Approximate budget range (KES): ${or(values.budget)}`,
    `Audience size or quantity: ${or(values.audience)}`,
    "",
    "CONTACT",
    `Name: ${values.name}`,
    `Organisation: ${or(values.organisation)}`,
    `Role: ${or(values.role)}`,
    `Email: ${values.email}`,
    `Phone/WhatsApp: ${or(values.phone)}`,
    `How they heard about us: ${or(values.heardAbout)}`,
    "",
    "Consent to be contacted about this enquiry: yes",
  ].join("\n");
}

/**
 * Start a project Server Action: same steps as the contact form (honeypot, Zod, Turnstile, then the
 * shared email step) with the project schema. Reusing the contact form's pieces keeps both forms
 * behaving the same way.
 */
export async function submitProject(submission: ProjectSubmission): Promise<ProjectResult> {
  // 1. Honeypot.
  if (typeof submission.website === "string" && submission.website.trim() !== "") {
    return { status: "success" };
  }

  // 2. Validate on the server.
  const parsed = projectSchema.safeParse(submission);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrors as Partial<Record<keyof ProjectValues, string>>,
    };
  }
  const values = parsed.data;
  const source = oneLine(String(submission.source || "start-a-project")).slice(0, 60);

  // 3. Turnstile.
  const ip = (await headers()).get("cf-connecting-ip");
  if (!(await verifyTurnstile(String(submission.turnstileToken ?? ""), ip))) {
    return { status: "error", message: "We could not confirm you are not a robot. Please try again." };
  }

  // 4. Email Edge Isle the full brief, then a short auto-reply.
  const text = briefText(values, source);
  const organisation = oneLine(values.organisation);
  return deliver({
    visitorEmail: values.email,
    devLog: text,
    notification: {
      subject: `New project brief from ${oneLine(values.name)}${organisation ? ` (${organisation})` : ""}`,
      text,
    },
    autoReply: {
      subject: "We have received your project brief",
      text: [
        `Hi ${oneLine(values.name)},`,
        "",
        "Thank you for sending Edge Isle your project brief. We have received it and will reply within one business day.",
        "",
        `If it is urgent, call or WhatsApp us on ${CONTACT.phoneDisplay}.`,
        "",
        BRAND.legalName,
        CONTACT.address,
      ].join("\n"),
    },
  });
}
