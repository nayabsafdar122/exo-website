"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Node = { id: string; label: string; x: number; y: number; r: number; info: string; zone: string };

const hub = { x: 50, y: 50 };
const nodes: Node[] = [
  { id: "pk", label: "Pakistan", x: 64, y: 44, r: 3.2, zone: "UTC+5 · Headquarters", info: "Our engineering home base — design, development, AI research and our internship programme." },
  { id: "ae", label: "UAE", x: 57, y: 27, r: 2.8, zone: "UTC+4 · Gulf region", info: "Digital transformation, fintech and enterprise solutions for fast-growing Gulf businesses." },
  { id: "uk", label: "United Kingdom", x: 30, y: 22, r: 2.8, zone: "UTC+0 · Europe", info: "Web platforms, automation and AI assistants for UK startups and SMEs." },
  { id: "us", label: "United States", x: 16, y: 46, r: 3, zone: "UTC−5 to −8 · Americas", info: "Product engineering and AI integrations with overlapping hours for US teams." },
  { id: "au", label: "Australia", x: 82, y: 74, r: 2.8, zone: "UTC+10 · Asia-Pacific", info: "Mobile apps, web solutions and automation for Australian businesses." },
];
// decorative satellite stars
const stars = Array.from({ length: 38 }, (_, i) => ({
  x: (i * 37.3) % 100,
  y: (i * 61.7 + 11) % 100,
  r: ((i * 13) % 10) / 12 + 0.3,
}));
const extraLinks: [string, string][] = [["uk", "ae"], ["ae", "pk"], ["pk", "au"], ["us", "uk"]];

export function Constellation() {
  const [active, setActive] = useState<string>("pk");
  const current = nodes.find((n) => n.id === active)!;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="glass relative aspect-[16/11] overflow-hidden rounded-3xl">
        <div className="grid-bg mask-radial absolute inset-0 opacity-60" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="hubglow">
              <stop offset="0" stopColor="#22e1ff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#22e1ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.35} fill="#7eeaff" opacity={0.35} />
          ))}
          {extraLinks.map(([a, b]) => {
            const A = nodes.find((n) => n.id === a)!;
            const B = nodes.find((n) => n.id === b)!;
            const on = active === a || active === b;
            return (
              <line
                key={a + b}
                x1={A.x} y1={A.y} x2={B.x} y2={B.y}
                stroke={on ? "#7eeaff" : "#7eeaff"}
                strokeOpacity={on ? 0.55 : 0.15}
                strokeWidth={0.25}
                strokeDasharray="0.8 1.2"
                vectorEffect="non-scaling-stroke"
                style={{ transition: "stroke-opacity .4s" }}
              />
            );
          })}
          {nodes.map((n) => {
            const on = active === n.id;
            return (
              <motion.line
                key={n.id}
                x1={hub.x} y1={hub.y} x2={n.x} y2={n.y}
                stroke="#22e1ff"
                strokeWidth={on ? 2 : 1}
                strokeOpacity={on ? 0.95 : 0.35}
                vectorEffect="non-scaling-stroke"
                strokeDasharray="4 6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="animate-dash"
              />
            );
          })}
          <circle cx={hub.x} cy={hub.y} r={14} fill="url(#hubglow)" />
        </svg>

        {/* hub */}
        <div className="absolute" style={{ left: `${hub.x}%`, top: `${hub.y}%`, transform: "translate(-50%,-50%)" }}>
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-cyan-electric/60" />
          <div className="relative grid h-16 w-16 place-items-center rounded-full border border-cyan-electric/60 bg-ink-900/80 font-display text-sm font-bold tracking-widest text-cyan-electric shadow-[0_0_40px_rgba(34,225,255,0.5)] sm:h-20 sm:w-20">
            EXO
          </div>
        </div>

        {nodes.map((n) => {
          const on = active === n.id;
          return (
            <button
              key={n.id}
              onMouseEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              onClick={() => setActive(n.id)}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              aria-label={n.label}
            >
              {on && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-electric/40" />}
              <span
                className={cn(
                  "relative block rounded-full border-2 transition-all duration-300",
                  on
                    ? "h-5 w-5 border-white bg-cyan-electric shadow-[0_0_24px_#22e1ff]"
                    : "h-3.5 w-3.5 border-cyan-electric/70 bg-ink-900 group-hover:bg-cyan-electric",
                )}
              />
              <span
                className={cn(
                  "absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-md px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors sm:text-xs",
                  on ? "bg-cyan-electric text-ink-950" : "bg-ink-950/70 text-mist",
                )}
              >
                {n.label}
              </span>
            </button>
          );
        })}
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {nodes.map((n) => (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-all",
                active === n.id
                  ? "border-cyan-electric bg-cyan-electric/15 text-white shadow-[0_0_20px_-4px_rgba(34,225,255,0.6)]"
                  : "border-white/10 text-mist hover:border-cyan-electric/40 hover:text-white",
              )}
            >
              {n.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="glass mt-6 rounded-2xl p-6"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-soft uppercase">{current.zone}</p>
            <h3 className="mt-2 font-display text-2xl font-bold">{current.label}</h3>
            <p className="mt-3 leading-relaxed text-mist">{current.info}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
