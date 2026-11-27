import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lightbulb, Target, TrendingUp } from "lucide-react";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { ProjectVisual } from "@/components/sections/PortfolioDeck";
import { Counter, Reveal, SampleTag } from "@/components/effects/Reveal";
import { getProject, projects } from "@/lib/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.title} — Case Study`, description: p.summary, alternates: { canonical: `/portfolio/${p.slug}` } };
}

export default async function CaseStudy({ params }: PageProps<"/portfolio/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <PageHero eyebrow={`${p.category} · ${p.industry}`} title={p.title} text={p.summary}>
        {p.sample && (
          <div className="mt-6 flex justify-center">
            <SampleTag />
          </div>
        )}
      </PageHero>

      <section className="container-x py-8">
        <Reveal>
          <div className="glass rounded-[28px] p-4 sm:p-6">
            <ProjectVisual p={p} variant={idx} />
          </div>
        </Reveal>
        <div className="mt-8 grid grid-cols-3 gap-4">
          {p.results.map((r) => (
            <Reveal key={r.label}>
              <div className="glass rounded-2xl p-6 text-center">
                <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                  {/^\d+$/.test(r.value) ? <Counter to={Number(r.value)} /> : r.value}
                </p>
                <p className="mt-1 text-sm text-mist">{r.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-6 py-16 lg:grid-cols-3">
        {[
          { Icon: Target, title: "The challenge", text: p.challenge },
          { Icon: Lightbulb, title: "Our solution", text: p.solution },
          { Icon: TrendingUp, title: "Technology", text: p.stack.join(" · ") },
        ].map(({ Icon: I, title, text }, k) => (
          <Reveal key={title} delay={k * 0.1}>
            <div className="glass h-full rounded-3xl p-8">
              <I className="h-8 w-8 text-cyan-electric" />
              <h2 className="mt-5 font-display text-2xl font-bold">{title}</h2>
              <p className="mt-3 leading-relaxed text-mist">{text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container-x flex flex-col justify-between gap-4 py-6 sm:flex-row">
        <Link href="/portfolio" className="inline-flex items-center gap-2 font-semibold text-mist hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
        <Link href={`/portfolio/${next.slug}`} className="group inline-flex items-center gap-2 font-semibold text-cyan-electric">
          Next: {next.title} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </section>

      <CTASection title="Want results like" highlight="these?" />
    </>
  );
}
