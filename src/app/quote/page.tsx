import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileCheck2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/Shared";
import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { Reveal } from "@/components/effects/Reveal";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a custom project quote from Exor-Innovation. Tell us what you need and get a tailored estimate within 24 hours.",
  alternates: { canonical: "/quote" },
};

async function Wizard({ searchParams }: { searchParams: PageProps<"/quote">["searchParams"] }) {
  const sp = await searchParams;
  const pre = typeof sp.service === "string" && services.some((s) => s.title === sp.service) ? sp.service : undefined;
  return <QuoteWizard preselect={pre} />;
}

export default function QuotePage({ searchParams }: PageProps<"/quote">) {
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us about your" highlight="project." text="Three quick steps. A tailored proposal in your inbox — usually within 24 hours." />
      <section className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_300px]">
        <Reveal>
          <div className="glass-strong rounded-[28px] p-6 sm:p-10">
            <Suspense fallback={<QuoteWizard />}>
              <Wizard searchParams={searchParams} />
            </Suspense>
          </div>
        </Reveal>
        <aside className="space-y-4">
          {[
            { Icon: Clock, t: "Fast response", d: "Detailed estimate within 24 hours on business days." },
            { Icon: ShieldCheck, t: "NDA on request", d: "Your idea stays confidential — we're happy to sign an NDA." },
            { Icon: FileCheck2, t: "No obligation", d: "Free consultation and proposal. Decide at your own pace." },
          ].map(({ Icon: I, t, d }, k) => (
            <Reveal key={t} delay={0.1 + k * 0.08}>
              <div className="glass rounded-2xl p-5">
                <I className="h-6 w-6 text-cyan-electric" />
                <p className="mt-3 font-semibold">{t}</p>
                <p className="mt-1 text-sm text-mist">{d}</p>
              </div>
            </Reveal>
          ))}
        </aside>
      </section>
    </>
  );
}
