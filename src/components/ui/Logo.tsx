import Link from "next/link";
import { cn } from "@/lib/utils";

/** Original EXO mark: a hexagon with a crossing "X" circuit and a glowing core. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-9 w-9", className)} aria-hidden>
      <defs>
        <linearGradient id="exo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22e1ff" />
          <stop offset="1" stopColor="#14b8c4" />
        </linearGradient>
      </defs>
      <path
        d="M24 2.5 42.6 13.25v21.5L24 45.5 5.4 34.75v-21.5L24 2.5Z"
        fill="rgba(34,225,255,0.08)"
        stroke="url(#exo-g)"
        strokeWidth="2.2"
      />
      <path d="M15 15l18 18M33 15 15 33" stroke="url(#exo-g)" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="15" cy="15" r="2.6" fill="#22e1ff" />
      <circle cx="33" cy="33" r="2.6" fill="#14b8c4" />
      <circle cx="33" cy="15" r="2.6" fill="#7eeaff" />
      <circle cx="15" cy="33" r="2.6" fill="#22e1ff" />
      <circle cx="24" cy="24" r="3.4" fill="#fff" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Exor-Innovation home">
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[60deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-[0.18em] text-white">EXO</span>
        <span className="mt-0.5 text-[9.5px] font-medium tracking-[0.28em] text-cyan-soft/80 uppercase">
          Exor-Innovation
        </span>
      </span>
    </Link>
  );
}
