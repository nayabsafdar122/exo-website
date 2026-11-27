"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";
import { industries } from "@/lib/data/content";
import { Icon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function IndustryTabs() {
  const [active, setActive] = useState(industries[0].key);
  const it = industries.find((x) => x.key === active)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist">
        {industries.map((x) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={active === x.key}
            onClick={() => setActive(x.key)}
            className={cn(
              "relative flex shrink-0 items-center gap-3 rounded-2xl px-5 py-4 text-left font-semibold transition",
              active === x.key ? "text-white" : "text-mist hover:text-white",
            )}
          >
            {active === x.key && (
              <motion.span
                layoutId="ind-active"
                className="absolute inset-0 rounded-2xl border border-cyan-electric/40 bg-gradient-to-r from-cyan-electric/20 to-transparent"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon name={x.icon} className={cn("relative h-5 w-5", active === x.key && "text-cyan-electric")} />
            <span className="relative">{x.name}</span>
          </button>
        ))}
      </div>

      <div className="glass relative min-h-[340px] overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={it.key}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="grid h-full gap-0 md:grid-cols-2"
          >
            <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-electric/15 via-ink-800 to-ink-900">
              <div className="grid-bg absolute inset-0 opacity-50" />
              {[1, 2, 3].map((r) => (
                <motion.div
                  key={r}
                  className="absolute rounded-full border border-cyan-electric/25"
                  style={{ width: r * 110, height: r * 110 }}
                  animate={{ rotate: r % 2 ? 360 : -360 }}
                  transition={{ duration: 20 + r * 6, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-electric shadow-[0_0_12px_#22e1ff]" />
                </motion.div>
              ))}
              <motion.div
                initial={{ scale: 0.5, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="relative grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-cyan-electric to-aqua text-ink-950 shadow-[0_0_60px_rgba(34,225,255,0.5)]"
              >
                <Icon name={it.icon} className="h-11 w-11" />
              </motion.div>
            </div>
            <div className="flex flex-col justify-center p-8">
              <h3 className="font-display text-3xl font-bold">{it.name}</h3>
              <p className="mt-3 leading-relaxed text-mist">{it.text}</p>
              <ul className="mt-5 space-y-2.5">
                {it.points.map((pt, k) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + k * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-cyan-electric/20 text-cyan-electric">
                      <Check className="h-3 w-3" />
                    </span>
                    {pt}
                  </motion.li>
                ))}
              </ul>
              <ButtonLink href="/quote" variant="outline" className="mt-7 self-start">
                Discuss your {it.name} project
              </ButtonLink>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
