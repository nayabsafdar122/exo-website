"use client";

import { AnimatePresence, motion } from "motion/react";
import { Activity, Bell, Briefcase, Building2, CheckCircle2, Users, UserRound } from "lucide-react";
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

function PhoneMock({ p }: { p: (typeof products)[number] }) {
  return (
    <div className="relative mx-auto w-[250px] [perspective:1200px] sm:w-[270px]">
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative [transform:rotateY(-18deg)_rotateX(8deg)_rotateZ(4deg)] [transform-style:preserve-3d]"
      >
        {/* back "card" screens */}
        <div className="absolute inset-0 translate-x-10 -translate-y-6 rotate-[-10deg] rounded-[38px] border border-cyan-electric/20 bg-gradient-to-br from-ink-700 to-ink-900 opacity-60" />
        <div className="relative rounded-[40px] border-[6px] border-[#1a2633] bg-[#0b1520] p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9),0_0_80px_-20px_rgba(34,225,255,0.5)]">
          <div className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="relative h-[500px] overflow-hidden rounded-[32px] bg-gradient-to-b from-ink-800 to-ink-950">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="px-4 pt-10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-mist">Welcome back</p>
                    <p className="font-display text-lg font-bold" style={{ color: p.accent }}>{p.name}</p>
                  </div>
                  <Bell className="h-4 w-4 text-mist" />
                </div>
                <div className="mt-4 rounded-2xl p-4 text-ink-950" style={{ background: `linear-gradient(135deg, ${p.accent}, #14b8c4)` }}>
                  <p className="text-[10px] font-semibold opacity-70">Today&apos;s activity</p>
                  <p className="mt-1 font-display text-2xl font-bold">1,284</p>
                  <div className="mt-3 flex h-10 items-end gap-1">
                    {[40, 65, 45, 80, 55, 95, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
                        className="flex-1 rounded-sm bg-ink-950/30"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-[11px] font-semibold text-mist">Features</p>
                <div className="mt-2 space-y-2">
                  {p.features.map((f, i) => (
                    <motion.div
                      key={f}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                      className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 text-[11px]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" style={{ color: p.accent }} /> {f}
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-[11px] text-mist">
                  <Activity className="h-3.5 w-3.5 text-emerald-400" /> All systems operational
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(34,225,255,0.15),transparent_60%)]" />

      <div className="relative px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-wrap justify-center gap-2">
          {products.map((x, i) => (
            <button
              key={x.slug}
              onClick={() => setIdx(i)}
              className={cn(
                "relative rounded-full px-5 py-2.5 text-sm font-semibold transition",
                i === idx ? "text-ink-950" : "text-mist hover:text-white",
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
          <PhoneMock p={p} />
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
