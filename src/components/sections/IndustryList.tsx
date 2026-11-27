"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const list = [
  { name: "FinTech", img: "fintech", color: "#3b82f6", text: "Secure wallets, payment gateways, lending platforms and fraud detection built for regulated environments." },
  { name: "Healthcare", img: "healthcare", color: "#22d3ee", text: "Patient portals, appointment booking, telehealth and AI-assisted medical document processing." },
  { name: "Education", img: "education", color: "#a78bfa", text: "Learning platforms, student portals and AI tutors that make education accessible and measurable." },
  { name: "Real Estate", img: "realestate", color: "#fb923c", text: "Property management apps, listing portals and tenant self-service with online rent payments." },
  { name: "E-commerce", img: "ecommerce", color: "#f97316", text: "Custom storefronts, inventory automation and AI shopping assistants that lift conversion." },
  { name: "Logistics", img: "logistics", color: "#ef4444", text: "Fleet tracking, route optimisation and automated dispatch for faster, cheaper deliveries." },
  { name: "Travel", img: "travel", color: "#06b6d4", text: "Booking engines, itinerary apps and AI travel assistants for agencies and operators." },
  { name: "Restaurants", img: "restaurants", color: "#f59e0b", text: "Online ordering, AI menus, table reservations, loyalty apps and kitchen display systems." },
  { name: "Social Media", img: "social", color: "#ec4899", text: "Scalable community platforms, AI content automation and social media management." },
  { name: "Manufacturing", img: "manufacturing", color: "#14b8a6", text: "Process automation, IoT dashboards and predictive maintenance for production lines." },
  { name: "Banking", img: "banking", color: "#10b981", text: "Digital onboarding, AI-powered banking assistants and secure internal tools." },
  { name: "Startups", img: "startups", color: "#facc15", text: "MVPs in weeks — from idea validation to investor-ready product and scale-up." },
];

export function IndustryList() {
  const [active, setActive] = useState(0);
  const it = list[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.9fr_1fr]">
      <div className="relative aspect-[4/3.4] overflow-hidden rounded-3xl border border-white/10" style={{ boxShadow: `0 40px 100px -40px ${it.color}` }}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={it.img}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image src={`/industries/${it.img}.jpg`} alt={`${it.name} solutions`} fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="absolute bottom-5 left-5 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full" style={{ background: it.color, boxShadow: `0 0 14px ${it.color}` }} />
          <span className="font-display text-2xl font-bold">{it.name}</span>
        </div>
      </div>

      <ul className="mask-fade-b relative max-h-[460px] space-y-1 overflow-y-auto pr-2 [scrollbar-width:none]">
        {list.map((x, k) => (
          <li key={x.name}>
            <button
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              onClick={() => setActive(k)}
              className="w-full py-1.5 text-left font-display text-3xl font-bold transition-all duration-300 sm:text-[2.1rem]"
              style={active === k ? { color: x.color, transform: "translateX(12px)" } : { color: "rgba(255,255,255,0.2)" }}
            >
              {active === k && <span className="mr-3 inline-block h-3 w-3 rounded-full align-middle" style={{ background: x.color, boxShadow: `0 0 12px ${x.color}` }} />}
              {x.name}
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence mode="wait">
        <motion.div key={it.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }}>
          <p className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: it.color }}>Industry</p>
          <h3 className="mt-2 font-display text-3xl font-bold">{it.name}</h3>
          <p className="mt-4 leading-relaxed text-mist">{it.text}</p>
          <Link
            href="/quote"
            className="group mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            style={{ background: it.color }}
          >
            Discuss your project <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
