import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Check, Clock, Code2, Compass, Mail, PenTool, Target, TrendingUp, Users } from "lucide-react";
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
        className="grid h-8 w-8 place-items-center rounded-lg font-display text-xs font-bold text-ink-950"
        style={{ background: ["#22e1ff", "#14b8c4", "#7eeaff", "#5eead4"][k % 4] }}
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

/* ───────── About with "photo" collage ───────── */
const collage = [
  { Icon: BrainCircuit, label: "AI Lab", sub: "Research & models", cls: "row-span-2 from-cyan-electric/35 via-ink-800 to-ink-900" },
  { Icon: Code2, label: "Engineering", sub: "Web & mobile", cls: "from-aqua/35 via-ink-800 to-ink-900" },
  { Icon: PenTool, label: "Design Studio", sub: "UI/UX & brand", cls: "from-cyan-soft/30 via-ink-800 to-ink-900" },
];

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
        <div className="grid h-[460px] grid-cols-2 grid-rows-2 gap-4">
          {collage.map(({ Icon: I, label, sub, cls }) => (
            <div key={label} className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${cls}`}>
              <div className="grid-bg absolute inset-0 opacity-50 transition duration-700 group-hover:scale-110" />
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full border border-cyan-electric/30 transition duration-700 group-hover:scale-125" />
              <div className="absolute -right-2 -bottom-2 h-24 w-24 rounded-full border border-cyan-electric/40 transition duration-700 group-hover:scale-125" />
              <I className="absolute top-6 left-6 h-10 w-10 text-cyan-electric transition duration-500 group-hover:scale-110" />
              <div className="absolute bottom-6 left-6">
                <p className="font-display text-xl font-bold">{label}</p>
                <p className="text-sm text-mist">{sub}</p>
              </div>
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
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-electric text-ink-950">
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
export function ServiceColumns() {
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Our services" title="End-to-end software" highlight="development services" />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <StaggerItem key={s.slug} className={i % 3 === 1 ? "lg:translate-y-10" : ""}>
            <Link
              href={`/services/${s.slug}`}
              className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-ink-800/80 to-ink-950/80 p-8 transition duration-500 hover:-translate-y-2 hover:border-cyan-electric/50 hover:shadow-[0_30px_80px_-30px_rgba(34,225,255,0.5)]"
            >
              <div className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-cyan-electric/25 to-transparent transition-all duration-700 group-hover:h-full" />
              <div className="relative flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-cyan-electric/30 bg-cyan-electric/10 text-cyan-electric transition duration-500 group-hover:rotate-6 group-hover:bg-cyan-electric group-hover:text-ink-950">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(126,234,255,0.35)]">0{i + 1}</span>
              </div>
              <h3 className="relative mt-8 font-display text-[1.7rem] leading-tight font-bold">{s.title}</h3>
              <p className="relative mt-4 flex-1 leading-relaxed text-mist group-hover:text-white/85">{s.short}</p>
              <span className="relative mt-8 inline-flex items-center gap-2 font-semibold text-cyan-electric">
                View <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </StaggerItem>
        ))}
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
        {items.map(({ Icon: I, title, text }) => (
          <StaggerItem key={title}>
            <SpotlightCard className="h-full p-8 text-center">
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-cyan-electric to-aqua text-ink-950 shadow-[0_0_40px_-6px_rgba(34,225,255,0.7)]">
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
    { v: 6, s: "", label: "Service lines", text: "AI, web, mobile, fintech, automation and design under one roof" },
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
