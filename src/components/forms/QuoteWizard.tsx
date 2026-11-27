"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { services } from "@/lib/data/services";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { useSubmit } from "./useSubmit";
import { Field, FileField, FormError, Honeypot, SubmitButton, SuccessState, TextArea } from "./FormBits";

const budgets = ["< $2,000", "$2,000 – $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"];
const timelines = ["ASAP", "1 – 2 months", "3 – 6 months", "Flexible"];
const stages = ["New idea", "Existing product — improve", "Existing product — add AI", "Ongoing team / support"];
const steps = ["Services", "Project", "Your details"];

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl border px-4 py-3 text-sm transition-all",
        on
          ? "border-cyan-electric bg-cyan-electric/15 text-white shadow-[0_0_24px_-8px_rgba(34,225,255,0.8)]"
          : "border-white/10 text-mist hover:border-cyan-electric/40 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

const noop = () => () => {};

export function QuoteWizard() {
  // ?service=<title> preselects a service (links from service pages)
  const fromUrl = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get("service") ?? "",
    () => "",
  );
  const preselect = services.some((s) => s.title === fromUrl) ? fromUrl : "";
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [pickedState, setPicked] = useState<string[] | null>(null);
  const picked = pickedState ?? (preselect ? [preselect] : []);
  const [stage, setStage] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [warn, setWarn] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { state, error, submit, reset } = useSubmit("quote");

  function go(n: number) {
    if (n > step) {
      if (step === 0 && picked.length === 0) return setWarn("Please choose at least one service.");
      if (step === 1 && (!stage || !budget || !timeline)) return setWarn("Please answer all three questions.");
    }
    setWarn(null);
    setDir(n > step ? 1 : -1);
    setStep(n);
  }

  if (state === "success")
    return (
      <SuccessState
        title="Quote request received"
        text="Thanks! We'll review your requirements and send a tailored proposal, usually within 24 hours."
        onReset={() => {
          reset();
          setStep(0);
        }}
      />
    );

  return (
    <div>
      {/* progress */}
      <div className="mb-8 flex items-center gap-3">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-3">
            <div
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-bold transition-all duration-500",
                i < step && "border-cyan-electric bg-cyan-electric text-ink-950",
                i === step && "border-cyan-electric text-cyan-electric shadow-[0_0_20px_rgba(34,225,255,0.5)]",
                i > step && "border-white/15 text-mist-dim",
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn("hidden text-sm sm:block", i <= step ? "text-white" : "text-mist-dim")}>{s}</span>
            {i < steps.length - 1 && (
              <div className="relative h-px flex-1 bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-cyan-electric"
                  animate={{ width: i < step ? "100%" : "0%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <form
        ref={formRef}
        className="relative"
        onSubmit={async (e) => {
          e.preventDefault();
          await submit(e.currentTarget, {
            service: picked.join(", "),
            stage,
            budget,
            timeline,
          });
        }}
      >
        <Honeypot />
        <div className="relative min-h-[360px] overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <div>
                  <h3 className="font-display text-xl font-semibold">What can we build for you?</h3>
                  <p className="mt-1 text-sm text-mist">Select all that apply.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {services.map((s) => {
                      const on = picked.includes(s.title);
                      return (
                        <button
                          type="button"
                          key={s.slug}
                          onClick={() => setPicked(on ? picked.filter((x) => x !== s.title) : [...picked, s.title])}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                            on
                              ? "border-cyan-electric bg-cyan-electric/10 shadow-[0_0_30px_-10px_rgba(34,225,255,0.8)]"
                              : "border-white/10 hover:border-cyan-electric/40",
                          )}
                        >
                          <span
                            className={cn(
                              "grid h-10 w-10 shrink-0 place-items-center rounded-lg transition",
                              on ? "bg-cyan-electric text-ink-950" : "bg-cyan-electric/10 text-cyan-electric",
                            )}
                          >
                            <Icon name={s.icon} className="h-5 w-5" />
                          </span>
                          <span className="text-sm font-medium">{s.title}</span>
                          {on && <Check className="ml-auto h-4 w-4 text-cyan-electric" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-7">
                  <div>
                    <h3 className="font-display text-lg font-semibold">Where are you starting from?</h3>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {stages.map((s) => (
                        <Chip key={s} on={stage === s} onClick={() => setStage(s)}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">Estimated budget</h3>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {budgets.map((s) => (
                        <Chip key={s} on={budget === s} onClick={() => setBudget(s)}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">Timeline</h3>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {timelines.map((s) => (
                        <Chip key={s} on={timeline === s} onClick={() => setTimeline(s)}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 inputs stay mounted-in-DOM only on step 2 so FormData picks them up */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" name="name" required autoComplete="name" />
                    <Field label="Work email" name="email" type="email" required autoComplete="email" />
                    <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
                    <Field label="Company" name="company" autoComplete="organization" />
                  </div>
                  <TextArea label="Describe your project" name="message" required rows={4} placeholder="Goals, key features, links to references…" />
                  <FileField label="Requirements / documents (optional)" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {warn && <p className="mt-3 text-sm text-amber-200">{warn}</p>}
        <div className="mt-4"><FormError error={error} /></div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-sm font-semibold text-mist transition hover:text-white disabled:opacity-0"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {step < 2 ? (
            <button
              type="button"
              onClick={() => go(step + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-electric to-aqua px-7 py-3 text-sm font-bold text-ink-950 transition hover:-translate-y-0.5"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <div className="w-56">
              <SubmitButton loading={state === "loading"}>Request Quote</SubmitButton>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
