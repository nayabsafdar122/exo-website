import Image from "next/image";
import { Check } from "lucide-react";
import { Counter, Reveal, SectionHeading, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { LaptopDashboard } from "./LaptopDashboard";
import { techStack } from "@/lib/data/content";

/* ───────── "What we build" with animated laptop dashboard ───────── */
export function WhatWeBuild() {
  const points = [
    { t: "Access to experienced talent", d: "Engineers, designers, AI specialists and QA under one roof." },
    { t: "Faster time to market", d: "Agile sprints and AI-assisted engineering get you live sooner." },
    { t: "End-to-end digital expertise", d: "Strategy, design, development, cloud and marketing — one partner." },
    { t: "Innovation through emerging tech", d: "AI agents, RAG, automation and data science built in from day one." },
    { t: "Cost efficiency without compromise", d: "Global-standard quality at competitive, transparent pricing." },
  ];
  return (
    <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <SectionHeading align="left" eyebrow="Our products" title="What we" highlight="build" text="Exor-Innovation builds dashboards, portals, AI assistants and automation systems that run real businesses. Our clients rely on us to deliver:" />
        <Stagger className="mt-7 space-y-4">
          {points.map((p) => (
            <StaggerItem key={p.t}>
              <div className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-cyan-electric text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <p className="text-mist">
                  <span className="font-semibold text-white">{p.t}:</span> {p.d}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-9">
          <ButtonLink href="/products">See Our Products</ButtonLink>
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <LaptopDashboard />
      </Reveal>
    </section>
  );
}

/* ───────── Stats + 4 visual panels (Elexoft-style band) ───────── */
const stats = [
  { v: 7, s: "", label: ["Service", "lines"], text: "AI, automation, software, mobile, data, cloud and marketing under one roof" },
  { v: 5, s: "", label: ["Global", "markets"], text: "Pakistan, UAE, USA, UK and Australia with overlapping hours" },
  { v: 24, s: "h", label: ["Response", "target"], text: "Every inquiry answered by a real person within a business day" },
  { v: 100, s: "%", label: ["Responsive", "builds"], text: "Every product designed for mobile, tablet and desktop" },
];

function PanelEngineer() {
  return (
    <div className="group relative h-full overflow-hidden">
      <Image src="/team/member-4.jpg" alt="EXO engineer" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
      <div className="absolute top-[46%] right-3 w-[52%] rounded-xl border border-white/15 bg-black/45 p-3 backdrop-blur-md">
        <p className="text-[10px] text-white/70">System performance</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-full" style={{ background: "conic-gradient(#e5242f 0 99.9%, #ffffff22 0)" }}>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-black/80 text-[10px] font-bold">99.9%</div>
          </div>
          <div className="space-y-1 text-[9px] text-white/70">
            <p><span className="text-[#ff6b74]">●</span> API</p>
            <p><span className="text-[#ffb199]">●</span> Database</p>
            <p><span className="text-white/60">●</span> Frontend</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-4 w-[52%] rounded-xl border border-white/15 bg-black/45 p-3 backdrop-blur-md">
        <p className="text-[10px] text-white/70">Global activity</p>
        <div className="mt-2 flex h-10 items-end gap-1">
          {[35, 55, 40, 70, 50, 85, 65, 95].map((h, k) => (
            <span key={k} className="flex-1 rounded-sm bg-gradient-to-t from-[#b3121d] to-[#ff6b74]" style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className="mt-1 text-[10px] font-semibold text-emerald-400">▲ 28% this month</p>
      </div>
    </div>
  );
}

function PanelBuilding() {
  return (
    <div className="group relative h-full overflow-hidden">
      <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" aria-hidden>
        <defs>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2440" />
            <stop offset="0.45" stopColor="#7b3a4a" />
            <stop offset="0.75" stopColor="#e7925b" />
            <stop offset="1" stopColor="#f6c27a" />
          </linearGradient>
          <linearGradient id="facade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2a2e" />
            <stop offset="1" stopColor="#111113" />
          </linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
          <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffcf7a" />
            <stop offset="1" stopColor="#d9822b" />
          </linearGradient>
        </defs>
        <rect width="400" height="520" fill="url(#dusk)" />
        <g opacity="0.35" filter="url(#soft)">
          <ellipse cx="80" cy="95" rx="70" ry="10" fill="#ffc48f" />
          <ellipse cx="300" cy="70" rx="90" ry="12" fill="#ffb27a" />
          <ellipse cx="200" cy="130" rx="60" ry="8" fill="#ffd9a8" />
        </g>
        {/* pleated folded-plate roof */}
        {Array.from({ length: 16 }).map((_, k) => {
          const x = -20 + k * 28;
          return (
            <g key={k}>
              <polygon points={`${x},250 ${x + 14},175 ${x + 28},250`} fill="#3a3a3f" />
              <polygon points={`${x + 14},175 ${x + 28},250 ${x + 42},175`} fill="#1c1c1f" />
              <line x1={x + 14} y1="175" x2={x + 14} y2="250" stroke="#ffcf7a" strokeOpacity="0.5" strokeWidth="1" />
            </g>
          );
        })}
        <rect x="-10" y="172" width="420" height="4" fill="#ffcf7a" opacity="0.6" />
        <rect x="-10" y="245" width="420" height="290" fill="url(#facade)" />
        {Array.from({ length: 14 }).map((_, k) => (
          <rect key={k} x={10 + k * 28} y="300" width="16" height="220" fill="#f3b25e" opacity={0.25 + (k % 3) * 0.12} />
        ))}
        <rect x="-10" y="245" width="420" height="10" fill="#d9822b" />
        <rect x="150" y="268" width="210" height="56" rx="4" fill="#0b0b0c" stroke="#e5242f" strokeOpacity="0.5" />
        <text x="235" y="306" fill="#ffffff" fontFamily="var(--font-grotesk), sans-serif" fontSize="30" fontWeight="700" letterSpacing="5">EXO</text>
        <path d="M168 282 l22 26 M190 282 l-22 26" stroke="#e5242f" strokeWidth="6" strokeLinecap="round" />
        <rect x="0" y="470" width="400" height="50" fill="#0b0b0c" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <p className="absolute bottom-6 left-6 font-display text-lg font-bold">EXO Headquarters</p>
    </div>
  );
}

function PanelPartners() {
  const tiles = techStack.slice(0, 9);
  const tint = ["#e5242f", "#ff8a65", "#7c6cf0", "#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#14b8a6", "#ff6b74"];
  return (
    <div className="relative h-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#5a2a10_0%,#1a1110_45%,#0b0b0c_75%)]">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(90deg,transparent_0_12%,rgba(255,190,120,0.08)_12%_13%,transparent_13%_37%,rgba(255,190,120,0.08)_37%_38%,transparent_38%_62%,rgba(255,190,120,0.08)_62%_63%,transparent_63%)]" />
      <div className="absolute inset-x-4 top-[24%] grid grid-cols-3 gap-2">
        {tiles.map((t, k) => (
          <div key={t} className="flex h-14 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-2 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.8)] backdrop-blur">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded text-[8px] font-bold text-white" style={{ background: tint[k] }}>
              {t.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
            </span>
            <span className="truncate text-[11px] font-semibold text-white/90">{t}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[-10%] bottom-[12%] h-16 rounded-[50%] bg-gradient-to-b from-[#2a2120] to-[#0b0b0c] shadow-[0_-6px_30px_rgba(255,170,90,0.45)]" />
      <div className="absolute inset-x-[5%] bottom-[19%] h-px bg-gradient-to-r from-transparent via-[#ffb36b] to-transparent" />
      <p className="absolute bottom-6 left-6 font-display text-lg font-bold">Technology partners</p>
    </div>
  );
}

function PanelGlobe() {
  const markets = [
    { n: "USA", x: 22.8, y: 29.3 },
    { n: "UK", x: 49.7, y: 20 },
    { n: "UAE", x: 65, y: 40 },
    { n: "Pakistan", x: 69.4, y: 35.7 },
    { n: "Australia", x: 87.2, y: 75 },
  ];
  const hub = markets[3];
  return (
    <div className="relative h-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#3b1a12_0%,#120c0b_55%,#0b0b0c_80%)]">
      <div className="absolute inset-x-0 top-[14%] aspect-[2/1] w-full">
        <Image src="/world-dots.svg" alt="" fill className="object-contain opacity-80" />
        <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full" aria-hidden>
          {markets.filter((m) => m !== hub).map((m) => (
            <path
              key={m.n}
              d={`M${hub.x} ${hub.y / 2} Q ${(hub.x + m.x) / 2} ${Math.min(hub.y, m.y) / 2 - 10} ${m.x} ${m.y / 2}`}
              fill="none"
              stroke="#ffb36b"
              strokeWidth="0.35"
              strokeDasharray="1 1"
              className="animate-dash"
            />
          ))}
          {markets.map((m) => (
            <g key={m.n}>
              <circle cx={m.x} cy={m.y / 2} r="1.6" fill="#e5242f" opacity="0.35" />
              <circle cx={m.x} cy={m.y / 2} r="0.8" fill="#ffd2a8" />
            </g>
          ))}
        </svg>
      </div>
      <div className="absolute inset-x-3 bottom-[16%] flex justify-center gap-2">
        {markets.map((m) => (
          <div
            key={m.n}
            className="grid h-[58px] w-[52px] place-items-center bg-gradient-to-b from-white/20 to-white/5 text-center text-[9px] leading-tight font-semibold text-white backdrop-blur"
            style={{ clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}
          >
            {m.n}
          </div>
        ))}
      </div>
      <p className="absolute bottom-6 left-6 font-display text-lg font-bold">Serving 5 markets</p>
    </div>
  );
}

export function StatsPanels() {
  return (
    <section className="bg-black">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((r, k) => (
          <Reveal key={r.label.join(" ")}>
            <div className="flex items-start gap-3">
              <Counter to={r.v} suffix={r.s} className="font-display text-6xl leading-none font-bold text-white lg:text-7xl" />
              <span className="mt-1 font-display text-sm leading-tight font-bold tracking-wide uppercase" style={{ color: ["#ff6b74", "#ffb347", "#a78bfa", "#22d3ee"][k] }}>
                {r.label[0]}
                <br />
                {r.label[1]}
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-white/75">{r.text}</p>
          </Reveal>
        ))}
      </div>
      <div className="grid h-auto grid-cols-2 lg:h-[470px] lg:grid-cols-4">
        {[PanelEngineer, PanelBuilding, PanelPartners, PanelGlobe].map((P, k) => (
          <Reveal key={k} y={40} delay={k * 0.08} className="relative h-[340px] border-white/5 lg:h-full lg:border-l">
            <P />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
