import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { Marquee } from "@/components/effects/Marquee";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { getService, services } from "@/lib/data/services";
import { process } from "@/lib/data/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.short, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow="Service" title={s.title} text={s.intro}>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href={`/quote?service=${encodeURIComponent(s.title)}`}>Get a Quote</ButtonLink>
          <ButtonLink href="/book-meeting" variant="outline">Talk to an Expert</ButtonLink>
        </div>
      </PageHero>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Capabilities" title="What's" highlight="included" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.features.map((f, k) => (
            <StaggerItem key={f.title}>
              <SpotlightCard className="h-full p-7">
                <span className="font-display text-sm font-bold text-cyan-electric">0{k + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-mist">{f.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-12">
        <Reveal className="container-x mb-8 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-cyan-soft uppercase">Technology stack</p>
        </Reveal>
        <Marquee duration={30}>
          {s.stack.concat(s.stack).map((t, k) => (
            <span key={t + k} className="glass rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap">
              {t}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="container-x grid gap-6 py-16 lg:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-3xl p-8">
            <h3 className="font-display text-2xl font-bold">Outcomes you can expect</h3>
            <ul className="mt-6 space-y-3">
              {s.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-electric text-ink-950">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full rounded-3xl p-8">
            <h3 className="font-display text-2xl font-bold">Popular use cases</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {s.useCases.map((u) => (
                <span key={u} className="rounded-xl border border-cyan-electric/30 bg-cyan-electric/10 px-4 py-2.5 text-sm">
                  {u}
                </span>
              ))}
            </div>
            <h4 className="mt-8 font-semibold text-white/90">Our process</h4>
            <ol className="mt-3 space-y-2 text-sm text-mist">
              {process.map((p) => (
                <li key={p.n}>
                  <span className="font-bold text-cyan-electric">{p.n}</span> · {p.title}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Explore more" title="Other" highlight="services" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="glass group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan-electric/40">
              <Icon name={o.icon} className="h-6 w-6 text-cyan-electric" />
              <p className="mt-3 text-sm font-semibold">{o.title}</p>
              <ArrowUpRight className="mt-3 h-4 w-4 text-mist transition group-hover:text-cyan-electric" />
            </Link>
          ))}
        </div>
      </section>

      <CTASection title="Ready to start your" highlight="next project?" />
    </>
  );
}
