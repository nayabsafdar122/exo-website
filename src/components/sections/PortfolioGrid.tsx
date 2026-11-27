"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/data/content";
import { SampleTag } from "@/components/effects/Reveal";
import { ProjectVisual } from "./PortfolioDeck";
import { cn } from "@/lib/utils";

export function PortfolioGrid() {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn("relative rounded-full px-5 py-2.5 text-sm font-semibold transition", cat === c ? "text-ink-950" : "text-mist hover:text-white")}
          >
            {cat === c && <motion.span layoutId="pf-cat" className="absolute inset-0 rounded-full bg-cyan-electric" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4 }}
            >
              <Link href={`/portfolio/${p.slug}`} className="glass group block overflow-hidden rounded-3xl p-4 transition hover:border-cyan-electric/40">
                <div className="transition duration-700 group-hover:scale-[1.02]">
                  <ProjectVisual p={p} variant={i} />
                </div>
                <div className="p-3 pt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-3 py-1 text-xs font-semibold text-ink-950" style={{ background: p.accent }}>{p.category}</span>
                    <span className="text-xs text-mist">{p.industry}</span>
                    {p.sample && <SampleTag />}
                  </div>
                  <h3 className="mt-3 flex items-center justify-between font-display text-2xl font-bold">
                    {p.title}
                    <ArrowUpRight className="h-5 w-5 text-cyan-electric transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h3>
                  <p className="mt-2 text-mist">{p.summary}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
