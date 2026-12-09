"use server";

import { headers } from "next/headers";
import { CONTACT, BRAND } from "@/lib/constants";
import { contactSchema, type ContactResult, type ContactSubmission } from "@/lib/forms/contact-schema";
import { oneLine, sendEmail } from "@/lib/forms/email";
import { verifyTurnstile } from "@/lib/forms/turnstile";

const FRIENDLY_ERROR = `Sorry, something went wrong on our side. Please try again, or email ${CONTACT.email} or call ${CONTACT.phoneDisplay}.`;

/**
 * Enquiry form Server Action. Reused by the Start a project page later: pass a different `source`.
 * Order: honeypot, Zod, Turnstile, then email Edge Isle, then the auto-reply.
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
  const human = await verifyTurnstile(String(submission.turnstileToken ?? ""), ip);
  if (!human) {
    return {
      status: "error",
      message: "We could not confirm you are not a robot. Please try again.",
    };
  }

  // 4. Email. No Resend key: in development log it and succeed, in production show a friendly error.
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
    if (process.env.NODE_ENV !== "production") {
      console.log(
        `\n[contact] RESEND_API_KEY / RESEND_FROM not set: logging instead of sending.\n` +
          `Source: ${source}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}\n`,
      );
      return { status: "success" };
    }
    console.error("[contact] RESEND_API_KEY / RESEND_FROM missing in production.");
    return { status: "error", message: FRIENDLY_ERROR };
  }

  const to = process.env.CONTACT_TO || CONTACT.email;

  const notified = await sendEmail({
    to,
    replyTo: email,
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
  });
  if (!notified) return { status: "error", message: FRIENDLY_ERROR };

  // 5. Auto-reply. If only this one fails, the enquiry still reached us, so it still counts as sent.
  const replied = await sendEmail({
    to: email,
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
  });
  if (!replied) console.error("[contact] Auto-reply could not be sent to the visitor.");

  return { status: "success" };
}
