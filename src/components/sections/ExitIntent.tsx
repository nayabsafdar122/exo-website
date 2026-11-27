"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeroLeadForm } from "@/components/forms/Forms";
import { Marquee } from "@/components/effects/Marquee";
import { techStack } from "@/lib/data/content";

const KEY = "exo-exit-shown";

/** "Leaving already?" lead popup — shows once per session when the cursor heads for the browser bar (desktop only). */
export function ExitIntent() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let armed = false;
    const arm = setTimeout(() => (armed = true), 12000);
    const onLeave = (e: MouseEvent) => {
      if (!armed || e.clientY > 8 || e.relatedTarget) return;
      try {
        if (sessionStorage.getItem(KEY)) return;
        sessionStorage.setItem(KEY, "1");
      } catch {}
      setOpen(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      clearTimeout(arm);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Before you go"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-cyan-electric/20 bg-ink-900 shadow-2xl md:grid-cols-[1.1fr_1fr]"
          >
            <button onClick={() => setOpen(false)} aria-label="Close" className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-mist hover:text-white">
              <X className="h-4 w-4" />
            </button>
            <div className="relative overflow-hidden bg-gradient-to-br from-teal-glass via-ink-800 to-ink-950 p-8">
              <div className="grid-bg absolute inset-0 opacity-40" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold">Leaving already?</h2>
                <p className="mt-3 text-mist">Before you go, tell us what you&apos;re building. Our team will get back to you shortly with ideas and a free estimate.</p>
                <ul className="mt-7 space-y-3">
                  {["Free consultation & project plan", "Reply within 24 hours", "NDA available on request", "AI-first, global-standard delivery"].map((t) => (
                    <li key={t} className="flex items-center gap-3 text-sm">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-electric text-ink-950">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-10 text-center text-xs font-semibold tracking-[0.2em] text-mist uppercase">Technologies we use</p>
                <Marquee duration={30} className="mt-3">
                  {techStack.slice(0, 10).map((t) => (
                    <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs whitespace-nowrap">{t}</span>
                  ))}
                </Marquee>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <HeroLeadForm />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
