import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BrainCircuit, Check, Clock, Compass, Gauge, Mail, Target, TrendingUp, Users } from "lucide-react";
import { Counter, Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { Marquee } from "@/components/effects/Marquee";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";
import { HeroLeadForm } from "@/components/forms/Forms";
import { services } from "@/lib/data/services";
import { techStack } from "@/lib/data/content";
import { site } from "@/lib/site";

/* ───────── Logo-style technology wall (two opposing marquees) ───────── */
export function TechLogoWall() {
  const half = Math.ceil(techStack.length / 2);
  const Tile = ({ t, k }: { t: string; k: number }) => (
    <span className="flex h-16 min-w-[170px] items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-6 text-[15px] font-semibold whitespace-nowrap text-white/80 transition hover:border-cyan-electric/50 hover:bg-cyan-electric/10 hover:text-white">
      <span
        className="grid h-8 w-8 place-items-center rounded-lg font-display text-xs font-bold text-white"
        style={{ background: ["#e5242f", "#b3121d", "#ff6b74", "#ff8a80"][k % 4] }}
      >
        {t.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
      </span>
      {t}
    </span>
  );
  return (
    <section className="py-20">
      <Reveal className="container-x mb-10 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-cyan-electric uppercase">Our technology partners</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Platforms we build with</h2>
      </Reveal>
      <div className="space-y-4">
        <Marquee duration={45}>
          {techStack.slice(0, half).map((t, k) => <Tile key={t} t={t} k={k} />)}
        </Marquee>
        <Marquee duration={50} reverse>
          {techStack.slice(half).map((t, k) => <Tile key={t} t={t} k={k + 1} />)}
        </Marquee>
      </div>
    </section>
  );
}

/* ───────── About with team photo collage ───────── */

export function AboutCollage() {
  const points = [
    "AI-first engineering in every product we ship",
    "Transparent sprints, pricing and communication",
    "Security and quality built in from day one",
    "Long-term partnership after launch",
    "Global standards with competitive delivery",
  ];
  return (
    <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
      <Reveal>
        <div className="grid h-[520px] grid-cols-2 grid-rows-[1.15fr_1fr] gap-4">
          {[
            { src: "/team/team.jpg", alt: "The Exor-Innovation team", cls: "col-span-2", pos: "object-[center_20%]" },
            { src: "/team/ceo.jpg", alt: "EXO CEO", cls: "", pos: "object-top" },
            { src: "/team/cofounder.jpg", alt: "EXO Co-Founder", cls: "", pos: "object-top" },
          ].map((im) => (
            <div key={im.src} className={`group relative overflow-hidden rounded-2xl border border-white/10 ${im.cls}`}>
              <Image src={im.src} alt={im.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className={`object-cover ${im.pos} transition duration-700 group-hover:scale-105`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
            </div>
          ))}
        </div>
      </Reveal>
      <div>
        <SectionHeading
          align="left"
          eyebrow="About us"
          title="Trusted partner for innovative,"
          highlight="enterprise-grade solutions"
          text={`${site.legalName} combines AI research, product engineering and design under one roof. We help startups and enterprises turn bold ideas into intelligent digital products — and we build our own products too.`}
        />
        <Stagger className="mt-7 space-y-3">
          {points.map((p) => (
            <StaggerItem key={p}>
              <div className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-electric text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-white/90">{p}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Contact Us</ButtonLink>
          <ButtonLink href="/about" variant="ghost">More about EXO</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Tall service columns ───────── */
const svcColors = ["#8b5cf6", "#ff8a3d", "#3b82f6", "#14b8a6", "#f59e0b", "#06b6d4", "#ec4899"];

export function ServiceColumns() {
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Our services" title="End-to-end software" highlight="development services" />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const c = svcColors[i % svcColors.length];
          return (
          <StaggerItem key={s.slug} className={i % 2 === 1 ? "lg:translate-y-8" : ""}>
            <Link
              style={{ ["--c" as string]: c }}
              href={`/services/${s.slug}`}
              className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-ink-800/80 to-ink-950/80 p-8 transition duration-500 hover:-translate-y-2 hover:border-[var(--c)] hover:shadow-[0_30px_80px_-30px_var(--c)]"
            >
              <div className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--c)_30%,transparent)] to-transparent transition-all duration-700 group-hover:h-full" />
              <div className="absolute inset-x-0 top-0 h-1" style={{ background: c }} />
              <div className="relative flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg transition duration-500 group-hover:scale-110 group-hover:rotate-6" style={{ background: `linear-gradient(135deg, ${c}, ${c}99)`, boxShadow: `0 10px 30px -8px ${c}` }}>
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(255,107,116,0.35)]">0{i + 1}</span>
              </div>
              <h3 className="relative mt-8 font-display text-2xl leading-tight font-bold">{s.title}</h3>
              <ul className="relative mt-4 space-y-1.5 text-sm text-mist">
                {s.features.slice(0, 4).map((f) => (
                  <li key={f.title} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: c }} />{f.title}</li>
                ))}
              </ul>
              <div className="flex-1" />
              <span className="relative mt-8 inline-flex items-center gap-2 font-semibold" style={{ color: c }}>
                View <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </StaggerItem>
          );
        })}
        <StaggerItem className="lg:translate-y-8">
          <Link
            href="/quote"
            className="group btn-grad flex h-full min-h-[380px] flex-col justify-between rounded-3xl p-8 text-white transition duration-500 hover:-translate-y-2"
          >
            <span className="font-display text-sm font-bold tracking-[0.2em] uppercase opacity-80">Need something custom?</span>
            <div>
              <h3 className="font-display text-3xl leading-tight font-bold">Let&apos;s build your idea together.</h3>
              <p className="mt-3 text-white/85">Tell us what you need and get a free plan and estimate.</p>
            </div>
            <span className="inline-flex items-center gap-2 font-semibold">
              Get a Quote <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </Link>
        </StaggerItem>
      </Stagger>
      <Reveal className="mt-20 text-center">
        <ButtonLink href="/services" variant="outline">View All Services</ButtonLink>
      </Reveal>
    </section>
  );
}

/* ───────── Values that set EXO apart ───────── */
export function WhyUs() {
  const items = [
    { Icon: Compass, title: "Industry expertise", text: "Specialists across AI, fintech, e-commerce, healthcare and education who understand your domain." },
    { Icon: Users, title: "Client-centric approach", text: "Weekly demos, transparent sprints and a dedicated point of contact — you're always in the loop." },
    { Icon: Target, title: "Results-driven delivery", text: "Every project starts with measurable goals, and we design, build and optimise to hit them." },
  ];
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Why choose us" title="Values that set" highlight="EXO apart" />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
        {items.map(({ Icon: I, title, text }, k) => (
          <StaggerItem key={title}>
            <SpotlightCard className="h-full p-8 text-center">
              <span
                className="mx-auto grid h-20 w-20 place-items-center rounded-full text-white"
                style={{ background: ["linear-gradient(135deg,#8b5cf6,#ec4899)", "linear-gradient(135deg,#ff3b47,#ff8a3d)", "linear-gradient(135deg,#06b6d4,#3b82f6)"][k], boxShadow: `0 0 40px -6px ${["#a855f7", "#ff6a3d", "#22d3ee"][k]}` }}
              >
                <I className="h-9 w-9" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ───────── Big stats band ───────── */
export function BigStats() {
  const rows = [
    { v: 7, s: "", label: "Service lines", text: "AI, automation, software, mobile, data, cloud and marketing under one roof" },
    { v: 5, s: "", label: "Global markets", text: "Pakistan, UAE, USA, UK and Australia with overlapping hours" },
    { v: 24, s: "h", label: "Response target", text: "Every inquiry answered by a real person within a business day" },
    { v: 100, s: "%", label: "Responsive builds", text: "Every product designed for mobile, tablet and desktop" },
  ];
  return (
    <section className="border-y border-white/5 bg-ink-950/50 py-16">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((r) => (
          <Reveal key={r.label}>
            <div className="flex items-start gap-3">
              <Counter to={r.v} suffix={r.s} className="font-display text-6xl font-bold text-white" />
              <span className="mt-2 text-xs font-bold tracking-[0.18em] text-cyan-electric uppercase">{r.label}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mist">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── Lead section ───────── */
export function LeadSection() {
  return (
    <section className="container-x py-20">
      <div className="glass relative grid gap-10 overflow-hidden rounded-[36px] p-6 sm:p-12 lg:grid-cols-[1fr_1.1fr]">
        <div aria-hidden className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-electric/15 blur-3xl" />
        <div className="relative">
          <span className="eyebrow">Start your project</span>
          <h2 className="mt-5 font-display text-3xl leading-tight font-bold sm:text-5xl">
            Have an idea? <span className="text-gradient">Let&apos;s talk.</span>
          </h2>
          <p className="mt-5 text-lg text-mist">
            Tell us about your project and get a free consultation, clear plan and estimate. No obligation — we usually reply within 24 hours.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { I: Clock, t: "Reply within 24 hours" },
              { I: TrendingUp, t: "Free strategy & estimate" },
              { I: Check, t: "NDA available on request" },
            ].map(({ I, t }) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-electric/10 text-cyan-electric">
                  <I className="h-5 w-5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-2 text-sm text-mist">
            <a href={`mailto:${site.emails.info}`} className="flex items-center gap-2 hover:text-cyan-electric">
              <Mail className="h-4 w-4 text-cyan-electric" /> {site.emails.info}
            </a>
            <a href={`https://wa.me/${site.whatsapp.link}`} className="flex items-center gap-2 hover:text-cyan-electric">
              <WhatsAppIcon className="h-4 w-4 text-cyan-electric" /> {site.whatsapp.display}
            </a>
          </div>
        </div>
        <div className="glass-strong relative rounded-3xl p-6 sm:p-8">
          <HeroLeadForm />
        </div>
      </div>
    </section>
  );
}

/* ───────── AI-enabled approach with team photo ───────── */
export function AIApproach() {
  return (
    <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
      <div>
        <SectionHeading
          align="left"
          eyebrow="Our AI-enabled approach"
          title="Leveraging AI to accelerate delivery and"
          highlight="elevate product capabilities"
        />
        <Reveal delay={0.1}>
          <div className="mt-7 space-y-5 text-mist">
            <p>
              <span className="font-semibold text-white">AI-assisted engineering.</span> Our developers use AI copilots, automated testing and
              code review to ship faster without compromising quality — so you get to market sooner and spend less.
            </p>
            <p>
              <span className="font-semibold text-white">AI built into your product.</span> From chatbots and agents to predictive analytics and
              RAG search, we embed intelligence that gives your users a smarter experience and your team better decisions.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="mt-8 grid grid-cols-2 gap-4">
          {[
            { I: Gauge, t: "Faster delivery" },
            { I: BrainCircuit, t: "Smarter products" },
          ].map(({ I, t }) => (
            <div key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <I className="h-6 w-6 text-cyan-electric" /> <span className="font-semibold">{t}</span>
            </div>
          ))}
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
          <Image src="/team/team.jpg" alt="The EXO team" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 rounded-xl bg-black/60 px-4 py-3 backdrop-blur">
            <p className="font-display font-bold">The EXO Team</p>
            <p className="text-xs text-mist">Engineers · Designers · AI specialists</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
