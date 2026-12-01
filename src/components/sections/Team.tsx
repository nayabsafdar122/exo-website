import Image from "next/image";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { LinkedInIcon } from "@/components/ui/icons";
import { team } from "@/lib/data/content";

/** Leadership (CEO + Co-Founder) featured large, then the rest of the team. */
export function TeamShowcase({ heading = true }: { heading?: boolean }) {
  const leaders = team.filter((m) => m.featured);
  const members = team.filter((m) => !m.featured);
  return (
    <section className="container-x py-20">
      {heading && (
        <SectionHeading eyebrow="Leadership" title="Meet the people behind" highlight="EXO" text="A young, driven team of engineers, designers and AI specialists led by our founders." />
      )}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {leaders.map((m, k) => (
          <Reveal key={m.role} delay={k * 0.1}>
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800">
              <div className="relative aspect-[4/4.4] overflow-hidden">
                <Image
                  src={m.photo}
                  alt={m.name || m.role}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute top-5 left-5 rounded-lg bg-cyan-electric px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
                  {k === 0 ? "Founder & CEO" : "Co-Founder"}
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                <div>
                  {m.name && <h3 className="font-display text-2xl font-bold">{m.name}</h3>}
                  <p className={m.name ? "mt-1 font-semibold text-cyan-soft" : "font-display text-2xl font-bold"}>{m.role}</p>
                  <p className="mt-2 max-w-sm text-sm text-white/75">{m.bio}</p>
                </div>
                <a
                  href={m.linkedin}
                  aria-label="LinkedIn profile"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-white backdrop-blur transition hover:bg-cyan-electric"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Stagger className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-5">
        {members.map((m, k) => (
          <StaggerItem
            key={m.photo}
            className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.84rem)] lg:w-[calc(25%-0.94rem)]"
          >
            <div
              className={`group relative h-full overflow-hidden rounded-2xl border bg-ink-800 ${
                m.lead ? "border-cyan-electric/60 shadow-[0_0_40px_-12px_rgba(229,36,47,0.6)]" : "border-white/10"
              }`}
            >
              <div className="relative aspect-[3/3.6] overflow-hidden">
                <Image
                  src={m.photo}
                  alt={m.name || `EXO ${m.role} ${k + 1}`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 31vw, 48vw"
                  className={`object-cover object-top transition duration-700 group-hover:scale-105 ${
                    m.lead ? "" : "grayscale group-hover:grayscale-0"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                {m.lead && (
                  <div className="btn-grad absolute top-3 left-3 rounded-md px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase sm:text-xs">
                    Team Lead
                  </div>
                )}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                {m.name && <p className="font-display font-semibold">{m.name}</p>}
                <p className={m.lead ? "text-sm font-semibold text-white" : "text-sm text-cyan-soft"}>{m.role}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
