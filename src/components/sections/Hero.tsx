"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ParticleField } from "@/components/effects/ParticleField";
import { Counter } from "@/components/effects/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site, stats } from "@/lib/site";

const rotating = ["AI Solutions", "Web Platforms", "Mobile Apps", "Smart Automation", "FinTech Systems"];
const ease = [0.22, 1, 0.36, 1] as const;

/** Abstract night-city skyline drawn with CSS — gives the hero "photo" depth without stock images. */
function Skyline() {
  const towers = [42, 66, 50, 88, 58, 96, 44, 72, 38, 84, 62, 70, 46, 90, 54, 78, 40, 64, 52, 86];
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-[62%] items-end gap-1.5 px-2 opacity-60 blur-[1.5px]">
      {towers.map((h, i) => (
        <div key={i} className="relative flex-1 rounded-t-[3px] bg-gradient-to-t from-ink-950 via-ink-800 to-ink-700/80" style={{ height: `${h}%` }}>
          <div
            className="absolute inset-x-[18%] top-[6%] bottom-0 opacity-70"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(126,234,255,0.55) 1px, transparent 1.6px)",
              backgroundSize: "9px 12px",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2600);
    return () => clearInterval(t);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const ox = useTransform(sx, (v) => v * 40);
  const oy = useTransform(sy, (v) => v * 30);
  const bx = useTransform(sx, (v) => v * -18);

  return (
    <section
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative -mt-[72px] overflow-hidden pt-[72px]"
    >
      <div aria-hidden className="absolute inset-0">
        <motion.div style={{ x: bx }} className="absolute -inset-x-10 inset-y-0">
          <Skyline />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(13,58,76,0.55),rgba(3,16,28,0.92)_70%)]" />
        <motion.div style={{ x: ox, y: oy }} className="absolute top-10 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-electric/15 blur-[130px]" />
        <ParticleField density={0.8} />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink-900 to-transparent" />
      </div>

      <div className="container-x relative flex min-h-[calc(100svh-40px)] flex-col items-center justify-center pt-16 pb-10 text-center">
        <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow">
          <Sparkles className="h-3.5 w-3.5" /> AI-driven technology &amp; innovation
        </motion.span>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-mist"
        >
          {site.markets.map((m) => (
            <span key={m} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur">
              {m}
            </span>
          ))}
        </motion.div>

        <h1 className="mt-7 max-w-5xl font-display text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {"Grow your business with".split(" ").map((w, k) => (
            <motion.span
              key={k}
              className="mr-[0.25em] inline-block"
              initial={{ opacity: 0, y: 50, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + k * 0.08, ease }}
            >
              {w}
            </motion.span>
          ))}
          <span className="relative mx-auto block h-[1.15em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={rotating[i]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="text-gradient absolute inset-x-0 whitespace-nowrap"
              >
                {rotating[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
        >
          <span className="font-semibold text-white">{site.tagline}</span> {site.description} We partner with ambitious companies
          across Pakistan, the UAE, USA, UK and Australia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <ButtonLink href="/quote" className="px-8 py-4 text-base">
            Build With AI
          </ButtonLink>
          <ButtonLink href="/quote" variant="outline" className="px-8 py-4 text-base">
            Get Quote
          </ButtonLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
          className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-3 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-4 py-5 transition hover:-translate-y-1 hover:border-cyan-electric/40">
              <Counter to={s.value} suffix={s.suffix} className="font-display text-3xl font-bold text-gradient sm:text-4xl" />
              <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-mist uppercase">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-10 hidden h-10 w-6 justify-center rounded-full border-2 border-white/25 pt-2 md:flex"
          aria-hidden
        >
          <span className="h-2 w-1 rounded-full bg-cyan-electric" />
        </motion.div>
      </div>
    </section>
  );
}
