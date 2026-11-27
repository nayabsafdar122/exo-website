"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "@/lib/data/content";
import { SampleTag } from "@/components/effects/Reveal";

/** Abstract product mockup — a browser window with an animated dashboard. */
export function ProjectVisual({ p, variant = 0 }: { p: Project; variant?: number }) {
  return (
    <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-ink-950/70">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white/5" />
      </div>
      <div className="grid grid-cols-[70px_1fr] gap-3 p-4">
        <div className="space-y-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 rounded-md" style={{ background: i === variant % 5 ? p.accent : "rgba(255,255,255,0.05)", opacity: i === variant % 5 ? 0.85 : 1 }} />
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {p.results.map((r) => (
              <div key={r.label} className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                <p className="font-display text-base font-bold" style={{ color: p.accent }}>{r.value}</p>
                <p className="truncate text-[9px] text-mist">{r.label}</p>
              </div>
            ))}
          </div>
          <div className="flex h-28 items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] p-3">
            {Array.from({ length: 14 }).map((_, i) => {
              const h = 25 + ((i * 37 + variant * 23) % 70);
              return (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.6 }}
                  className="flex-1 rounded-t"
                  style={{ background: `linear-gradient(to top, ${p.accent}22, ${p.accent})` }}
                />
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 rounded-lg bg-white/[0.04]" />
            <div className="h-10 rounded-lg" style={{ background: `${p.accent}25` }} />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full blur-3xl" style={{ background: `${p.accent}30` }} />
    </div>
  );
}

function DeckCard({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const target = 1 - (total - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  return (
    <div className="sticky top-24 flex h-[72vh] items-center justify-center md:h-[76vh]">
      <motion.div
        style={{ scale, top: `${i * 24}px` }}
        className="glass-strong relative w-full origin-top overflow-hidden rounded-[28px] p-6 shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] sm:p-10"
      >
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }} />
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full px-3 py-1 text-xs font-semibold text-ink-950" style={{ background: p.accent }}>
                {p.category}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist">{p.industry}</span>
              {p.sample && <SampleTag />}
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">{p.title}</h3>
            <p className="mt-3 text-mist">{p.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white/80">{s}</span>
              ))}
            </div>
            <Link href={`/portfolio/${p.slug}`} className="group mt-7 inline-flex items-center gap-2 font-semibold text-cyan-electric">
              View case study <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
          <ProjectVisual p={p} variant={i} />
        </div>
      </motion.div>
    </div>
  );
}

export function PortfolioDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <DeckCard key={p.slug} p={p} i={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
