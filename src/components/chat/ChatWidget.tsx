"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { fallbackReply } from "@/lib/chat-engine";
import { relayLead } from "@/lib/email-relay";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

/** Emails a chatbot lead (contact details + full conversation) to the company inbox. */
function emailChatLead(history: Msg[]) {
  const said = history.filter((m) => m.role === "user").map((m) => m.content);
  const all = said.join("\n");
  const email = all.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)?.pop() ?? "";
  const phone = all.match(/\+?\d[\d\s-]{8,}\d/g)?.pop() ?? "";
  const name =
    all.match(/\b(?:my name is|name:|i am|i'm|this is)\s+([A-Za-z][A-Za-z'-]+(?:\s[A-Z][A-Za-z'-]+)?)/i)?.[1] ?? "";
  const transcript = history
    .filter((m) => m.content && m !== greeting)
    .map((m) => `${m.role === "user" ? "Visitor" : "EXO Assistant"}: ${m.content.replace(/\[\[[^\]]+\]\]/g, "").trim()}`)
    .join("\n\n");
  void relayLead("chat", {
    name,
    email,
    phone,
    request: said.filter((t) => t.length > 12).slice(0, 4).join(" / "),
    conversation: transcript.slice(-6000),
  });
}

const greeting: Msg = {
  role: "assistant",
  content:
    "Hi there! 👋 I'm **EXO Assistant**. Ask me anything about our AI, web, mobile and automation services — or I can help you get a quote or book a meeting.",
};
const quick = ["I want to get something built", "What services do you offer?", "How much does a website cost?", "Book a meeting"];
const KEY = "exo-chat-v1";

/** Renders bold, bullets and [[/path|Label]] action chips. */
function RichText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const actions: { href: string; label: string }[] = [];
  const clean = text.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, href: string, label: string) => {
    if (href.startsWith("/")) actions.push({ href, label });
    return "";
  });
  const lines = clean.trim().split("\n");
  const bold = (s: string) =>
    s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
    );
  return (
    <div className="space-y-1.5">
      {lines.map((l, i) =>
        /^\s*[-•]\s+/.test(l) ? (
          <div key={i} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-electric" />
            <span>{bold(l.replace(/^\s*[-•]\s+/, ""))}</span>
          </div>
        ) : l.trim() ? (
          <p key={i}>{bold(l)}</p>
        ) : null,
      )}
      {actions.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {actions.map((a) => (
            <Link
              key={a.href + a.label}
              href={a.href}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 rounded-full border border-cyan-electric/40 bg-cyan-electric/10 px-3 py-1.5 text-xs font-semibold text-cyan-soft transition hover:bg-cyan-electric hover:text-white"
            >
              {a.label} <ArrowUpRight className="h-3 w-3" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const restored = useRef(false);
  const openChat = useCallback(() => {
    if (!restored.current) {
      restored.current = true;
      try {
        const saved = sessionStorage.getItem(KEY);
        if (saved) setMsgs(JSON.parse(saved));
      } catch {}
    }
    setTeaser(false);
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 300);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTeaser(true), 6000);
    window.addEventListener("exo:open-chat", openChat);
    return () => {
      clearTimeout(t);
      window.removeEventListener("exo:open-chat", openChat);
    };
  }, [openChat]);

  useEffect(() => {
    if (restored.current) {
      try {
        sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30)));
      } catch {}
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    if (process.env.NEXT_PUBLIC_PREVIEW === "1") {
      // Static preview: answer with the built-in engine, streamed word by word
      const reply = fallbackReply(content);
      let acc = "";
      for (const part of reply.split(/(\s+)/)) {
        acc += part;
        setMsgs([...next, { role: "assistant", content: acc }]);
        await new Promise((r) => setTimeout(r, 18));
      }
      setBusy(false);
      return;
    }
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // send only real turns (skip the static greeting) and the last 20 messages
        body: JSON.stringify({ messages: next.slice(1).slice(-20) }),
      });
      if (!res.ok || !res.body) throw new Error();
      if (res.headers.get("X-Exo-Lead") === "captured") emailChatLead(next);
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs([...next, { role: "assistant", content: acc }]);
      }
    } catch {
      setMsgs([...next, { role: "assistant", content: "Sorry, I couldn't connect just now. Please try again or reach us via [[/contact|Contact Us]]." }]);
    } finally {
      setBusy(false);
    }
  }

  const waiting = busy && msgs[msgs.length - 1]?.content === "";

  return (
    <>
      {/* Launcher */}
      <div className="fixed right-5 bottom-5 z-[55] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
        <AnimatePresence>
          {teaser && !open && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              onClick={openChat}
              className="glass-strong relative hidden max-w-[240px] rounded-2xl sm:block rounded-br-sm px-4 py-3 text-left text-sm shadow-2xl"
            >
              <span
                role="button"
                aria-label="Dismiss"
                onClick={(e) => {
                  e.stopPropagation();
                  setTeaser(false);
                }}
                className="absolute -top-2 -left-2 grid h-6 w-6 place-items-center rounded-full bg-ink-800 text-mist hover:text-white"
              >
                <X className="h-3 w-3" />
              </span>
              <span className="font-semibold text-white">Hi! Need help with a project?</span>
              <span className="mt-0.5 block text-xs text-mist">Ask our AI assistant — instant answers.</span>
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => (open ? setOpen(false) : openChat())}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label={open ? "Close chat" : "Open AI assistant"}
          className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-cyan-electric to-aqua text-white shadow-[0_10px_40px_-5px_rgba(229,36,47,0.7)]"
        >
          {!open && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-electric/50" />}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "bot"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X className="h-7 w-7" /> : <Bot className="h-7 w-7" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="EXO AI Assistant"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            style={{ transformOrigin: "bottom right" }}
            className="glass-strong fixed inset-x-3 bottom-24 z-[56] flex h-[min(620px,calc(100dvh-8rem))] flex-col overflow-hidden rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:inset-x-auto sm:right-6 sm:w-[400px]"
          >
            {/* header */}
            <div className="relative overflow-hidden border-b border-white/10 px-5 py-4">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-electric/20 via-aqua/10 to-transparent" />
              <div className="relative flex items-center gap-3">
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-full border border-cyan-electric/40 bg-ink-900">
                    <LogoMark className="h-7 w-7" />
                  </div>
                  <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-ink-900 bg-emerald-400" />
                </div>
                <div className="flex-1">
                  <p className="flex items-center gap-1.5 font-display font-semibold">
                    EXO Assistant <Sparkles className="h-3.5 w-3.5 text-cyan-electric" />
                  </p>
                  <p className="text-xs text-mist">AI-powered · replies instantly</p>
                </div>
                <button
                  onClick={() => setMsgs([greeting])}
                  className="grid h-9 w-9 place-items-center rounded-full text-mist transition hover:bg-white/10 hover:text-white"
                  aria-label="Restart conversation"
                  title="Restart"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-mist transition hover:bg-white/10 hover:text-white"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* messages */}
            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
              {msgs.map((m, i) =>
                m.role === "assistant" && m.content === "" ? null : (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn("flex gap-2.5", m.role === "user" && "justify-end")}
                  >
                    {m.role === "assistant" && (
                      <div className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-electric/15 text-cyan-electric">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                        m.role === "user"
                          ? "rounded-br-sm bg-gradient-to-br from-cyan-electric to-aqua font-medium text-white"
                          : "rounded-tl-sm border border-white/10 bg-ink-950/50 text-mist",
                      )}
                    >
                      {m.role === "assistant" ? <RichText text={m.content} onNavigate={() => setOpen(false)} /> : m.content}
                    </div>
                  </motion.div>
                ),
              )}
              {waiting && (
                <div className="flex gap-2.5">
                  <div className="grid h-7 w-7 place-items-center rounded-full bg-cyan-electric/15 text-cyan-electric">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-white/10 bg-ink-950/50 px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-cyan-electric"
                        animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pl-9">
                  {quick.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-cyan-electric/30 px-3 py-1.5 text-xs text-cyan-soft transition hover:bg-cyan-electric/15"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-950/60 p-1.5 pl-4 focus-within:border-cyan-electric/50">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message…"
                  maxLength={2000}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-mist-dim"
                  aria-label="Message"
                />
                <button
                  disabled={!input.trim() || busy}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-electric text-white transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-mist-dim">AI can make mistakes. For quotes, our team confirms all details.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
