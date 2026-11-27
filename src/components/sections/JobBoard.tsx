"use client";

import { AnimatePresence, motion } from "motion/react";
import { Briefcase, ChevronDown, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { jobs } from "@/lib/data/content";
import { ApplicationForm } from "@/components/forms/Forms";
import { cn } from "@/lib/utils";

export function JobBoard() {
  const [filter, setFilter] = useState<"All" | "Full-time" | "Internship">("All");
  const [open, setOpen] = useState<string | null>(null);
  const [role, setRole] = useState<string | undefined>();
  const [formKey, setFormKey] = useState(0);
  const list = jobs.filter((j) => filter === "All" || j.type === filter);

  function apply(title: string) {
    setRole(title);
    setFormKey((k) => k + 1);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div id="openings" className="scroll-mt-28">
        <div className="flex flex-wrap gap-2">
          {(["All", "Full-time", "Internship"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn("relative rounded-full px-5 py-2.5 text-sm font-semibold transition", filter === f ? "text-ink-950" : "text-mist hover:text-white")}
            >
              {filter === f && <motion.span layoutId="job-f" className="absolute inset-0 rounded-full bg-cyan-electric" />}
              <span className="relative">
                {f} <span className="opacity-60">({f === "All" ? jobs.length : jobs.filter((j) => j.type === f).length})</span>
              </span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 space-y-3">
          <AnimatePresence mode="popLayout">
            {list.map((j) => {
              const isOpen = open === j.id;
              return (
                <motion.div
                  key={j.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className={cn("glass overflow-hidden rounded-2xl transition-colors", isOpen && "border-cyan-electric/40")}
                >
                  <button onClick={() => setOpen(isOpen ? null : j.id)} className="flex w-full flex-wrap items-center gap-4 p-6 text-left" aria-expanded={isOpen}>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold", j.type === "Internship" ? "bg-amber-300/15 text-amber-200" : "bg-cyan-electric/15 text-cyan-soft")}>
                          {j.type}
                        </span>
                        <span className="text-xs text-mist">{j.department}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold sm:text-xl">{j.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-4 text-xs text-mist">
                        <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {j.type}</span>
                      </div>
                    </div>
                    <ChevronDown className={cn("h-5 w-5 text-cyan-electric transition-transform", isOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="border-t border-white/5 px-6 pt-5 pb-6">
                          <p className="text-mist">{j.summary}</p>
                          <h4 className="mt-4 text-sm font-semibold">Requirements</h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-mist">
                            {j.requirements.map((r) => (
                              <li key={r} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-electric" /> {r}</li>
                            ))}
                          </ul>
                          <button
                            onClick={() => apply(j.title)}
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-electric to-aqua px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:-translate-y-0.5"
                          >
                            <Briefcase className="h-4 w-4" /> Apply for this role
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <div id="apply" className="mt-24 scroll-mt-28">
        <div className="glass-strong mx-auto max-w-3xl rounded-[28px] p-6 sm:p-10">
          <h2 className="font-display text-3xl font-bold">
            Apply <span className="text-gradient">now</span>
          </h2>
          <p className="mt-2 text-mist">Fill in the form and attach your CV. Every application is reviewed by our team.</p>
          <div className="mt-8">
            <ApplicationForm key={formKey} defaultRole={role} />
          </div>
        </div>
      </div>
    </>
  );
}
