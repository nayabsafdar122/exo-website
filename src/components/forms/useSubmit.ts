"use client";

import { useState } from "react";
import { relayLead, splitFormData } from "@/lib/email-relay";

export type SubmitState = "idle" | "loading" | "success" | "error";

/** Posts a form to /api/submit as multipart FormData (supports file uploads). */
export function useSubmit(type: string) {
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(form: HTMLFormElement | FormData, extra?: Record<string, string>) {
    setState("loading");
    setError(null);
    const fd = form instanceof FormData ? form : new FormData(form);
    fd.set("type", type);
    if (extra) for (const [k, v] of Object.entries(extra)) fd.set(k, v);
    if (process.env.NEXT_PUBLIC_PREVIEW === "1") {
      // Static preview: simulate a successful submission (nothing is sent or saved)
      await new Promise((r) => setTimeout(r, 900));
      setState("success");
      return true;
    }
    try {
      const res = await fetch("/api/submit", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      // Email the lead to the company inbox unless the server already did it
      if (!json.emailed) {
        const { fields, files } = splitFormData(fd);
        void relayLead(type, fields, files);
      }
      setState("success");
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setState("error");
      return false;
    }
  }

  return { state, error, submit, reset: () => setState("idle") };
}
