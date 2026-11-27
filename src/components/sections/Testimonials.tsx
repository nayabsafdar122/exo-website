"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/data/content";
import { SampleTag } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, n]);
  const t = testimonials[i];

  return (
    <div className="mx-auto max-w-4xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="glass-strong relative overflow-hidden rounded-[32px] p-8 sm:p-12">
        <Quote className="absolute top-8 right-8 h-24 w-24 text-cyan-electric/10" />
        <div className="flex gap-1 text-cyan-electric">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
          >
            <blockquote className="mt-6 font-display text-xl leading-relaxed font-medium text-white sm:text-2xl">“{t.quote}”</blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-cyan-electric to-aqua font-display font-bold text-ink-950">
                {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  {t.name} {t.sample && <SampleTag />}
                </p>
                <p className="text-sm text-mist">
                  {t.role} · {t.location}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-10 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((_, k) => (
              <button
                key={k}
                aria-label={`Testimonial ${k + 1}`}
                onClick={() => setI(k)}
                className={cn("h-1.5 rounded-full transition-all duration-500", k === i ? "w-10 bg-cyan-electric" : "w-4 bg-white/20")}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 transition hover:border-cyan-electric hover:text-cyan-electric">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 transition hover:border-cyan-electric hover:text-cyan-electric">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
