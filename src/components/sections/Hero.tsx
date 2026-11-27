"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Bot, CalendarDays, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ParticleField } from "@/components/effects/ParticleField";
import { ButtonLink } from "@/components/ui/Button";
import { HeroLeadForm } from "@/components/forms/Forms";
import { site } from "@/lib/site";

const rotating = ["AI Solutions", "Web Platforms", "Mobile Apps", "Smart Automation", "FinTech Systems"];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2600);
    return () => clearInterval(t);
  }, []);

  // mouse parallax for glow orbs
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const ox = useTransform(sx, (v) => v * 40);
  const oy = useTransform(sy, (v) => v * 40);
  const ox2 = useTransform(sx, (v) => v * -60);
  const oy2 = useTransform(sy, (v) => v * -60);

  return (
    <section
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative -mt-[72px] overflow-hidden pt-[72px]"
    >
      {/* ── layered animated background ── */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(13,58,76,0.9),transparent_70%)]" />
        <motion.div style={{ x: ox, y: oy }} className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-cyan-electric/20 blur-[120px]" />
        <motion.div style={{ x: ox2, y: oy2 }} className="absolute top-40 -right-40 h-[600px] w-[600px] rounded-full bg-aqua/20 blur-[140px]" />
        {/* concentric signal arcs (inspired by the reference design) */}
        <div className="absolute top-1/2 left-[8%] -translate-y-1/2 opacity-40 max-lg:hidden">
          {[1, 2, 3, 4, 5].map((r) => (
            <motion.div
              key={r}
              className="absolute top-1/2 left-1/2 rounded-full border border-cyan-electric/30"
              style={{ width: r * 150, height: r * 150, x: "-50%", y: "-50%" }}
              animate={{ opacity: [0.15, 0.6, 0.15] }}
              transition={{ duration: 4, repeat: Infinity, delay: r * 0.4 }}
            />
          ))}
        </div>
        <ParticleField />
        {/* perspective grid floor */}
        <div className="absolute inset-x-0 bottom-0 h-[45%] [perspective:600px]">
          <div className="grid-bg absolute inset-0 origin-bottom [transform:rotateX(62deg)] opacity-70 [mask-image:linear-gradient(to_top,#000_10%,transparent)]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-900 to-transparent" />
      </div>

      <div className="container-x relative grid min-h-[calc(100svh-40px)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow"
          >
            <Sparkles className="h-3.5 w-3.5" /> AI-Driven Technology & Innovation
          </motion.span>

          <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
            {"Building Tomorrow.".split(" ").map((w, k) => (
              <motion.span
                key={k}
                className="mr-[0.25em] inline-block"
                initial={{ opacity: 0, y: 50, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + k * 0.12, ease }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="text-gradient inline-block"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.45, ease }}
            >
              Today.
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 flex h-9 items-center gap-2 font-display text-lg text-white/90 sm:gap-3 sm:text-2xl"
          >
            <span className="text-mist">We engineer</span>
            <span className="relative inline-flex h-full min-w-[180px] sm:min-w-[240px] items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotating[i]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="absolute font-semibold whitespace-nowrap text-cyan-electric"
                >
                  {rotating[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-mist"
          >
            {site.description} Serving ambitious businesses across Pakistan, the UAE, USA, UK and Australia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <ButtonLink href="/quote" className="px-7 py-3.5 text-base">
              Build With AI
            </ButtonLink>
            <ButtonLink href="/book-meeting" variant="outline" arrow={false} className="px-7 py-3.5 text-base">
              <CalendarDays className="mr-1 inline h-4 w-4" /> Book a Meeting
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-mist"
          >
            <button
              onClick={() => window.dispatchEvent(new Event("exo:open-chat"))}
              className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pr-4 pl-1.5 transition hover:border-cyan-electric/50"
            >
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-cyan-electric/15 text-cyan-electric">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-electric/30" />
                <Bot className="relative h-4 w-4" />
              </span>
              <span>
                Talk to our <span className="font-semibold text-white group-hover:text-cyan-electric">AI assistant</span>
              </span>
            </button>
            <div className="flex flex-wrap gap-2">
              {site.markets.map((m) => (
                <span key={m} className="rounded-full border border-white/10 px-2.5 py-1 text-xs">
                  {m}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* glass inquiry card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease }}
          className="relative"
        >
          <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-cyan-electric/60 via-transparent to-aqua/50 opacity-70 blur-[2px]" />
          <div className="glass-strong relative rounded-[28px] p-6 shadow-[0_40px_100px_-30px_rgba(34,225,255,0.45)] sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold">Start your project</h2>
                <p className="mt-1 text-sm text-mist">Tell us what you need — we reply within 24 hours.</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Online
              </span>
            </div>
            <HeroLeadForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
