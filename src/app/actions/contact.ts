"use server";

import { headers } from "next/headers";
import { CONTACT, BRAND } from "@/lib/constants";
import { contactSchema, type ContactResult, type ContactSubmission } from "@/lib/forms/contact-schema";
import { deliver } from "@/lib/forms/deliver";
import { oneLine } from "@/lib/forms/email";
import { verifyTurnstile } from "@/lib/forms/turnstile";

/**
 * Contact form Server Action. Order: honeypot, Zod, Turnstile, then the shared email step.
 * The Start a project form has its own action (project.ts) with its own schema and the same steps.
 */
export async function submitContact(submission: ContactSubmission): Promise<ContactResult> {
  // 1. Honeypot: a bot filled the hidden field. Pretend it worked and send nothing.
  if (typeof submission.website === "string" && submission.website.trim() !== "") {
    return { status: "success" };
  }

  // 2. Validate on the server, whatever the browser did.
  const parsed = contactSchema.safeParse(submission);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrors as Partial<Record<"name" | "email" | "phone" | "message", string>>,
    };
  }
  const { name, email, phone, message } = parsed.data;
  const source = oneLine(String(submission.source || "contact")).slice(0, 60);

  // 3. Turnstile.
  const ip = (await headers()).get("cf-connecting-ip");
  if (!(await verifyTurnstile(String(submission.turnstileToken ?? ""), ip))) {
    return { status: "error", message: "We could not confirm you are not a robot. Please try again." };
  }

  // 4. Email Edge Isle and send the auto-reply.
  return deliver({
    visitorEmail: email,
    devLog: `Source: ${source}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`,
    notification: {
      subject: `New enquiry from ${oneLine(name)}`,
      text: [
        `New enquiry from the website (${source}).`,
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "not given"}`,
        "",
        message,
      ].join("\n"),
    },
    autoReply: {
      subject: "We have received your message",
      text: [
        `Hi ${oneLine(name)},`,
        "",
        "Thank you for contacting Edge Isle. We have received your message and will reply within one business day.",
        "",
        `If it is urgent, call or WhatsApp us on ${CONTACT.phoneDisplay}.`,
        "",
        BRAND.legalName,
        CONTACT.address,
      ].join("\n"),
    },
  });
}
