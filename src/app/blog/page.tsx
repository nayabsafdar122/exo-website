import type { Metadata } from "next";
import { CTASection, PageHero, PostCard } from "@/components/sections/Shared";
import { Reveal, Stagger, StaggerItem } from "@/components/effects/Reveal";
import { posts } from "@/lib/data/posts";

export const metadata: Metadata = {
  title: "Insights & Blog",
  description: "Tech articles, company updates and industry trends from the Exor-Innovation team — AI, web development, automation and more.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Ideas, guides &" highlight="industry trends." text="Practical thinking on AI, software and digital transformation from the EXO team." />
      <section className="container-x py-12">
        <Reveal>
          <PostCard post={posts[0]} large />
        </Reveal>
        <Stagger className="mt-8 grid gap-6 md:grid-cols-2">
          {posts.slice(1).map((p, i) => (
            <StaggerItem key={p.slug}>
              <PostCard post={p} i={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <CTASection title="Have a challenge" highlight="worth solving?" />
    </>
  );
}
