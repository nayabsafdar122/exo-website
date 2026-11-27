"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, ChevronDown, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, LinkedInIcon, WhatsAppIcon, InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/ui/icons";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function TopBar() {
  return (
    <div className="hidden border-b border-white/5 bg-ink-950/60 text-xs text-mist md:block">
      <div className="container-x flex h-10 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={`mailto:${site.emails.info}`} className="flex items-center gap-2 transition hover:text-cyan-electric">
            <Mail className="h-3.5 w-3.5 text-cyan-electric" /> {site.emails.info}
          </a>
          <a
            href={`https://wa.me/${site.whatsapp.link}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition hover:text-cyan-electric"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-cyan-electric" /> {site.whatsapp.display}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden lg:inline">Serving {site.markets.join(" · ")}</span>
          <span className="hidden h-3 w-px bg-white/15 lg:inline-block" />
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}

const brandStyle: Record<string, React.CSSProperties> = {
  Facebook: { background: "#1877F2" },
  Instagram: { background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" },
  TikTok: { background: "#000", boxShadow: "-2px -2px 0 #25F4EE inset, 2px 2px 0 #FE2C55 inset" },
  LinkedIn: { background: "#0A66C2" },
};

export function SocialLinks({ className, brand }: { className?: string; brand?: boolean }) {
  const items = [
    { href: site.social.facebook, Icon: FacebookIcon, label: "Facebook" },
    { href: site.social.instagram, Icon: InstagramIcon, label: "Instagram" },
    { href: site.social.tiktok, Icon: TikTokIcon, label: "TikTok" },
    { href: site.social.linkedin, Icon: LinkedInIcon, label: "LinkedIn" },
  ].filter((i) => i.href);
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {items.map(({ href, Icon: I, label }) =>
        brand ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={brandStyle[label]}
            className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg transition hover:-translate-y-1 hover:scale-105"
          >
            <I className="h-5 w-5" />
          </a>
        ) : (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-mist transition hover:-translate-y-0.5 hover:text-cyan-electric"
          >
            <I className="h-4 w-4" />
          </a>
        ),
      )}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  // close menus when the route changes (derived-state pattern)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setMega(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        <div
          className={cn(
            "transition-all duration-500",
            scrolled
              ? "border-b border-cyan-electric/10 bg-ink-900/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "border-b border-transparent bg-transparent",
          )}
        >
          <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Main">
            <Logo />

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => "mega" in item && setMega(true)}
                  onMouseLeave={() => "mega" in item && setMega(false)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive(item.href) ? "text-white" : "text-mist hover:text-white",
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-cyan-electric/30 bg-cyan-electric/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    {"mega" in item && (
                      <ChevronDown className={cn("relative h-3.5 w-3.5 transition-transform", mega && "rotate-180")} />
                    )}
                  </Link>

                  {"mega" in item && (
                    <AnimatePresence>
                      {mega && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.22 }}
                          className="absolute top-full left-1/2 w-[640px] -translate-x-1/2 pt-4"
                        >
                          <div className="glass-strong grid grid-cols-2 gap-1 rounded-2xl p-3 shadow-2xl">
                            {services.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="group flex gap-3 rounded-xl p-3 transition hover:bg-cyan-electric/10"
                              >
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan-electric/20 bg-cyan-electric/10 text-cyan-electric transition group-hover:bg-cyan-electric group-hover:text-white">
                                  <Icon name={s.icon} className="h-5 w-5" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-white">{s.title}</span>
                                  <span className="mt-0.5 line-clamp-2 block text-xs text-mist">{s.short}</span>
                                </span>
                              </Link>
                            ))}
                            <Link
                              href="/services"
                              className="col-span-2 mt-1 flex items-center justify-between rounded-xl border border-cyan-electric/20 bg-cyan-electric/5 px-4 py-3 text-sm font-semibold text-cyan-soft transition hover:bg-cyan-electric/15"
                            >
                              Explore all services <ArrowUpRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <span className="hidden sm:block">
                <ButtonLink href="/quote" className="px-5 py-2.5">
                  Get a Quote
                </ButtonLink>
              </span>
              <button
                onClick={() => setOpen((v) => !v)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:border-cyan-electric/50 lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="glass-strong absolute top-0 right-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-8 space-y-1">
                {[...nav, { label: "Book a Meeting", href: "/book-meeting" }, { label: "FAQ", href: "/faq" }].map(
                  (item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg font-semibold transition",
                          isActive(item.href) ? "bg-cyan-electric/10 text-cyan-electric" : "text-white hover:bg-white/5",
                        )}
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 opacity-50" />
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
              <div className="mt-auto space-y-4 pt-8">
                <ButtonLink href="/quote" className="w-full">
                  Get a Quote
                </ButtonLink>
                <a
                  href={`https://wa.me/${site.whatsapp.link}`}
                  className="flex items-center justify-center gap-2 text-sm text-mist"
                >
                  <WhatsAppIcon className="h-4 w-4 text-cyan-electric" /> {site.whatsapp.display}
                </a>
                <SocialLinks brand className="justify-center" />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
