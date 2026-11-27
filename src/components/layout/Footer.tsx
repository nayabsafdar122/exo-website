import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Year } from "@/components/ui/Year";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/layout/Navbar";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { site } from "@/lib/site";
import { services } from "@/lib/data/services";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Products & Innovation", href: "/products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers & Internships", href: "/careers" },
  { label: "Insights", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];
const engage = [
  { label: "Contact Us", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
  { label: "Book a Meeting", href: "/book-meeting" },
  { label: "Partnerships", href: `mailto:${site.emails.partnerships}` },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-cyan-electric/10 bg-ink-950/70">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-electric/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-cyan-electric/10 blur-3xl" />

      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{site.brandStatement}</p>
          <ul className="mt-6 space-y-3 text-sm text-mist">
            <li>
              <a href={`mailto:${site.emails.info}`} className="flex items-center gap-3 hover:text-cyan-electric">
                <Mail className="h-4 w-4 text-cyan-electric" /> {site.emails.info}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp.link}`} className="flex items-center gap-3 hover:text-cyan-electric">
                <WhatsAppIcon className="h-4 w-4 text-cyan-electric" /> {site.whatsapp.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-cyan-electric" /> {site.address ?? `${site.hq} · Serving clients worldwide`}
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-cyan-electric" /> {site.workingHours}
            </li>
          </ul>
          <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Follow us</p>
          <SocialLinks brand className="mt-3" />
        </div>

        <FooterCol title="Services" links={services.map((s) => ({ label: s.title.replace(" & Machine Learning", " & ML"), href: `/services/${s.slug}` }))} className="lg:col-span-3" />
        <FooterCol title="Company" links={company} className="lg:col-span-2" />
        <div className="lg:col-span-3">
          <FooterCol title="Work with us" links={engage} />
          <div className="mt-8">
            <h4 className="font-display text-sm font-semibold tracking-wider text-white uppercase">Newsletter</h4>
            <p className="mt-2 text-sm text-mist">Tech insights & EXO updates. No spam.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist-dim sm:flex-row">
          <p>© <Year /> {site.legalName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cyan-electric">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cyan-electric">Terms & Conditions</Link>
            <Link href="/sitemap.xml" className="hover:text-cyan-electric">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h4 className="font-display text-sm font-semibold tracking-wider text-white uppercase">{title}</h4>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="group inline-flex items-center gap-2 text-sm text-mist transition hover:text-white">
              <span className="h-px w-0 bg-cyan-electric transition-all duration-300 group-hover:w-3" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
