import type { Metadata } from "next";
import { BookOpen, Coffee, Globe2, GraduationCap, HeartHandshake, Laptop, Megaphone, Rocket } from "lucide-react";
import { PageHero } from "@/components/sections/Shared";
import { JobBoard } from "@/components/sections/JobBoard";
import { Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { internshipProgram } from "@/lib/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers & Internships",
  description: "Join Exor-Innovation. Explore job vacancies and our hands-on internship programme in AI, web development and design.",
  alternates: { canonical: "/careers" },
};

const perks = [
  { Icon: Laptop, title: "Remote-friendly", text: "Work from anywhere with flexible hours." },
  { Icon: Rocket, title: "Real impact", text: "Ship products used by real clients worldwide." },
  { Icon: BookOpen, title: "Learning budget", text: "Courses, certifications and conference time." },
  { Icon: HeartHandshake, title: "Supportive culture", text: "Mentorship, respect and work-life balance." },
  { Icon: Globe2, title: "Global clients", text: "Collaborate with teams in 5 markets." },
  { Icon: Coffee, title: "Growth path", text: "Clear career levels and regular reviews." },
];

const steps = ["Apply online", "Screening call", "Skills task / interview", "Offer & onboarding"];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at EXO"
        title="Build the future"
        highlight="with us."
        text="We're looking for curious, driven people who want to grow fast and build technology that matters."
      >
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="#openings">View Openings</ButtonLink>
          <ButtonLink href="#internships" variant="outline">Internship Program</ButtonLink>
        </div>
      </PageHero>

      <section className="container-x py-12">
        <SectionHeading eyebrow="Why EXO" title="Life at" highlight="Exor-Innovation" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map(({ Icon: I, title, text }) => (
            <StaggerItem key={title}>
              <SpotlightCard className="h-full p-7">
                <I className="h-8 w-8 text-cyan-electric" />
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm text-mist">{text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section id="internships" className="container-x scroll-mt-28 py-16">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[32px] p-8 sm:p-12">
            <div aria-hidden className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-cyan-electric/15 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2">
              <div>
                <span className="eyebrow"><GraduationCap className="h-3.5 w-3.5" /> Internship Program</span>
                <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                  Learn by building <span className="text-gradient">real products.</span>
                </h2>
                <p className="mt-4 text-mist">
                  Our 3-month remote programme is designed for students and fresh graduates in AI, web development and UI/UX. You&apos;ll
                  work alongside senior engineers on live projects and graduate with real experience in your portfolio.
                </p>
                <div className="mt-8">
                  <h3 className="text-sm font-semibold tracking-wider text-white/80 uppercase">Hiring process</h3>
                  <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                    {steps.map((s, k) => (
                      <li key={s} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/40 p-3 text-sm">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-electric font-bold text-white">{k + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {internshipProgram.map((x) => (
                  <div key={x.title} className="rounded-2xl border border-cyan-electric/15 bg-teal-glass/50 p-6">
                    <p className="font-display text-lg font-bold text-cyan-soft">{x.title}</p>
                    <p className="mt-2 text-sm text-white/80">{x.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-16">
        <SectionHeading align="left" eyebrow="Open positions" title="Current" highlight="opportunities" text={`Don't see a perfect fit? Send a general application or email ${site.emails.careers}.`} />
        <div className="mt-10">
          <JobBoard />
        </div>
      </section>

      <section className="container-x py-12">
        <Reveal>
          <div className="glass flex flex-col items-center gap-5 rounded-3xl p-8 text-center sm:flex-row sm:text-left">
            <Megaphone className="h-10 w-10 shrink-0 text-cyan-electric" />
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold">Career announcements</h3>
              <p className="mt-1 text-sm text-mist">Follow EXO on Instagram, Facebook and TikTok for new openings, internship intakes and events.</p>
            </div>
            <ButtonLink href={site.social.instagram} external variant="outline">Follow on Instagram</ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
