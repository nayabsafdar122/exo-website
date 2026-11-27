import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import Image from "next/image";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { TeamShowcase } from "@/components/sections/Team";
import { Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { Icon } from "@/components/ui/icons";
import { journey, values } from "@/lib/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.legalName} — our mission, vision, values, leadership team and journey to become an internationally recognised technology & innovation company.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EXO"
        title="An all-in-one technology &"
        highlight="innovation company."
        text={`${site.legalName} exists to help businesses grow with intelligent, beautifully crafted technology — and to build products that shape what comes next.`}
      />

      <section className="container-x grid items-center gap-16 py-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-white/10">
            <Image src="/team/team.jpg" alt="The Exor-Innovation team" fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Who we are"
            title="Engineers, designers &"
            highlight="AI builders"
            text="EXO was founded with a simple belief: technology should make businesses smarter, not more complicated. We bring AI research, software engineering and product design together so our clients get one accountable partner for their entire digital journey."
          />
          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed text-mist">
              From our base in {site.hq}, we serve startups, SMEs and enterprises across {site.markets.slice(1).join(", ")} — and
              we invest in the next generation of tech talent through our internship programme.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="container-x py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { Icon: Target, title: "Our Mission", text: "To empower businesses worldwide with intelligent technology, innovative products and digital transformation that create measurable impact." },
            { Icon: Eye, title: "Our Vision", text: "To become an internationally recognised technology and innovation company — building intelligent solutions and creating future possibilities." },
          ].map(({ Icon: I, title, text }, k) => (
            <Reveal key={title} delay={k * 0.1}>
              <SpotlightCard className="h-full p-9">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-electric to-aqua text-white">
                  <I className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-mist">{text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-16">
        <SectionHeading eyebrow="Our values" title="What we" highlight="stand for" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <SpotlightCard className="h-full p-7">
                <Icon name={v.icon} className="h-8 w-8 text-cyan-electric" />
                <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-mist">{v.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <TeamShowcase />

      {/* Journey */}
      <section className="container-x py-16">
        <SectionHeading eyebrow="Our journey" title="Building step by" highlight="step" />
        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-cyan-electric via-cyan-electric/40 to-transparent sm:left-1/2" />
          {journey.map((j, k) => (
            <Reveal key={j.title} x={k % 2 ? 40 : -40} y={0} className={`relative mb-10 pl-14 sm:w-1/2 sm:pl-0 ${k % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
              <span className={`absolute top-2 left-[14px] h-3.5 w-3.5 rounded-full bg-cyan-electric shadow-[0_0_16px_#e5242f] ${k % 2 ? "sm:-left-[7px]" : "sm:right-[-7px] sm:left-auto"}`} />
              <div className="glass rounded-2xl p-6">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-electric uppercase">{j.year}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{j.title}</h3>
                <p className="mt-2 text-sm text-mist">{j.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection title="Let's shape the" highlight="future together." />
    </>
  );
}
