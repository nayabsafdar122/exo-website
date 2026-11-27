import type { Metadata } from "next";
import { PageHero } from "@/components/sections/Shared";
import { MeetingScheduler } from "@/components/forms/MeetingScheduler";
import { Reveal } from "@/components/effects/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Meeting",
  description: "Schedule a free discovery call or project consultation with the Exor-Innovation team, in your own time zone.",
  alternates: { canonical: "/book-meeting" },
};

export default function BookMeetingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a meeting"
        title="Let's talk about your"
        highlight="goals."
        text="Pick a time that works for you — slots are shown in your local time zone. Free, no obligation."
      />
      <section className="container-x py-8">
        <Reveal>
          <div className="glass-strong rounded-[28px] p-6 sm:p-10">
            {site.schedulingUrl ? (
              <iframe src={site.schedulingUrl} title="Schedule a meeting" className="h-[720px] w-full rounded-2xl bg-white" />
            ) : (
              <MeetingScheduler />
            )}
          </div>
        </Reveal>
      </section>
    </>
  );
}
