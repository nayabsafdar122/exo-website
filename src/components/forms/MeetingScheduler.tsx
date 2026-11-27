"use client";

import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, Clock, Globe, Video } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
import { cn } from "@/lib/utils";
import { useSubmit } from "./useSubmit";
import { Field, FormError, Honeypot, SubmitButton, SuccessState, TextArea } from "./FormBits";

const types = [
  { id: "discovery", name: "Discovery Call", mins: 30, text: "Discuss your idea and see if we're a fit." },
  { id: "consultation", name: "Project Consultation", mins: 45, text: "Deep-dive into scope, tech and timeline." },
  { id: "partnership", name: "Partnership / Investment", mins: 30, text: "Explore strategic collaboration with EXO." },
];

// Office hours in Pakistan time (UTC+5): 10:00–18:00, 30-minute slots
const PKT_OFFSET = 5;
const OFFICE_START = 10;
const OFFICE_END = 18;

type Day = { date: Date; key: string };

function buildDays(): Day[] {
  const out: Day[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < 15) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) out.push({ date: new Date(d), key: d.toISOString().slice(0, 10) });
  }
  return out;
}

function slotsFor(day: Date) {
  const slots: Date[] = [];
  for (let h = OFFICE_START; h < OFFICE_END; h += 0.5) {
    const utc = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), Math.floor(h) - PKT_OFFSET, (h % 1) * 60);
    slots.push(new Date(utc));
  }
  return slots;
}

export function MeetingScheduler() {
  // Dates depend on the visitor's clock & time zone, so compute them only on the client
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const days = useMemo(() => (mounted ? buildDays() : null), [mounted]);
  const tz = mounted ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";
  const [type, setType] = useState(types[0].id);
  const [pickedDay, setDay] = useState<string>("");
  const day = pickedDay || days?.[0]?.key || "";
  const [slot, setSlot] = useState<string>("");
  const { state, error, submit, reset } = useSubmit("meeting");

  const selectedDay = days?.find((d) => d.key === day);
  const slots = useMemo(() => (selectedDay ? slotsFor(selectedDay.date) : []), [selectedDay]);
  const t = types.find((x) => x.id === type)!;
  const fmtTime = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  if (state === "success") {
    const chosen = new Date(slot);
    return (
      <SuccessState
        title="Meeting requested!"
        text={`${t.name} on ${chosen.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })} at ${fmtTime(chosen)} (${tz}). We'll email a calendar invite with the video link shortly.`}
        onReset={() => {
          reset();
          setSlot("");
        }}
      />
    );
  }

  return (
    <form
      className="relative grid gap-8 lg:grid-cols-[1fr_1.15fr]"
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(e.currentTarget, {
          service: t.name,
          meetingAt: slot,
          timezone: tz,
          meetingLocal: new Date(slot).toLocaleString([], { dateStyle: "full", timeStyle: "short" }),
        });
      }}
    >
      <Honeypot />
      <div>
        <h3 className="font-display text-lg font-semibold">1 · Meeting type</h3>
        <div className="mt-3 space-y-2.5">
          {types.map((x) => (
            <button
              type="button"
              key={x.id}
              onClick={() => setType(x.id)}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all",
                type === x.id ? "border-cyan-electric bg-cyan-electric/10" : "border-white/10 hover:border-cyan-electric/40",
              )}
            >
              <Video className={cn("mt-0.5 h-5 w-5", type === x.id ? "text-cyan-electric" : "text-mist")} />
              <span className="flex-1">
                <span className="flex items-center justify-between font-semibold">
                  {x.name}
                  <span className="flex items-center gap-1 text-xs font-normal text-mist"><Clock className="h-3 w-3" /> {x.mins} min</span>
                </span>
                <span className="mt-1 block text-sm text-mist">{x.text}</span>
              </span>
            </button>
          ))}
        </div>

        <h3 className="mt-8 font-display text-lg font-semibold">2 · Pick a date</h3>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {!days &&
            Array.from({ length: 10 }).map((_, i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-white/5" />)}
          {days?.map((d) => (
            <button
              type="button"
              key={d.key}
              onClick={() => {
                setDay(d.key);
                setSlot("");
              }}
              className={cn(
                "flex flex-col items-center rounded-xl border py-2.5 transition-all",
                day === d.key
                  ? "border-cyan-electric bg-cyan-electric text-ink-950 shadow-[0_0_24px_-6px_rgba(34,225,255,0.9)]"
                  : "border-white/10 hover:border-cyan-electric/40",
              )}
            >
              <span className="text-[10px] font-semibold uppercase opacity-80">{d.date.toLocaleDateString([], { weekday: "short" })}</span>
              <span className="font-display text-lg font-bold">{d.date.getDate()}</span>
              <span className="text-[10px] opacity-70">{d.date.toLocaleDateString([], { month: "short" })}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="flex items-center justify-between font-display text-lg font-semibold">
          3 · Choose a time
          <span className="flex items-center gap-1.5 text-xs font-normal text-mist">
            <Globe className="h-3.5 w-3.5" /> {tz || "Local time"}
          </span>
        </h3>
        <AnimatePresence mode="wait">
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4"
          >
            {slots.map((s) => {
              const iso = s.toISOString();
              return (
                <button
                  type="button"
                  key={iso}
                  onClick={() => setSlot(iso)}
                  className={cn(
                    "rounded-lg border py-2 text-sm transition-all",
                    slot === iso ? "border-cyan-electric bg-cyan-electric/20 text-white" : "border-white/10 text-mist hover:border-cyan-electric/40 hover:text-white",
                  )}
                >
                  {fmtTime(s)}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {slot && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
              <div className="mt-6 flex items-center gap-2 rounded-xl border border-cyan-electric/30 bg-cyan-electric/10 px-4 py-3 text-sm">
                <CalendarDays className="h-4 w-4 text-cyan-electric" />
                {t.name} · {new Date(slot).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })} at {fmtTime(new Date(slot))}
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold">4 · Your details</h3>
              <div className="mt-3 space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Field label="Full name" name="name" required autoComplete="name" />
                  <Field label="Email" name="email" type="email" required autoComplete="email" />
                </div>
                <Field label="Company (optional)" name="company" autoComplete="organization" />
                <TextArea label="What would you like to discuss?" name="message" rows={3} required />
                <FormError error={error} />
                <SubmitButton loading={state === "loading"}>Confirm Booking</SubmitButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!slot && <p className="mt-6 text-sm text-mist-dim">Select a time slot to continue.</p>}
      </div>
    </form>
  );
}
