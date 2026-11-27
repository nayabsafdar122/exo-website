"use client";

import { AnimatePresence, motion } from "motion/react";
import { BarChart3, Bell, FolderKanban, LayoutDashboard, LogOut, Search, Settings, Users, UserSquare2 } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const menu = [
  { label: "Dashboard", Icon: LayoutDashboard },
  { label: "Leads", Icon: UserSquare2 },
  { label: "Projects", Icon: FolderKanban },
  { label: "Reports", Icon: BarChart3 },
  { label: "Team", Icon: Users },
];

const stageStyle: Record<string, string> = {
  New: "bg-sky-100 text-sky-700",
  Contacted: "bg-amber-100 text-amber-700",
  Proposal: "bg-violet-100 text-violet-700",
  Won: "bg-emerald-100 text-emerald-700",
  Lost: "bg-red-100 text-red-600",
};

const views = [
  {
    title: "Lead Management",
    sub: "Track every inquiry from first contact to signed deal.",
    cols: ["Lead", "Service", "Stage", "Owner", "Value"],
    rows: [
      ["Sara Malik", "AI Chatbot", "New", "Ali R.", "$4,500"],
      ["Gulf Traders", "Automation", "Proposal", "Hina K.", "$12,000"],
      ["Nova Retail", "E-commerce", "Won", "Usman T.", "$18,400"],
      ["MedCare UK", "Mobile App", "Contacted", "Ali R.", "$22,000"],
      ["Bright Edu", "Web App", "Proposal", "Hina K.", "$9,800"],
      ["Atlas Logistics", "Power BI", "Won", "Usman T.", "$6,200"],
      ["Zen Foods", "SEO", "Lost", "Ali R.", "$2,100"],
    ],
  },
  {
    title: "Projects",
    sub: "Live delivery status across all client projects.",
    cols: ["Project", "Client", "Stage", "Lead", "Progress"],
    rows: [
      ["AI Support Bot", "Nova Retail", "Won", "Ali R.", "92%"],
      ["Property App", "UrbanNest", "Proposal", "Hina K.", "64%"],
      ["BI Dashboard", "Atlas", "Contacted", "Usman T.", "38%"],
      ["n8n Workflows", "Gulf Traders", "New", "Ali R.", "15%"],
      ["Clinic Portal", "MedCare UK", "Won", "Hina K.", "100%"],
      ["Brand Website", "Bright Edu", "Proposal", "Usman T.", "71%"],
      ["Cloud Migration", "Zen Foods", "Contacted", "Ali R.", "45%"],
    ],
  },
];

/** Animated laptop mockup showing an EXO CRM dashboard — cursor moves, views switch, rows animate. */
export function LaptopDashboard() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % 8), 1800);
    return () => clearInterval(t);
  }, []);

  const viewIdx = step < 4 ? 0 : 1;
  const view = views[viewIdx];
  const activeMenu = viewIdx === 0 ? 1 : 2;
  const hoverRow = step % 4;
  // cursor waypoints (percent of screen)
  const cursor = [
    { x: 9, y: 31 },
    { x: 55, y: 44 },
    { x: 58, y: 56 },
    { x: 88, y: 20 },
    { x: 9, y: 38 },
    { x: 52, y: 50 },
    { x: 60, y: 62 },
    { x: 80, y: 20 },
  ][step];

  return (
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative mx-auto w-full max-w-[640px]">
      {/* screen */}
      <div className="relative rounded-t-[18px] border-[10px] border-b-[14px] border-[#151515] bg-[#151515] shadow-[0_40px_120px_-30px_rgba(229,36,47,0.45)]">
        <div className="absolute -top-[7px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#2a2a2a]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#f6f6f8] text-[#111] select-none">
          <div className="flex h-full">
            {/* sidebar */}
            <aside className="flex w-[19%] flex-col border-r border-black/5 bg-white p-[2%]">
              <div className="mb-[10%] flex items-center gap-1">
                <span className="grid h-[14px] w-[14px] place-items-center rounded-[3px] bg-[#e5242f] text-[7px] font-bold text-white">X</span>
                <span className="font-display text-[9px] font-bold tracking-wider">EXO</span>
              </div>
              {menu.map(({ label, Icon }, k) => (
                <div
                  key={label}
                  className={cn(
                    "mb-[3%] flex items-center gap-1 rounded-[4px] px-[6%] py-[4%] text-[7px] transition-colors duration-300",
                    k === activeMenu ? "bg-red-50 font-semibold text-[#e5242f]" : "text-zinc-500",
                  )}
                >
                  <Icon className="h-2 w-2" /> {label}
                </div>
              ))}
              <div className="mt-auto space-y-[3%] text-[7px] text-zinc-500">
                <div className="flex items-center gap-1 px-[6%]"><Settings className="h-2 w-2" /> Settings</div>
                <div className="flex items-center gap-1 px-[6%]"><LogOut className="h-2 w-2" /> Logout</div>
              </div>
            </aside>

            {/* main */}
            <div className="flex-1 p-[2.5%]">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold">Dashboard</span>
                <span className="flex w-[30%] items-center gap-1 rounded-[4px] bg-zinc-100 px-1.5 py-[2px] text-[6px] text-zinc-400">
                  <Search className="h-1.5 w-1.5" /> Search
                </span>
                <span className="flex items-center gap-1.5">
                  <Bell className="h-2 w-2 text-zinc-500" />
                  <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ff6b74] to-[#b3121d]" />
                  <span className="text-[6.5px] leading-tight font-semibold">Admin<br /><span className="font-normal text-zinc-400">EXO Team</span></span>
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={view.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                  <div className="mt-[3%] flex items-end justify-between">
                    <div>
                      <p className="font-display text-[10px] font-bold">{view.title}</p>
                      <p className="text-[6.5px] text-zinc-500">{view.sub}</p>
                    </div>
                    <div className="flex gap-1">
                      <span className="rounded-[3px] border border-[#e5242f] px-1.5 py-[2px] text-[6px] text-[#e5242f]">Export</span>
                      <span className="rounded-[3px] bg-[#e5242f] px-1.5 py-[2px] text-[6px] text-white">+ Add New</span>
                    </div>
                  </div>
                  <div className="mt-[2%] flex gap-2 text-[6px] text-zinc-500">
                    {["All", "New", "Contacted", "Proposal", "Won", "Lost"].map((f, k) => (
                      <span key={f} className={k === 0 ? "font-semibold text-[#111]" : ""}>{f}</span>
                    ))}
                  </div>
                  <div className="mt-[2%] overflow-hidden rounded-[5px] bg-white shadow-sm">
                    <div className="grid grid-cols-[1.4fr_1fr_0.9fr_0.9fr_0.7fr] border-b border-black/5 px-2 py-[1.2%] text-[6.5px] font-semibold">
                      {view.cols.map((c) => <span key={c}>{c}</span>)}
                    </div>
                    {view.rows.map((r, k) => (
                      <motion.div
                        key={r[0]}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: k * 0.06 }}
                        className={cn(
                          "grid grid-cols-[1.4fr_1fr_0.9fr_0.9fr_0.7fr] items-center border-b border-black/[0.04] px-2 py-[1.15%] text-[6.5px] transition-colors duration-300",
                          k === hoverRow + 1 && "bg-red-50/70",
                        )}
                      >
                        <span className="flex items-center gap-1">
                          <span className="grid h-3 w-3 place-items-center rounded-full bg-zinc-100 text-[5px] font-bold text-zinc-500">{r[0].split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
                          {r[0]}
                        </span>
                        <span className="text-zinc-600">{r[1]}</span>
                        <span><span className={cn("rounded-full px-1.5 py-[1px] text-[5.5px] font-semibold", stageStyle[r[2]])}>{r[2]}</span></span>
                        <span className="text-zinc-600">{r[3]}</span>
                        <span className="font-semibold">{r[4]}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* cursor */}
          <motion.svg
            animate={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
            transition={{ duration: 1.1, ease: [0.45, 0, 0.2, 1] }}
            className="absolute h-3.5 w-3.5 drop-shadow"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M4 2l16 9-7 2-3 7z" fill="#111" stroke="#fff" strokeWidth="1.5" />
          </motion.svg>
        </div>
      </div>
      {/* base */}
      <div className="relative mx-[-6%] h-[18px] rounded-b-[18px] bg-gradient-to-b from-[#3a3a3d] to-[#1b1b1d] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9)]">
        <div className="absolute top-0 left-1/2 h-[6px] w-[16%] -translate-x-1/2 rounded-b-lg bg-[#121214]" />
      </div>
    </motion.div>
  );
}
