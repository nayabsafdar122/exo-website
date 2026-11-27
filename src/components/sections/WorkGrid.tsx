import Image from "next/image";
import { ArrowUpRight, Check, Code2 } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/effects/Reveal";
import { work } from "@/lib/data/content";

const tints = ["#e5242f", "#7c6cf0", "#f59e0b", "#14b8a6", "#3b82f6"];

/** Real, live projects built by the EXO team. */
export function WorkGrid({ limit }: { limit?: number }) {
  const list = limit ? work.slice(0, limit) : work;
  return (
    <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((w, k) => {
        const c = tints[k % tints.length];
        return (
          <StaggerItem key={w.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800 transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_30px_80px_-30px_rgba(229,36,47,0.5)]">
              <div className="relative p-4 pb-0" style={{ background: `linear-gradient(160deg, ${c}55, transparent 70%)` }}>
                <div className="overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-black/40">
                  <div className="flex items-center gap-1.5 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                    <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                    <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                    <span className="ml-2 truncate text-[10px] text-white/50">{w.live?.replace("https://", "") ?? (w.demo ? "fde-copilot" : "github.com")}</span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={w.image} alt={w.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                  </div>
                </div>
                <span className="absolute top-7 right-7 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-lg" style={{ background: c }}>
                  {w.live ? "● Live" : w.demo ? "▶ Demo video" : "Open source"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: c }}>{w.category}</p>
                <h3 className="mt-2 font-display text-xl leading-snug font-bold">{w.name}</h3>
                <p className="mt-3 text-sm text-mist">{w.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-white/85">
                  {w.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c }} /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {w.stack.map((s) => (
                    <span key={s} className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-white/75">{s}</span>
                  ))}
                </div>
                <div className="mt-auto flex gap-3 pt-6">
                  {w.live && (
                    <a href={w.live} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: c }}>
                      Live demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {w.demo && (
                    <a href={w.demo} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: c }}>
                      ▶ Watch demo
                    </a>
                  )}
                  {w.code && (
                    <a href={w.code} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold transition hover:border-white/40">
                      <Code2 className="h-4 w-4" /> View code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
