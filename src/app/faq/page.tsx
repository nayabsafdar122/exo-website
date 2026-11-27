import type { Metadata } from "next";
import { Bot } from "lucide-react";
import { CTASection, PageHero } from "@/components/sections/Shared";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/effects/Reveal";
import { OpenChatButton } from "@/components/chat/OpenChatButton";
import { faqs } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Exor-Innovation's services, pricing, timelines, NDAs, support and internships.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow="FAQ" title="Frequently asked" highlight="questions." text="Everything you need to know about working with EXO." />
      <section className="container-x max-w-4xl py-8">
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
        <Reveal className="mt-10">
          <div className="glass flex flex-col items-center gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left">
            <Bot className="h-9 w-9 text-cyan-electric" />
            <p className="flex-1 text-mist">Still have questions? Our AI assistant can answer instantly — or connect you with the team.</p>
            <OpenChatButton className="rounded-full bg-cyan-electric px-6 py-2.5 text-sm font-bold text-ink-950 transition hover:-translate-y-0.5">
              Ask the assistant
            </OpenChatButton>
          </div>
        </Reveal>
      </section>
      <CTASection />
    </>
  );
}
