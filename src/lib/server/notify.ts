import "server-only";
import { site } from "@/lib/site";
import type { Submission } from "./store";

const labels: Record<string, string> = {
  contact: "New inquiry",
  quote: "New quote request",
  meeting: "New meeting booking",
  application: "New job / internship application",
  newsletter: "New newsletter subscriber",
  chat: "New chatbot lead",
};

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/**
 * Sends an email notification via Resend (https://resend.com) when RESEND_API_KEY is set.
 * NOTIFY_EMAIL controls the recipient; applications go to the careers inbox by default.
 * Returns true when the email was accepted, so the browser-side relay (src/lib/email-relay.ts)
 * doesn't send a duplicate. Without RESEND_API_KEY it returns false and the relay takes over.
 */
export async function notify(s: Submission): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const to =
    s.type === "application"
      ? process.env.CAREERS_NOTIFY_EMAIL || site.emails.careers
      : process.env.NOTIFY_EMAIL || site.emails.info;
  const from = process.env.MAIL_FROM || `EXO Website <noreply@${new URL(site.url).hostname}>`;
  const rows = Object.entries({ Name: s.name ?? "", Email: s.email ?? "", ...s.data })
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#6f8597;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px;color:#1d1d20">${esc(String(v)).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,sans-serif"><h2 style="color:#1d1d20">${labels[s.type] ?? "New submission"}</h2><table>${rows}</table>${
    s.files.length ? `<p>Files: ${s.files.map((f) => esc(f.name)).join(", ")} (view in admin dashboard)</p>` : ""
  }</div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: s.email ?? undefined,
        subject: `${labels[s.type] ?? "Submission"}${s.name ? ` — ${s.name}` : ""}`,
        html,
      }),
    });
    if (!res.ok) console.error("Email notification failed", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("Email notification failed", e);
    return false;
  }
}
