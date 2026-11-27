import type { Metadata } from "next";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { SectionHeading } from "@/components/effects/Reveal";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description: "Projects, case studies, product demonstrations and technology experiments by Exor-Innovation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work that"
        highlight="speaks for itself."
        text="Case studies, product demonstrations and technology experiments — problems solved and results achieved."
      />
      <section className="container-x py-12">
        <SectionHeading eyebrow="Live projects" title="Delivered &" highlight="running today" />
        <div className="mt-12">
          <WorkGrid />
        </div>
      </section>
      <section className="container-x py-12">
        <SectionHeading eyebrow="Case studies" title="Solutions we" highlight="design & deliver" />
        <div className="mt-10" />
        <PortfolioGrid />
      </section>
      <section className="container-x py-20">
        <SectionHeading eyebrow="Testimonials" title="Client" highlight="feedback" />
        <div className="mt-12">
          <Testimonials />
        </div>
      </section>
      <CTASection title="Your project could be" highlight="next." />
    </>
  );
}
