import Link from "next/link";
import { ArrowUpRight, Check, GraduationCap, Rocket, Users } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { CTASection, OrbitVisual, PostCard, ServicesGrid, SmarterBand, StatsBar, TechMarquee } from "@/components/sections/Shared";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { DeliveryPath } from "@/components/sections/DeliveryPath";
import { PortfolioDeck } from "@/components/sections/PortfolioDeck";
import { IndustryTabs } from "@/components/sections/IndustryTabs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Constellation } from "@/components/effects/Constellation";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { faqs, internshipProgram } from "@/lib/data/content";
import { posts } from "@/lib/data/posts";

const principles = [
  "AI-first engineering in every product we ship",
  "Transparent sprints, pricing and communication",
  "Security and quality built in from day one",
  "Long-term partnership after launch",
  "Global standards, competitive delivery",
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <TechMarquee />

      {/* ── About intro ── */}
      <section className="container-x grid items-center gap-16 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Who we are"
            title="More than a software house —"
            highlight="an innovation company."
            text="Exor-Innovation (EXO) combines AI research, product engineering and design under one roof. We help startups and enterprises turn bold ideas into intelligent digital products — and we build our own products too."
          />
          <Stagger className="mt-8 space-y-3">
            {principles.map((p) => (
              <StaggerItem key={p}>
                <div className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-electric/15 text-cyan-electric">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-white/90">{p}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/about">Discover EXO</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <OrbitVisual />
        </Reveal>
      </section>

      {/* ── Services ── */}
      <section className="container-x py-20">
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end technology"
          highlight="services"
          text="Six specialised practices, one accountable team — from strategy and design to engineering, launch and growth."
        />
        <div className="mt-14">
          <ServicesGrid />
        </div>
        <Reveal className="mt-10 text-center">
          <ButtonLink href="/services" variant="outline">View All Services</ButtonLink>
        </Reveal>
      </section>

      <SmarterBand />

      {/* ── Products ── */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="Products & Innovation"
          title="Our own"
          highlight="products"
          text="Beyond client work, our R&D lab builds products that solve real problems for businesses and their customers."
        />
        <Reveal className="mt-14">
          <ProductShowcase />
        </Reveal>
      </section>

      {/* ── Delivery framework ── */}
      <section className="container-x py-20">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="How we work"
            title="Our agile delivery"
            highlight="framework"
            text="A proven three-stage process that keeps you in control, de-risks delivery and gets real value into users' hands quickly."
          />
          <Reveal>
            <ButtonLink href="/quote">Start your project</ButtonLink>
          </Reveal>
        </div>
        <DeliveryPath />
      </section>

      {/* ── Portfolio deck ── */}
      <section className="container-x pt-20">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Solutions we design &"
          highlight="deliver"
          text="Explore the kind of solutions we design and deliver across industries."
        />
        <div className="mt-6">
          <PortfolioDeck />
        </div>
        <Reveal className="mt-4 mb-10 text-center">
          <ButtonLink href="/portfolio" variant="outline">Explore Our Work</ButtonLink>
        </Reveal>
      </section>

      {/* ── Industries ── */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="Industries" title="Solutions across every" highlight="major sector" />
        <div className="mt-14">
          <IndustryTabs />
        </div>
      </section>

      {/* ── Global reach ── */}
      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Global reach"
          title="Built in Pakistan."
          highlight="Delivered worldwide."
          text="We partner with businesses across five markets, collaborating across time zones with clear communication and overlapping hours."
        />
        <div className="mt-14">
          <Constellation />
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="Testimonials" title="What our clients" highlight="say" />
        <div className="mt-14">
          <Testimonials />
        </div>
      </section>

      {/* ── Careers band ── */}
      <section className="container-x py-20">
        <Reveal>
          <div className="glass relative grid gap-10 overflow-hidden rounded-[32px] p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div aria-hidden className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-cyan-electric/20 blur-3xl" />
            <div className="relative">
              <span className="eyebrow">
                <GraduationCap className="h-3.5 w-3.5" /> Careers & Internships
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-5xl">
                Launch your career <span className="text-gradient">with EXO.</span>
              </h2>
              <p className="mt-4 text-mist">
                We&apos;re building a team of curious engineers, designers and AI enthusiasts. Join a full-time role or our hands-on
                internship programme and work on real products from day one.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/careers">View Open Roles</ButtonLink>
                <ButtonLink href="/careers#internships" variant="outline">Internship Program</ButtonLink>
              </div>
            </div>
            <div className="relative grid gap-3 sm:grid-cols-2">
              {internshipProgram.map((x, k) => {
                const Ico = [Rocket, Users, GraduationCap, ArrowUpRight][k];
                return (
                  <div key={x.title} className="rounded-2xl border border-white/10 bg-ink-950/40 p-5 transition hover:border-cyan-electric/40">
                    <Ico className="h-6 w-6 text-cyan-electric" />
                    <p className="mt-3 font-semibold">{x.title}</p>
                    <p className="mt-1 text-sm text-mist">{x.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Insights ── */}
      <section className="container-x py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading align="left" eyebrow="Insights" title="Latest from the" highlight="EXO blog" />
          <Reveal>
            <Link href="/blog" className="group inline-flex items-center gap-2 font-semibold text-cyan-electric">
              All articles <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <StaggerItem key={p.slug}>
              <PostCard post={p} i={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── FAQ ── */}
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions?"
            highlight="Answers."
            text="Can't find what you're looking for? Ask our AI assistant or get in touch with the team."
          />
          <Reveal className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/faq" variant="outline">All FAQs</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <Accordion items={faqs.slice(0, 5)} />
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
