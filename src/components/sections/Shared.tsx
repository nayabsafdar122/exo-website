import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Cpu, Database, ScanEye, Sparkles } from "lucide-react";
import { Counter, Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { Marquee } from "@/components/effects/Marquee";
import { ParticleField } from "@/components/effects/ParticleField";
import { BgVideo } from "@/components/effects/BgVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/Logo";
import { services } from "@/lib/data/services";
import { techStack } from "@/lib/data/content";
import type { Post } from "@/lib/data/posts";
import { stats } from "@/lib/site";
import { formatDate } from "@/lib/utils";

/* ───────── Inner page hero ───────── */
export function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative -mt-[72px] overflow-hidden pt-[72px]">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(70,14,18,0.95),transparent_70%)]" />
        <div className="absolute -top-20 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-electric/15 blur-[120px]" />
        <ParticleField density={0.6} className="opacity-70" />
        <div className="grid-bg mask-fade-b absolute inset-0 opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-900 to-transparent" />
      </div>
      <div className="container-x relative py-24 text-center sm:py-32">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-electric shadow-[0_0_10px_#e5242f]" />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
            {title} {highlight && <span className="text-gradient">{highlight}</span>}
          </h1>
        </Reveal>
        {text && (
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-mist">{text}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.3}>{children}</Reveal>}
      </div>
    </section>
  );
}

/* ───────── Stats strip ───────── */
export function StatsBar() {
  return (
    <div className="container-x relative z-10 -mt-8">
      <Reveal>
        <div className="glass-strong grid grid-cols-2 divide-white/10 rounded-3xl p-2 shadow-[0_30px_80px_-30px_rgba(229,36,47,0.35)] md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-6 text-center">
              <Counter to={s.value} suffix={s.suffix} className="font-display text-4xl font-bold text-gradient sm:text-5xl" />
              <p className="mt-2 text-sm text-mist">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

/* ───────── Tech marquee ───────── */
export function TechMarquee() {
  const half = Math.ceil(techStack.length / 2);
  const Pill = ({ t }: { t: string }) => (
    <span className="glass flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap text-white/85 transition hover:border-cyan-electric/50 hover:text-cyan-electric">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-electric" />
      {t}
    </span>
  );
  return (
    <section className="py-20">
      <Reveal className="container-x mb-10 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-cyan-soft uppercase">Technologies we build with</p>
      </Reveal>
      <div className="space-y-4">
        <Marquee duration={50}>
          {techStack.slice(0, half).map((t) => <Pill key={t} t={t} />)}
        </Marquee>
        <Marquee duration={55} reverse>
          {techStack.slice(half).map((t) => <Pill key={t} t={t} />)}
        </Marquee>
      </div>
    </section>
  );
}

/* ───────── Services grid ───────── */
export function ServicesGrid() {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <StaggerItem key={s.slug}>
          <SpotlightCard className="h-full">
            <Link href={`/services/${s.slug}`} className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-cyan-electric/30 bg-gradient-to-br from-cyan-electric/20 to-transparent text-cyan-electric shadow-[0_0_30px_-8px_rgba(229,36,47,0.6)] transition duration-500 group-hover/spot:scale-110 group-hover/spot:rotate-6">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-sm font-bold text-white/20">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{s.short}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-electric">
                Explore service
                <ArrowUpRight className="h-4 w-4 transition group-hover/spot:translate-x-1 group-hover/spot:-translate-y-1" />
              </span>
            </Link>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ───────── "We build it smarter" diagonal band ───────── */
export function SmarterBand() {
  const cols = [
    { Icon: Sparkles, title: "GenAI Integration", items: ["LLM assistants & copilots", "RAG over your documents", "AI content workflows"] },
    { Icon: ScanEye, title: "Computer Vision", items: ["OCR & document AI", "Object detection", "Identity verification"] },
    { Icon: Database, title: "Data Engineering", items: ["Pipelines & warehouses", "Real-time dashboards", "Predictive models"] },
  ];
  return (
    <section className="relative overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0">
        <BgVideo src="/videos/ai-chip.mp4" poster="/videos/ai-chip.jpg" />
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
        <div className="absolute -inset-x-20 top-1/2 h-[60%] -translate-y-1/2 -skew-y-6 bg-gradient-to-r from-aqua/30 via-cyan-electric/25 to-transparent mix-blend-screen" />
        <div className="absolute -inset-x-20 top-1/2 h-[60%] -translate-y-1/2 -skew-y-6 border-y border-cyan-electric/40" />
        <div className="grid-bg absolute inset-0 opacity-40" />
      </div>
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">
            <BrainCircuit className="h-3.5 w-3.5" /> AI & Machine Learning
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
            We don&apos;t just build software.
            <br />
            <span className="text-gradient">We build it smarter.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Every product we deliver is designed with intelligence built in — automating decisions, personalising experiences and
            unlocking insights from your data.
          </p>
        </Reveal>
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {cols.map(({ Icon: I, title, items }) => (
            <StaggerItem key={title}>
              <div className="glass-strong group h-full rounded-3xl p-7 transition duration-500 hover:-translate-y-2 hover:border-cyan-electric/50">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-cyan-electric text-white transition group-hover:rotate-12">
                  <I className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-mist">
                  {items.map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <Cpu className="h-3.5 w-3.5 text-cyan-electric" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10">
          <ButtonLink href="/services/ai-machine-learning">Explore AI Solutions</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Orbit visual (about intro) ───────── */
export function OrbitVisual() {
  const ring1 = ["brain", "code", "mobile"];
  const ring2 = ["shield", "workflow", "palette", "globe"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(229,36,47,0.18),transparent_65%)]" />
      {/* outer ring */}
      <div className="absolute inset-[4%] animate-spin-slow rounded-full border border-dashed border-cyan-electric/25 [animation-duration:40s]">
        {ring2.map((ic, k) => (
          <div key={ic} className="absolute top-1/2 left-1/2 h-full w-full" style={{ transform: `translate(-50%,-50%) rotate(${k * 90}deg)` }}>
            <span className="glass-strong absolute -top-6 left-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-2xl text-cyan-electric [animation:spin_40s_linear_infinite_reverse]">
              <Icon name={ic} className="h-5 w-5" />
            </span>
          </div>
        ))}
      </div>
      {/* inner ring */}
      <div className="absolute inset-[24%] rounded-full border border-cyan-electric/30 [animation:spin_26s_linear_infinite_reverse]">
        {ring1.map((ic, k) => (
          <div key={ic} className="absolute top-1/2 left-1/2 h-full w-full" style={{ transform: `translate(-50%,-50%) rotate(${k * 120}deg)` }}>
            <span className="absolute -top-5 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-xl bg-cyan-electric text-white shadow-[0_0_24px_rgba(229,36,47,0.6)] [animation:spin_26s_linear_infinite]">
              <Icon name={ic} className="h-5 w-5" />
            </span>
          </div>
        ))}
      </div>
      {/* core */}
      <div className="absolute inset-[38%] grid place-items-center rounded-full border border-cyan-electric/50 bg-ink-900 shadow-[0_0_80px_rgba(229,36,47,0.45)]">
        <span className="absolute inset-0 animate-pulse-ring rounded-full border border-cyan-electric/50" />
        <LogoMark className="h-1/2 w-1/2" />
      </div>
    </div>
  );
}

/* ───────── Final CTA ───────── */
export function CTASection({
  title = "Let's build something",
  highlight = "great together.",
  text = "Share your idea and our team will turn it into a clear plan, timeline and estimate — free of charge.",
}: {
  title?: string;
  highlight?: string;
  text?: string;
}) {
  return (
    <section className="container-x py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-cyan-electric/20 bg-gradient-to-br from-teal-glass via-ink-800 to-ink-900 px-6 py-20 text-center sm:px-16">
          <div aria-hidden className="absolute inset-0">
            <Image src="/team/team.jpg" alt="" fill sizes="100vw" className="object-cover object-top opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85" />
            <ParticleField density={0.5} />
            <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-electric/20 blur-[100px]" />
            {[1, 2, 3].map((r) => (
              <div
                key={r}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border border-cyan-electric/30"
                style={{ width: 260, height: 260, animationDelay: `${r * 0.8}s`, animationDuration: "3.2s" }}
              />
            ))}
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
              {title} <span className="text-gradient">{highlight}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">{text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/quote" className="px-8 py-4 text-base">
                Let&apos;s Get Started
              </ButtonLink>
              <ButtonLink href="/book-meeting" variant="outline" className="px-8 py-4 text-base">
                Book a Free Call
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── Blog card ───────── */
const catColor: Record<string, string> = {
  "Artificial Intelligence": "#7c6cf0",
  "Web Development": "#3b82f6",
  Automation: "#e5242f",
  "Data & Analytics": "#f59e0b",
  "Digital Marketing": "#ec4899",
};

export function PostCard({ post, i = 0, large = false }: { post: Post; i?: number; large?: boolean }) {
  const c = catColor[post.category] ?? "#e5242f";
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group relative flex h-full overflow-hidden rounded-3xl border border-white/10 bg-ink-800 transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_30px_80px_-30px_rgba(229,36,47,0.55)] ${large ? "flex-col lg:flex-row" : "flex-col"}`}
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10] lg:aspect-auto lg:w-[55%]" : "aspect-[16/11]"}`}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority={large || i === 0}
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg" style={{ background: c }}>
          {post.category}
        </span>
        <span className="absolute right-4 bottom-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">{post.readMins} min read</span>
      </div>
      <div className={`flex flex-1 flex-col ${large ? "p-8 lg:p-10" : "p-6"}`}>
        <p className="flex items-center gap-2 text-xs text-mist-dim">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
          {formatDate(post.date)} · {post.author}
        </p>
        <h3 className={`mt-3 font-display leading-snug font-bold transition group-hover:text-cyan-soft ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}>{post.title}</h3>
        <p className={`mt-3 flex-1 text-mist ${large ? "text-base" : "line-clamp-3 text-sm"}`}>{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: c }}>
          Read article <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: c }} />
    </Link>
  );
}
