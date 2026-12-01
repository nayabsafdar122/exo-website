"use client";

import { site } from "@/lib/site";

/**
 * Email relay — forwards website leads to the company inbox (info@exorinnovation.com)
 * through FormSubmit (https://formsubmit.co). No account or API key needed.
 *
 * One-time setup: the FIRST lead triggers an "Activate form" email to the inbox.
 * Click the activation link once; every later lead is delivered automatically.
 *
 * Used only when the server didn't already send the email itself (i.e. RESEND_API_KEY
 * isn't configured), so leads are never emailed twice.
 */
const INBOX = process.env.NEXT_PUBLIC_LEADS_EMAIL || site.emails.info;
const ENDPOINT = `https://formsubmit.co/ajax/${INBOX}`;

const SKIP = new Set(["type", "company_website", "consent", "files"]);

export const leadSubjects: Record<string, string> = {
  contact: "New website inquiry",
  quote: "New quote request",
  meeting: "New meeting booking",
  application: "New job / internship application",
  newsletter: "New newsletter subscriber",
  chat: "New chatbot lead",
};

function pretty(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
}

async function post(body: FormData) {
  const res = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body });
  const json = await res.json().catch(() => ({}));
  return res.ok && String(json.success) !== "false";
}

/** Sends one lead email. Never throws — a failed email must not break the form. */
export async function relayLead(type: string, fields: Record<string, string>, files: File[] = []) {
  if (process.env.NEXT_PUBLIC_PREVIEW === "1") return false;
  const name = fields.name?.trim();
  const subject = `${leadSubjects[type] ?? "New website submission"}${name ? ` — ${name}` : ""}`;

  const build = (withFiles: boolean) => {
    const fd = new FormData();
    fd.set("_subject", `[EXO] ${subject}`);
    fd.set("_template", "table");
    fd.set("_captcha", "false");
    if (fields.email) fd.set("_replyto", fields.email);
    fd.set("Form", leadSubjects[type] ?? type);
    for (const [k, v] of Object.entries(fields)) {
      if (!SKIP.has(k) && v && v.trim()) fd.set(pretty(k), v);
    }
    fd.set("Page", typeof window !== "undefined" ? window.location.href : site.url);
    if (withFiles) files.slice(0, 1).forEach((f) => fd.set("attachment", f, f.name));
    else if (files.length) fd.set("Files", `${files.map((f) => f.name).join(", ")} (attachment could not be forwarded — ask the applicant to email it)`);
    return fd;
  };

  try {
    if (files.length) {
      try {
        if (await post(build(true))) return true;
      } catch {}
    }
    return await post(build(false));
  } catch (e) {
    console.warn("Lead email relay failed", e);
    return false;
  }
}

/** Turns FormData into plain string fields + files for relayLead. */
export function splitFormData(fd: FormData) {
  const fields: Record<string, string> = {};
  const files: File[] = [];
  for (const [k, v] of fd.entries()) {
    if (typeof v === "string") fields[k] = fields[k] ? `${fields[k]}, ${v}` : v;
    else if (v.size > 0) files.push(v);
  }
  return { fields, files };
}
