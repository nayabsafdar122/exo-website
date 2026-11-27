"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

export function FloatingActions() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 700));

  return (
    <div className="fixed bottom-6 left-5 z-[54] flex flex-col gap-3 sm:left-6">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="glass grid h-12 w-12 place-items-center rounded-full text-cyan-electric transition hover:-translate-y-1 hover:border-cyan-electric/60"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={`https://wa.me/${site.whatsapp.link}?text=${encodeURIComponent("Hi EXO! I'd like to discuss a project.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_-6px_rgba(37,211,102,0.7)] transition hover:-translate-y-1"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
