"use client";

import { ArrowRight, Send } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/data/services";
import { jobs } from "@/lib/data/content";
import { useSubmit } from "./useSubmit";
import { Field, FileField, FormError, Honeypot, SelectField, SubmitButton, SuccessState, TextArea } from "./FormBits";

const serviceOptions = [...services.map((s) => s.title), "Other / Not sure yet"];

/** Compact lead form used inside the homepage hero (Elexoft-style). */
export function HeroLeadForm() {
  const { state, error, submit, reset } = useSubmit("contact");
  if (state === "success")
    return <SuccessState title="Thank you!" text="Your inquiry is in. Our team will reply within 24 hours." onReset={reset} />;
  return (
    <form
      className="relative space-y-3.5"
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(e.currentTarget, { source: "Homepage hero" });
      }}
    >
      <Honeypot />
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" placeholder="Jane Smith" />
        <Field label="Email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
      </div>
      <SelectField label="Service needed" name="service" options={serviceOptions} required />
      <TextArea label="Project details" name="message" rows={3} required placeholder="Tell us briefly about your idea…" />
      <FileField label="Attachments (optional)" />
      <FormError error={error} />
      <SubmitButton loading={state === "loading"}>
        Send Inquiry <ArrowRight className="ml-1 inline h-4 w-4" />
      </SubmitButton>
    </form>
  );
}

export function ContactForm() {
  const { state, error, submit, reset } = useSubmit("contact");
  if (state === "success")
    return (
      <SuccessState
        title="Message received"
        text="Thanks for reaching out. A member of our team will get back to you within one business day."
        onReset={reset}
      />
    );
  return (
    <form
      className="relative space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(e.currentTarget, { source: "Contact page" });
      }}
    >
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
        <Field label="Company" name="company" autoComplete="organization" />
        <SelectField label="Inquiry type" name="service" options={["Business inquiry", "Partnership", "Product demo", "Careers", "Other"]} required />
        <SelectField label="Country" name="country" options={["Pakistan", "UAE", "USA", "UK", "Australia", "Other"]} />
      </div>
      <TextArea label="Message" name="message" required rows={5} placeholder="How can we help?" />
      <label className="flex items-start gap-3 text-xs text-mist">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 accent-cyan-electric" />
        I agree to the Privacy Policy and consent to being contacted about my inquiry.
      </label>
      <FormError error={error} />
      <SubmitButton loading={state === "loading"}>
        <Send className="mr-1 inline h-4 w-4" /> Send Message
      </SubmitButton>
    </form>
  );
}

export function NewsletterFormInner() {
  const { state, error, submit } = useSubmit("newsletter");
  if (state === "success") return <p className="mt-4 text-sm text-cyan-soft">You&apos;re subscribed. Welcome aboard!</p>;
  return (
    <form
      className="relative mt-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(e.currentTarget);
      }}
    >
      <Honeypot />
      <div className="flex rounded-full border border-white/10 bg-ink-950/60 p-1 focus-within:border-cyan-electric/60">
        <input
          name="email"
          type="email"
          required
          placeholder="you@email.com"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-mist-dim"
        />
        <button
          disabled={state === "loading"}
          className="grid h-9 w-9 place-items-center rounded-full bg-cyan-electric text-ink-950 transition hover:scale-105"
          aria-label="Subscribe"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </form>
  );
}

export function ApplicationForm({ defaultRole }: { defaultRole?: string }) {
  const { state, error, submit, reset } = useSubmit("application");
  const [role, setRole] = useState(defaultRole ?? "");
  const isIntern = jobs.find((j) => j.title === role)?.type === "Internship";
  if (state === "success")
    return (
      <SuccessState
        title="Application submitted"
        text="Thank you for applying to EXO. We review every application and will contact shortlisted candidates by email."
        onReset={reset}
      />
    );
  return (
    <form
      className="relative space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(e.currentTarget);
      }}
    >
      <Honeypot />
      <div>
        <label htmlFor="role" className="label">
          Position <span className="text-cyan-electric">*</span>
        </label>
        <select id="role" name="role" required value={role} onChange={(e) => setRole(e.target.value)} className="input">
          <option value="" disabled>
            Select a position…
          </option>
          {jobs.map((j) => (
            <option key={j.id} value={j.title} className="bg-ink-900">
              {j.title} — {j.type}
            </option>
          ))}
          <option value="General application" className="bg-ink-900">
            General application
          </option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="City / Country" name="country" required />
        <Field label="LinkedIn profile" name="linkedin" type="url" placeholder="https://linkedin.com/in/…" />
        <Field label="Portfolio / GitHub" name="portfolio" type="url" placeholder="https://…" />
        {isIntern ? (
          <>
            <Field label="University / Institute" name="university" required />
            <SelectField label="Current status" name="status" options={["Final-year student", "Fresh graduate", "Other"]} required />
          </>
        ) : (
          <>
            <SelectField label="Experience" name="experience" options={["Less than 1 year", "1–2 years", "3–5 years", "5+ years"]} />
            <Field label="Expected salary (optional)" name="salary" />
          </>
        )}
      </div>
      <TextArea label="Why do you want to join EXO?" name="message" required rows={4} />
      <FileField label="CV / Resume" name="files" accept=".pdf,.doc,.docx" multiple={false} required hint="PDF or Word · max 5MB" />
      <FormError error={error} />
      <SubmitButton loading={state === "loading"}>Submit Application</SubmitButton>
    </form>
  );
}
