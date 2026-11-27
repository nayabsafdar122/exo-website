import type { Metadata } from "next";
import { CTASection, PageHero, ServicesGrid, SmarterBand } from "@/components/sections/Shared";
import { DeliveryPath } from "@/components/sections/DeliveryPath";
import { IndustryTabs } from "@/components/sections/IndustryTabs";
import { SectionHeading } from "@/components/effects/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI & machine learning, web development, mobile apps, FinTech & security, business process automation and UI/UX design — end-to-end technology services by Exor-Innovation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Technology services that"
        highlight="move you forward."
        text="From intelligent AI systems to beautiful apps and automated operations — everything you need to build, launch and scale."
      >
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/quote">Get a Quote</ButtonLink>
          <ButtonLink href="/book-meeting" variant="outline">Book a Consultation</ButtonLink>
        </div>
      </PageHero>
      <section className="container-x py-16">
        <ServicesGrid />
      </section>
      <SmarterBand />
      <section className="container-x py-20">
        <SectionHeading eyebrow="Process" title="How we" highlight="deliver" />
        <div className="mt-16">
          <DeliveryPath />
        </div>
      </section>
      <section className="container-x py-20">
        <SectionHeading eyebrow="Industries" title="Industries we" highlight="serve" />
        <div className="mt-14">
          <IndustryTabs />
        </div>
      </section>
      <CTASection />
    </>
  );
}
