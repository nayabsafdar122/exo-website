"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "@/lib/data/content";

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

const deckBg = ["#c9f4fb", "#bfeee8", "#d6ecff", "#d3f5e6"];

/** Phone mockup with an abstract app screen tinted by the project accent. */
function Phone({ p, tilt, variant }: { p: Project; tilt: number; variant: number }) {
  return (
    <div
      className="relative w-[150px] shrink-0 rounded-[30px] border-[5px] border-ink-950 bg-ink-950 p-1 shadow-[0_30px_60px_-20px_rgba(2,11,20,0.6)] sm:w-[180px]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="absolute top-2 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-ink-950" />
      <div className="h-[300px] overflow-hidden rounded-[24px] bg-white sm:h-[360px]">
        <div className="px-3 pt-7 pb-3" style={{ background: p.accent }}>
          <p className="text-[9px] font-semibold text-ink-950/70">{p.industry}</p>
          <p className="font-display text-sm leading-tight font-bold text-ink-950">{p.title.split(" ").slice(0, 2).join(" ")}</p>
        </div>
        <div className="space-y-2 p-3">
          {variant % 2 === 0 ? (
            <>
              <div className="rounded-xl bg-ink-900 p-3 text-white">
                <p className="text-[8px] opacity-70">{p.results[0].label}</p>
                <p className="font-display text-xl font-bold" style={{ color: p.accent }}>{p.results[0].value}</p>
                <div className="mt-2 flex h-8 items-end gap-0.5">
                  {[30, 55, 40, 70, 50, 85, 60].map((h, k) => (
                    <div key={k} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: p.accent }} />
                  ))}
                </div>
              </div>
              {p.results.slice(1).map((r) => (
                <div key={r.label} className="flex items-center justify-between rounded-lg bg-slate-100 px-2.5 py-2">
                  <span className="text-[8px] text-slate-500">{r.label}</span>
                  <span className="text-[10px] font-bold text-ink-900">{r.value}</span>
                </div>
              ))}
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: 6 }).map((_, k) => (
                <div key={k} className="rounded-lg bg-slate-100 p-1.5">
                  <div className="h-10 rounded-md" style={{ background: k % 2 ? `${p.accent}99` : "#0b3a55" }} />
                  <div className="mt-1 h-1.5 w-3/4 rounded bg-slate-300" />
                  <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          )}
          <div className="h-7 rounded-lg" style={{ background: p.accent }} />
        </div>
      </div>
    </div>
  );
}

function DeckCard({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const target = 1 - (total - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  return (
    <div className="sticky top-24 flex h-[72vh] items-center justify-center md:h-[76vh]">
      <motion.div
        style={{ scale, top: `${i * 24}px`, background: deckBg[i % deckBg.length] }}
        className="relative w-full origin-top overflow-hidden rounded-[32px] p-6 text-ink-950 shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] sm:p-12"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-ink-950 px-3 py-1 text-xs font-semibold text-white">{p.category}</span>
              <span className="rounded-full border border-ink-950/20 px-3 py-1 text-xs">{p.industry}</span>
              {p.sample && <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">Sample</span>}
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight font-bold sm:text-4xl">{p.title}</h3>
            <p className="mt-4 text-ink-800/80">{p.summary}</p>
            <h4 className="mt-6 font-bold">Features</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-ink-800/80">
              {p.results.map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink-950" /> {r.value} · {r.label}
                </li>
              ))}
            </ul>
            <h4 className="mt-6 font-bold">Technologies used</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-md bg-white/70 px-2.5 py-1 text-xs font-semibold">{s}</span>
              ))}
            </div>
            <Link href={`/portfolio/${p.slug}`} className="group mt-7 inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white">
              View case study <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
          <div className="hidden items-center justify-center gap-4 sm:flex">
            <Phone p={p} tilt={-4} variant={i} />
            <div className="translate-y-8">
              <Phone p={p} tilt={4} variant={i + 1} />
            </div>
          </div>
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
