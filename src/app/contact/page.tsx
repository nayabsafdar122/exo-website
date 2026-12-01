import type { Metadata } from "next";
import Link from "next/link";
import { Bot, CalendarDays, Clock, Handshake, Mail, MapPin, Users } from "lucide-react";
import { PageHero } from "@/components/sections/Shared";
import { ContactForm } from "@/components/forms/Forms";
import { Reveal } from "@/components/effects/Reveal";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/layout/Navbar";
import { OpenChatButton } from "@/components/chat/OpenChatButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.legalName}. Email, WhatsApp, LinkedIn or send a business inquiry — we reply within 24 hours.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { Icon: Mail, label: "General inquiries", value: site.emails.info, href: `mailto:${site.emails.info}` },
  { Icon: Users, label: "Careers", value: site.emails.careers, href: `mailto:${site.emails.careers}` },
  { Icon: Handshake, label: "Partnerships", value: site.emails.partnerships, href: `mailto:${site.emails.partnerships}` },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsapp.display, href: `https://wa.me/${site.whatsapp.link}` },
  { Icon: FacebookIcon, label: "Facebook", value: "Exor-Innovation", href: site.social.facebook },
  { Icon: InstagramIcon, label: "Instagram", value: "@exorinnovation", href: site.social.instagram },
  { Icon: TikTokIcon, label: "TikTok", value: "@exorinnovation", href: site.social.tiktok },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's start a" highlight="conversation." text="Tell us about your project, partnership idea or question. Our team replies within one business day." />

      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="min-w-0 space-y-4">
          {channels.map(({ Icon: I, label, value, href }, k) => (
            <Reveal key={label} delay={k * 0.05}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-cyan-electric/40"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan-electric/10 text-cyan-electric transition group-hover:bg-cyan-electric group-hover:text-white">
                  <I className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-mist">{label}</span>
                  <span className="block font-semibold [overflow-wrap:anywhere]">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal>
            <div className="glass space-y-3 rounded-2xl p-5 text-sm text-mist">
              <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-cyan-electric" /> {site.address ?? `${site.hq} — office address coming soon`}</p>
              <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-cyan-electric" /> {site.workingHours}</p>
              <SocialLinks brand className="pt-2" />
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/book-meeting" className="glass flex flex-col items-center gap-2 rounded-2xl p-5 text-center text-sm font-semibold transition hover:border-cyan-electric/40">
                <CalendarDays className="h-6 w-6 text-cyan-electric" /> Book a meeting
              </Link>
              <OpenChatButton className="glass flex flex-col items-center gap-2 rounded-2xl p-5 text-center text-sm font-semibold transition hover:border-cyan-electric/40">
                <Bot className="h-6 w-6 text-cyan-electric" /> Ask AI assistant
              </OpenChatButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="glass-strong rounded-[28px] p-6 sm:p-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Send us a message</h2>
            <p className="mt-2 text-mist">Fields marked * are required.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
