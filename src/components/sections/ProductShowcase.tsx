"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Briefcase, Building2, Users, UserRound } from "lucide-react";
import { useState } from "react";
import { products } from "@/lib/data/content";
import { SampleTag } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

const audienceIcons = [Building2, Users, Briefcase, UserRound];

/** Abstract city skyline silhouette for the background (pure CSS/SVG). */
function Skyline() {
  const bars = [38, 62, 45, 80, 55, 92, 48, 70, 40, 85, 58, 66, 44, 76, 52, 88, 46, 60];
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-[70%] items-end gap-2 px-4 opacity-[0.18] blur-[3px]">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-cyan-soft/10 via-cyan-soft/40 to-cyan-soft/70"
          style={{ height: `${h}%` }}
        >
          <div className="grid-bg h-full w-full opacity-50 [background-size:10px_14px]" />
        </div>
      ))}
    </div>
  );
}

export function ProductShowcase() {
  const [idx, setIdx] = useState(0);
  const p = products[idx];
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-cyan-electric/10 bg-gradient-to-br from-ink-700/80 via-ink-800/80 to-ink-900/90">
      <Skyline />
      <div aria-hidden className="absolute top-1/2 left-[20%] -translate-y-1/2">
        {[1, 2, 3, 4].map((r) => (
          <div
            key={r}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-electric/15"
            style={{ width: r * 170, height: r * 170 }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(229,36,47,0.15),transparent_60%)]" />

      <div className="relative px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-wrap justify-center gap-2">
          {products.map((x, i) => (
            <button
              key={x.slug}
              onClick={() => setIdx(i)}
              className={cn(
                "relative rounded-full px-5 py-2.5 text-sm font-semibold transition",
                i === idx ? "text-white" : "text-mist hover:text-white",
              )}
            >
              {i === idx && (
                <motion.span layoutId="prod-tab" className="absolute inset-0 rounded-full bg-cyan-electric" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div className="relative [perspective:1400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, rotateY: -25, y: 30 }}
                animate={{ opacity: 1, rotateY: -8, y: 0 }}
                exit={{ opacity: 0, rotateY: 10, y: -20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_100px_-30px_rgba(229,36,47,0.55)]"
              >
                <Image src={p.image} alt={`${p.name} — ${p.tagline}`} width={1200} height={750} sizes="(min-width: 1024px) 45vw, 90vw" className="h-auto w-full" />
              </motion.div>
            </AnimatePresence>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -right-4 -bottom-6 rounded-xl border border-white/10 bg-ink-800/90 px-4 py-3 backdrop-blur">
              <p className="text-xs text-mist">Status</p>
              <p className="font-display font-bold text-cyan-soft">{p.status}</p>
            </motion.div>
          </div>
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-3 py-1 text-xs font-semibold text-cyan-soft">{p.status}</span>
                  {p.sample && <SampleTag />}
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold">
                  {p.name} <span className="text-gradient">· {p.tagline}</span>
                </h3>
                <p className="mt-3 text-mist">{p.description}</p>
                <div className="mt-7 space-y-3">
                  {p.audience.map((a, i) => {
                    const I = audienceIcons[i % audienceIcons.length];
                    return (
                      <motion.div
                        key={a.title}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                        className="group flex gap-4 rounded-xl border border-cyan-electric/10 bg-teal-glass/60 p-4 backdrop-blur-md transition hover:border-cyan-electric/40 hover:bg-teal-glass"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cyan-electric/10 text-cyan-electric transition group-hover:scale-110">
                          <I className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-semibold text-cyan-electric">{a.title}</span>
                          <span className="text-sm text-white/85">{a.text}</span>
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
