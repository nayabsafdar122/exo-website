"use client";

import { AnimatePresence, motion } from "motion/react";
import { Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { BgVideo } from "@/components/effects/BgVideo";
import { cn } from "@/lib/utils";

type Market = { id: string; label: string; x: number; y: number; color: string; zone: string; info: string; points: string[] };

const markets: Market[] = [
  { id: "pk", label: "Pakistan", x: 69.4, y: 39.1, color: "#ff3b5c", zone: "UTC+5 · Headquarters", info: "Our engineering home base — design, development, AI research and our internship programme.", points: ["Engineering & AI lab", "Internship programme", "Same-day support"] },
  { id: "ae", label: "UAE", x: 65, y: 42.8, color: "#ffaa3c", zone: "UTC+4 · Gulf region", info: "Digital transformation, automation and enterprise solutions for fast-growing Gulf businesses.", points: ["Enterprise portals", "WhatsApp automation", "Arabic-ready apps"] },
  { id: "uk", label: "United Kingdom", x: 49.7, y: 25.6, color: "#b478ff", zone: "UTC+0 · Europe", info: "Web platforms, automation and AI assistants for UK startups and SMEs.", points: ["SaaS & web apps", "AI assistants", "GDPR-aware builds"] },
  { id: "us", label: "United States", x: 22.8, y: 33.5, color: "#50c8ff", zone: "UTC−5 to −8 · Americas", info: "Product engineering and AI integrations with overlapping hours for US teams.", points: ["MVPs for startups", "AI integrations", "Overlapping hours"] },
  { id: "au", label: "Australia", x: 87.2, y: 72.9, color: "#3ce6aa", zone: "UTC+10 · Asia-Pacific", info: "Mobile apps, web solutions and data dashboards for Australian businesses.", points: ["Mobile apps", "Power BI dashboards", "Cloud hosting"] },
];

export function Constellation() {
  const [active, setActive] = useState("pk");
  const m = markets.find((x) => x.id === active)!;

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1.5fr_1fr]">
      {/* animated colourful world network video */}
      <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_120px_-40px_rgba(124,108,240,0.6)]">
        <BgVideo src="/videos/global.mp4" poster="/videos/global.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {markets.map((x) => (
          <button
            key={x.id}
            onMouseEnter={() => setActive(x.id)}
            onFocus={() => setActive(x.id)}
            onClick={() => setActive(x.id)}
            className="absolute -translate-x-1/2 translate-y-3 focus:outline-none"
            style={{ left: `${x.x}%`, top: `${x.y}%` }}
            aria-label={x.label}
          >
            <span
              className={cn(
                "block rounded-full px-2.5 py-1 text-[10px] font-bold whitespace-nowrap shadow-lg transition-all duration-300 sm:text-xs",
                active === x.id ? "scale-110 text-white" : "bg-black/60 text-white/85 backdrop-blur hover:bg-black/80",
              )}
              style={active === x.id ? { background: x.color, boxShadow: `0 0 24px ${x.color}` } : { border: `1px solid ${x.color}88` }}
            >
              {x.label}
            </span>
          </button>
        ))}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-xs text-white/85 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Live global delivery network
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex flex-wrap gap-2">
          {markets.map((x) => (
            <button
              key={x.id}
              onClick={() => setActive(x.id)}
              className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition-all", active === x.id ? "text-white" : "border-white/10 text-mist hover:text-white")}
              style={active === x.id ? { background: `${x.color}26`, borderColor: x.color, boxShadow: `0 0 24px -6px ${x.color}` } : undefined}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: x.color }} />
              {x.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="relative mt-6 flex-1 overflow-hidden rounded-3xl p-[1.5px]"
            style={{ background: `linear-gradient(135deg, ${m.color}, transparent 60%)` }}
          >
            <div className="h-full rounded-[calc(1.5rem-1.5px)] bg-ink-800 p-7">
              <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl" style={{ background: `${m.color}55` }} />
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase" style={{ color: m.color }}>
                <Clock className="h-3.5 w-3.5" /> {m.zone}
              </p>
              <h3 className="mt-3 flex items-center gap-2 font-display text-3xl font-bold">
                <MapPin className="h-6 w-6" style={{ color: m.color }} /> {m.label}
              </h3>
              <p className="mt-3 leading-relaxed text-mist">{m.info}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {m.points.map((p) => (
                  <span key={p} className="rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ background: `${m.color}22`, color: m.color }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
