"use client";

import Image from "next/image";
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

/** Per-project colour + app screens (rendered mockups in /public/portfolio). */
const look: Record<string, { bg: string; screens: [string, string] }> = {
  "smart-property-suite": { bg: "#ffd3c2", screens: ["/portfolio/p1a.jpg", "/portfolio/p1b.jpg"] },
  "ai-support-assistant": { bg: "#b9b4ee", screens: ["/portfolio/p2a.jpg", "/portfolio/p2b.jpg"] },
  "fintech-wallet": { bg: "#bfeedd", screens: ["/portfolio/p3a.jpg", "/portfolio/p3b.jpg"] },
  "operations-automation": { bg: "#cddfff", screens: ["/portfolio/p4a.jpg", "/portfolio/p4b.jpg"] },
};

function Phone({ src, alt, tilt }: { src: string; alt: string; tilt: number }) {
  return (
    <div
      className="relative w-[160px] shrink-0 rounded-[34px] border-[6px] border-[#111] bg-[#111] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] sm:w-[200px]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#111]" />
      <div className="overflow-hidden rounded-[28px]">
        <Image src={src} alt={alt} width={600} height={1240} sizes="200px" className="h-auto w-full" />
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
        style={{ scale, top: `${i * 24}px`, background: (look[p.slug] ?? look["smart-property-suite"]).bg }}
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
            <Phone src={(look[p.slug] ?? look["smart-property-suite"]).screens[0]} alt={`${p.title} app screen`} tilt={-5} />
            <div className="translate-y-8">
              <Phone src={(look[p.slug] ?? look["smart-property-suite"]).screens[1]} alt={`${p.title} detail screen`} tilt={5} />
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
