import type { Metadata } from "next";
import Image from "next/image";
import { Beaker, FlaskConical, Lightbulb, Microscope, Rocket } from "lucide-react";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Reveal, SampleTag, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Products & Innovation",
  description: "Company-owned products, R&D initiatives and upcoming innovations from Exor-Innovation's lab.",
  alternates: { canonical: "/products" },
};

const rnd = [
  { Icon: Microscope, title: "Applied AI research", text: "Exploring LLM agents, retrieval systems and multilingual AI for regional languages." },
  { Icon: FlaskConical, title: "Rapid prototyping", text: "Turning promising ideas into working prototypes in weeks, not months." },
  { Icon: Beaker, title: "Technology experiments", text: "Testing emerging tools — from computer vision at the edge to voice AI." },
  { Icon: Lightbulb, title: "Open innovation", text: "Co-creating products with partners, universities and our intern community." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Innovation"
        title="Where ideas become"
        highlight="products."
        text="Our R&D lab builds company-owned products and explores the technologies that will define the next decade."
      />

      <section className="container-x py-12">
        <Reveal>
          <ProductShowcase />
        </Reveal>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Delivered projects" title="Live projects built by" highlight="our team" text="Real, working software you can open and try — from e-commerce to AI document extraction and geospatial intelligence." />
        <div className="mt-12">
          <WorkGrid />
        </div>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Portfolio" title="Product" highlight="lineup" />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <StaggerItem key={p.slug}>
              <SpotlightCard className="h-full p-7">
                <div className="-mx-7 -mt-7 mb-6 overflow-hidden border-b border-white/10">
                  <Image src={p.image} alt={p.name} width={1200} height={750} sizes="(min-width: 768px) 30vw, 90vw" className="h-auto w-full transition duration-700 group-hover/spot:scale-105" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-3 py-1 text-xs font-semibold text-cyan-soft">{p.status}</span>
                  {p.sample && <SampleTag />}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold" style={{ color: p.accent }}>{p.name}</h3>
                <p className="mt-1 font-semibold">{p.tagline}</p>
                <p className="mt-3 text-sm text-mist">{p.description}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-white/85">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-electric" /> {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/book-meeting" variant="outline" className="mt-7 w-full">Request a demo</ButtonLink>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow="R&D" title="Research &" highlight="development" text="Innovation is a habit at EXO. Here's what our lab is focused on." />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rnd.map(({ Icon: I, title, text }) => (
            <StaggerItem key={title}>
              <SpotlightCard className="h-full p-7">
                <I className="h-8 w-8 text-cyan-electric" />
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-mist">{text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-16">
        <Reveal>
          <div className="glass flex flex-col items-center gap-6 rounded-3xl p-10 text-center md:flex-row md:text-left">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-electric to-aqua text-white">
              <Rocket className="h-8 w-8" />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold">Upcoming innovations</h3>
              <p className="mt-2 text-mist">Want early access to new EXO products or to co-build one with us? Join the waitlist and we&apos;ll keep you posted.</p>
            </div>
            <ButtonLink href="/contact">Join the waitlist</ButtonLink>
          </div>
        </Reveal>
      </section>

      <CTASection title="Have a product idea?" highlight="Let's build it." />
    </>
  );
}
