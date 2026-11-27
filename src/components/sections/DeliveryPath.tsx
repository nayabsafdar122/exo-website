"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { process } from "@/lib/data/content";

/**
 * Agile delivery framework: a glowing curved path draws itself as you scroll,
 * winding through the numbered steps.
 */
export function DeliveryPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const length = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* desktop curve */}
      <svg viewBox="0 0 1000 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden>
        <defs>
          <linearGradient id="pathg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#22e1ff" />
            <stop offset="1" stopColor="#14b8c4" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d="M 500 0 C 430 150, 570 300, 500 450 S 430 750, 500 900" fill="none" stroke="rgba(126,234,255,0.12)" strokeWidth="3" strokeDasharray="6 10" />
        <motion.path
          d="M 500 0 C 430 150, 570 300, 500 450 S 430 750, 500 900"
          fill="none"
          stroke="url(#pathg)"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#glow)"
          style={{ pathLength: length }}
        />
      </svg>

      {/* mobile vertical line */}
      <div className="absolute top-0 bottom-0 left-7 w-px bg-cyan-electric/15 md:hidden">
        <motion.div style={{ scaleY: length }} className="h-full w-full origin-top bg-cyan-electric shadow-[0_0_10px_#22e1ff]" />
      </div>

      <div className="relative space-y-16 md:space-y-10">
        {process.map((s, i) => {
          const right = i % 2 === 1;
          return (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-center gap-6 pl-16 md:min-h-[260px] md:pl-0 ${right ? "md:justify-end" : ""}`}
            >
              <div className={`md:w-1/2 ${right ? "md:pl-[10%]" : "md:pr-[10%]"}`}>
                <div className="glass group relative rounded-3xl p-7 transition hover:border-cyan-electric/40 sm:p-8">
                  <span className="absolute top-1/2 -left-[3.15rem] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-cyan-electric bg-ink-900 font-display text-sm font-bold text-cyan-electric shadow-[0_0_24px_rgba(34,225,255,0.6)] md:hidden">
                    {i + 1}
                  </span>
                  <span className="font-display text-6xl font-bold text-transparent [-webkit-text-stroke:1.5px_rgba(34,225,255,0.55)] transition group-hover:[-webkit-text-stroke:1.5px_#22e1ff]">
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{s.text}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
