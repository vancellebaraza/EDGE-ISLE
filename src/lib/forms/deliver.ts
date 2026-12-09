import "server-only";

import { CONTACT } from "@/lib/constants";
import { sendEmail } from "@/lib/forms/email";

const FRIENDLY_ERROR = `Sorry, something went wrong on our side. Please try again, or email ${CONTACT.email} or call ${CONTACT.phoneDisplay}.`;

interface DeliverInput {
  /** Visitor's address: reply-to on the notification, recipient of the auto-reply. */
  visitorEmail: string;
  notification: { subject: string; text: string };
  autoReply: { subject: string; text: string };
  /** Printed to the server console when no Resend key is set in development. */
  devLog: string;
}

/**
 * The shared email step for every form: one email to Edge Isle, then a short auto-reply to the
 * visitor. No RESEND_API_KEY / RESEND_FROM: in development it logs the message and succeeds, in
 * production it returns a friendly error. If only the auto-reply fails, the enquiry still reached
 * Edge Isle, so it still counts as sent.
 */
export async function deliver({
  visitorEmail,
  notification,
  autoReply,
  devLog,
}: DeliverInput): Promise<{ status: "success" } | { status: "error"; message: string }> {
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n[form] RESEND_API_KEY / RESEND_FROM not set: logging instead of sending.\n${devLog}\n`);
      return { status: "success" };
    }
    console.error("[form] RESEND_API_KEY / RESEND_FROM missing in production.");
    return { status: "error", message: FRIENDLY_ERROR };
  }

  const notified = await sendEmail({
    to: process.env.CONTACT_TO || CONTACT.email,
    replyTo: visitorEmail,
    ...notification,
  });
  if (!notified) return { status: "error", message: FRIENDLY_ERROR };

  const replied = await sendEmail({ to: visitorEmail, ...autoReply });
  if (!replied) console.error("[form] Auto-reply could not be sent to the visitor.");

  return { status: "success" };
}
