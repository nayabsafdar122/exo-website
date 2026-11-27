"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase, CalendarDays, Download, FileText, Inbox, LoaderCircle, Lock, LogOut, Mail, MessageSquare,
  Newspaper, Paperclip, RefreshCw, Search, Trash2, X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type Row = {
  id: string;
  created_at: string;
  type: string;
  status: "new" | "in_progress" | "closed";
  name: string | null;
  email: string | null;
  data: Record<string, string>;
  files: { name: string; size: number; path?: string }[];
};

const TYPES = [
  { key: "all", label: "All", Icon: Inbox },
  { key: "contact", label: "Inquiries", Icon: Mail },
  { key: "quote", label: "Quotes", Icon: FileText },
  { key: "meeting", label: "Meetings", Icon: CalendarDays },
  { key: "application", label: "Applications", Icon: Briefcase },
  { key: "chat", label: "Chat leads", Icon: MessageSquare },
  { key: "newsletter", label: "Subscribers", Icon: Newspaper },
];
const STATUS = { new: "New", in_progress: "In progress", closed: "Closed" } as const;
const statusColor = {
  new: "bg-cyan-electric/15 text-cyan-soft border-cyan-electric/30",
  in_progress: "bg-amber-300/10 text-amber-200 border-amber-300/30",
  closed: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
};

function Login({ onDone, configured }: { onDone: () => void; configured: boolean }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="container-x grid min-h-[70vh] place-items-center py-20">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr("");
          const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
          const j = await r.json().catch(() => ({}));
          setBusy(false);
          if (r.ok) onDone();
          else setErr(j.error || "Login failed");
        }}
        className="glass-strong w-full max-w-sm rounded-3xl p-8"
      >
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan-electric/15 text-cyan-electric">
          <Lock className="h-6 w-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold">EXO Admin</h1>
        <p className="mt-1 text-sm text-mist">Manage inquiries, quotes, meetings and applications.</p>
        {!configured && (
          <p className="mt-4 rounded-lg border border-amber-300/30 bg-amber-300/10 p-3 text-xs text-amber-100">
            Set <code>ADMIN_PASSWORD</code> in your environment variables to enable the dashboard.
          </p>
        )}
        <label className="label mt-6" htmlFor="pw">Password</label>
        <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="input" autoFocus />
        {err && <p className="mt-3 text-sm text-red-300">{err}</p>}
        <button disabled={busy || !pw} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-electric py-3 font-bold text-ink-950 disabled:opacity-50">
          {busy && <LoaderCircle className="h-4 w-4 animate-spin" />} Sign in
        </button>
      </motion.form>
    </div>
  );
}

function toCSV(rows: Row[]) {
  const keys = Array.from(new Set(rows.flatMap((r) => Object.keys(r.data))));
  const head = ["created_at", "type", "status", "name", "email", ...keys, "files"];
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [r.created_at, r.type, r.status, r.name, r.email, ...keys.map((k) => r.data[k]), r.files.map((f) => f.name).join("; ")].map(esc).join(","),
  );
  return [head.join(","), ...lines].join("\n");
}

export function AdminDashboard() {
  const [auth, setAuth] = useState<{ authed: boolean; configured: boolean } | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [storage, setStorage] = useState("");
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("all");
  const [status, setStatus] = useState<"all" | Row["status"]>("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Row | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch("/api/admin/submissions", { cache: "no-store" });
    if (r.status === 401) {
      setAuth((a) => ({ configured: a?.configured ?? true, authed: false }));
    } else {
      const j = await r.json();
      setRows(j.rows ?? []);
      setStorage(j.storage);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetch("/api/admin/login").then((r) => r.json()).then(setAuth);
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- data fetch on login
    if (auth?.authed) load();
  }, [auth?.authed, load]);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return rows.filter(
      (r) =>
        (type === "all" || r.type === type) &&
        (status === "all" || r.status === status) &&
        (!s || JSON.stringify([r.name, r.email, r.data]).toLowerCase().includes(s)),
    );
  }, [rows, type, status, q]);

  const last14 = useMemo(() => {
    if (!auth?.authed) return [];
    const days = Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (13 - i));
      return d.toISOString().slice(0, 10);
    });
    return days.map((d) => ({ d, n: rows.filter((r) => r.created_at.slice(0, 10) === d).length }));
  }, [rows, auth?.authed]);
  const max = Math.max(1, ...last14.map((x) => x.n));

  async function setRowStatus(id: string, s: Row["status"]) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: s } : r)));
    setSel((x) => (x && x.id === id ? { ...x, status: s } : x));
    await fetch("/api/admin/submissions", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status: s }) });
  }
  async function remove(id: string) {
    if (!window.confirm("Delete this submission permanently? This cannot be undone.")) return;
    await fetch(`/api/admin/submissions?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setRows((rs) => rs.filter((r) => r.id !== id));
    setSel(null);
  }
  function exportCSV() {
    const blob = new Blob([toCSV(filtered)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `exo-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  if (!auth) return <div className="grid min-h-[60vh] place-items-center"><LoaderCircle className="h-8 w-8 animate-spin text-cyan-electric" /></div>;
  if (!auth.authed) return <Login configured={auth.configured} onDone={() => setAuth({ ...auth, authed: true })} />;

  return (
    <div className="container-x py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-sm text-mist">
            Storage: <span className="text-cyan-soft">{storage === "supabase" ? "Supabase" : "Local file (configure Supabase for production)"}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:border-cyan-electric/40">
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> Refresh
          </button>
          <button onClick={exportCSV} className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:border-cyan-electric/40">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button
            onClick={async () => {
              await fetch("/api/admin/login", { method: "DELETE" });
              setAuth({ ...auth, authed: false });
            }}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:border-red-400/40"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { l: "Total", v: rows.length },
          { l: "New / unread", v: rows.filter((r) => r.status === "new").length },
          { l: "Quote requests", v: rows.filter((r) => r.type === "quote").length },
          { l: "Meetings", v: rows.filter((r) => r.type === "meeting").length },
          { l: "Applications", v: rows.filter((r) => r.type === "application").length },
        ].map((k) => (
          <div key={k.l} className="glass rounded-2xl p-5">
            <p className="text-xs text-mist">{k.l}</p>
            <p className="mt-1 font-display text-3xl font-bold text-gradient">{k.v}</p>
          </div>
        ))}
      </div>
      <div className="glass mt-4 rounded-2xl p-5">
        <p className="text-xs text-mist">Submissions · last 14 days</p>
        <div className="mt-3 flex h-20 items-end gap-1.5">
          {last14.map((x) => (
            <div key={x.d} className="group relative flex-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(x.n / max) * 100}%` }}
                className="min-h-[3px] rounded-t bg-gradient-to-t from-aqua/40 to-cyan-electric"
                style={{ height: `${(x.n / max) * 100}%` }}
              />
              <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 rounded bg-ink-950 px-2 py-0.5 text-[10px] whitespace-nowrap group-hover:block">
                {x.d.slice(5)} · {x.n}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* filters */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {TYPES.map(({ key, label, Icon: I }) => (
          <button
            key={key}
            onClick={() => setType(key)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
              type === key ? "border-cyan-electric bg-cyan-electric/15 text-white" : "border-white/10 text-mist hover:text-white",
            )}
          >
            <I className="h-4 w-4" /> {label}
            <span className="text-xs opacity-60">{key === "all" ? rows.length : rows.filter((r) => r.type === key).length}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-mist" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, message…" className="input pl-11" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="input w-auto">
          <option value="all" className="bg-ink-900">All statuses</option>
          {Object.entries(STATUS).map(([k, v]) => (
            <option key={k} value={k} className="bg-ink-900">{v}</option>
          ))}
        </select>
      </div>

      {/* list */}
      <div className="glass mt-6 overflow-hidden rounded-2xl">
        {filtered.length === 0 ? (
          <div className="p-14 text-center text-mist">
            <Inbox className="mx-auto h-10 w-10 opacity-50" />
            <p className="mt-3">No submissions yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map((r) => (
              <button key={r.id} onClick={() => setSel(r)} className="flex w-full flex-wrap items-center gap-4 px-5 py-4 text-left transition hover:bg-white/[0.03]">
                <span className={cn("h-2 w-2 rounded-full", r.status === "new" ? "bg-cyan-electric shadow-[0_0_8px_#22e1ff]" : "bg-transparent")} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{r.name || r.email || "Anonymous"}</p>
                  <p className="truncate text-sm text-mist">{r.data.service || r.data.role || r.data.message || r.email}</p>
                </div>
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs capitalize">{TYPES.find((t) => t.key === r.type)?.label ?? r.type}</span>
                <span className={cn("rounded-full border px-2.5 py-1 text-xs", statusColor[r.status])}>{STATUS[r.status]}</span>
                <span className="w-36 text-right text-xs text-mist-dim">{new Date(r.created_at).toLocaleString()}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* detail drawer */}
      <AnimatePresence>
        {sel && (
          <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setSel(null)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="glass-strong absolute top-0 right-0 h-full w-full max-w-lg overflow-y-auto p-7"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs tracking-widest text-cyan-soft uppercase">{TYPES.find((t) => t.key === sel.type)?.label}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold">{sel.name || sel.email || "Anonymous"}</h2>
                  <p className="text-sm text-mist">{new Date(sel.created_at).toLocaleString()}</p>
                </div>
                <button onClick={() => setSel(null)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {(Object.keys(STATUS) as Row["status"][]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setRowStatus(sel.id, s)}
                    className={cn("rounded-full border px-3 py-1.5 text-xs transition", sel.status === s ? statusColor[s] : "border-white/10 text-mist")}
                  >
                    {STATUS[s]}
                  </button>
                ))}
              </div>
              <dl className="mt-6 space-y-4">
                {sel.email && (
                  <div>
                    <dt className="text-xs text-mist">Email</dt>
                    <dd><a className="text-cyan-electric hover:underline" href={`mailto:${sel.email}`}>{sel.email}</a></dd>
                  </div>
                )}
                {Object.entries(sel.data).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-mist capitalize">{k.replace(/([A-Z])/g, " $1")}</dt>
                    <dd className="mt-0.5 text-sm whitespace-pre-wrap">{v}</dd>
                  </div>
                ))}
                {sel.files.length > 0 && (
                  <div>
                    <dt className="text-xs text-mist">Files</dt>
                    <dd className="mt-2 space-y-2">
                      {sel.files.map((f) =>
                        f.path ? (
                          <a key={f.name} href={`/api/admin/submissions?file=${encodeURIComponent(f.path)}`} target="_blank" className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm hover:text-cyan-electric">
                            <Paperclip className="h-4 w-4" /> {f.name} <span className="text-xs text-mist">({Math.round(f.size / 1024)} KB)</span>
                          </a>
                        ) : (
                          <p key={f.name} className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm">
                            <Paperclip className="h-4 w-4" /> {f.name} <span className="text-xs text-mist">(enable Supabase storage to download)</span>
                          </p>
                        ),
                      )}
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-8 flex gap-3">
                {sel.email && (
                  <a href={`mailto:${sel.email}`} className="flex-1 rounded-xl bg-cyan-electric py-3 text-center text-sm font-bold text-ink-950">
                    Reply by email
                  </a>
                )}
                <button onClick={() => remove(sel.id)} className="grid h-12 w-12 place-items-center rounded-xl border border-red-400/30 text-red-300 hover:bg-red-500/10" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
