"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const list = [
  { name: "FinTech", text: "Secure wallets, payment gateways, lending platforms and fraud detection built for regulated environments." },
  { name: "Healthcare", text: "Patient portals, appointment booking, telehealth and AI-assisted medical document processing." },
  { name: "Education", text: "Learning platforms, student portals and AI tutors that make education accessible and measurable." },
  { name: "Real Estate", text: "Property management apps, listing portals and tenant self-service with online rent payments." },
  { name: "E-commerce", text: "Custom storefronts, inventory automation and AI shopping assistants that lift conversion." },
  { name: "Logistics", text: "Fleet tracking, route optimisation and automated dispatch for faster, cheaper deliveries." },
  { name: "Travel", text: "Booking engines, itinerary apps and AI travel assistants for agencies and operators." },
  { name: "Restaurants", text: "Online ordering, table reservations, loyalty apps and kitchen display systems." },
  { name: "Social Media", text: "Scalable community platforms with real-time messaging, feeds and content moderation." },
  { name: "Automotive", text: "Dealer portals, service booking and connected-vehicle dashboards." },
  { name: "Banking", text: "Digital onboarding, customer portals and secure internal tools for financial institutions." },
  { name: "Startups", text: "MVPs in weeks — from idea validation to investor-ready product and scale-up." },
];

export function IndustryList() {
  const [active, setActive] = useState(0);
  const it = list[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_1fr]">
      {/* visual */}
      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-electric/25 via-ink-800 to-ink-950 lg:block">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <AnimatePresence mode="wait">
          <motion.div
            key={it.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 grid place-items-center"
          >
            {[1, 2, 3].map((r) => (
              <motion.span
                key={r}
                className="absolute rounded-full border border-cyan-electric/30"
                style={{ width: r * 90, height: r * 90 }}
                animate={{ rotate: r % 2 ? 360 : -360 }}
                transition={{ duration: 16 + r * 5, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-cyan-electric shadow-[0_0_10px_#22e1ff]" />
              </motion.span>
            ))}
            <span className="relative font-display text-3xl font-bold">{it.name}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* big vertical list */}
      <ul className="mask-fade-b relative max-h-[460px] space-y-1 overflow-y-auto pr-2 [scrollbar-width:none]">
        {list.map((x, k) => (
          <li key={x.name}>
            <button
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              onClick={() => setActive(k)}
              className={cn(
                "w-full py-1.5 text-left font-display text-3xl font-bold transition-all duration-300 sm:text-4xl",
                active === k ? "translate-x-3 text-white" : "text-white/20 hover:text-white/50",
              )}
            >
              {active === k && <span className="mr-3 inline-block h-3 w-3 rounded-full bg-cyan-electric align-middle shadow-[0_0_12px_#22e1ff]" />}
              {x.name}
            </button>
          </li>
        ))}
      </ul>

      {/* description */}
      <AnimatePresence mode="wait">
        <motion.div key={it.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }}>
          <p className="text-xs font-bold tracking-[0.2em] text-cyan-electric uppercase">Industry</p>
          <h3 className="mt-2 font-display text-3xl font-bold">{it.name}</h3>
          <p className="mt-4 leading-relaxed text-mist">{it.text}</p>
          <Link href="/quote" className="group mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-electric/40 px-5 py-2.5 text-sm font-semibold transition hover:bg-cyan-electric hover:text-ink-950">
            Learn More <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
