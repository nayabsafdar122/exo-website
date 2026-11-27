"use client";

import { motion } from "motion/react";
import { Check, ChevronDown, LoaderCircle, Paperclip, X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Honeypot field — bots fill it, humans never see it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  className,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  autoComplete?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-cyan-electric">*</span>}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} className="input" />
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  required,
  className,
  defaultValue,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  className?: string;
  defaultValue?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-cyan-electric">*</span>}
      </label>
      <div className="relative">
        <select id={name} name={name} required={required} defaultValue={defaultValue ?? ""} className="input appearance-none pr-10">
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="bg-ink-900">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-cyan-electric" />
      </div>
    </div>
  );
}

export function TextArea({
  label,
  name,
  required,
  placeholder,
  rows = 4,
  className,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-cyan-electric">*</span>}
      </label>
      <textarea id={name} name={name} required={required} placeholder={placeholder} rows={rows} className="input resize-none" />
    </div>
  );
}

export function FileField({
  label,
  name = "files",
  accept,
  multiple = true,
  hint,
  required,
}: {
  label: string;
  name?: string;
  accept?: string;
  multiple?: boolean;
  hint?: string;
  required?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div>
      <span className="label">
        {label} {required && <span className="text-cyan-electric">*</span>}
      </span>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="flex w-full items-center gap-3 rounded-xl border border-dashed border-cyan-electric/30 bg-cyan-electric/5 px-4 py-3 text-left text-sm text-mist transition hover:border-cyan-electric/70 hover:bg-cyan-electric/10"
      >
        <Paperclip className="h-4 w-4 text-cyan-electric" />
        {files.length ? `${files.length} file${files.length > 1 ? "s" : ""} selected` : "Choose files"}
        <span className="ml-auto text-xs text-mist-dim">{hint ?? "PDF, DOC, PNG · max 5MB"}</span>
      </button>
      <input
        ref={ref}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        required={required}
        className="sr-only"
        onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
      />
      {files.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {files.map((f) => (
            <li key={f.name} className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-mist">
              {f.name}
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => {
                  const dt = new DataTransfer();
                  files.filter((x) => x !== f).forEach((x) => dt.items.add(x));
                  if (ref.current) ref.current.files = dt.files;
                  setFiles(Array.from(dt.files));
                }}
              >
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SubmitButton({ loading, children, className }: { loading: boolean; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-electric to-aqua px-6 py-3.5 text-sm font-bold text-ink-950 shadow-[0_10px_40px_-10px_rgba(34,225,255,0.7)] transition hover:-translate-y-0.5 disabled:opacity-70",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
      <span className="relative">{loading ? "Sending…" : children}</span>
    </button>
  );
}

export function FormError({ error }: { error: string | null }) {
  if (!error) return null;
  return <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{error}</p>;
}

export function SuccessState({ title, text, onReset }: { title: string; text: string; onReset?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center py-8 text-center"
      role="status"
    >
      <div className="relative grid h-20 w-20 place-items-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-electric/30" />
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
          className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-cyan-electric to-aqua text-ink-950 shadow-[0_0_40px_rgba(34,225,255,0.6)]"
        >
          <Check className="h-8 w-8" strokeWidth={3} />
        </motion.span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-mist">{text}</p>
      {onReset && (
        <button onClick={onReset} className="mt-6 text-sm font-semibold text-cyan-electric hover:underline">
          Send another
        </button>
      )}
    </motion.div>
  );
}
