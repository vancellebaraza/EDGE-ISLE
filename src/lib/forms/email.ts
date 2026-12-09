import "server-only";

interface EmailInput {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

/**
 * Sends one plain-text email through Resend's REST API (no SDK, so nothing extra to install and
 * it runs on Cloudflare Workers). Returns true when Resend accepts it.
 */
export async function sendEmail({ to, subject, text, replyTo }: EmailInput): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !from) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!response.ok) {
      console.error("[email] Resend rejected the message:", response.status, await response.text());
    }
    return response.ok;
  } catch (error) {
    console.error("[email] Could not reach Resend:", error);
    return false;
  }
}

/** A subject or name may never carry a line break (header injection). */
export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}
