import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CTASection, PageHero, PostCard } from "@/components/sections/Shared";
import { Reveal } from "@/components/effects/Reveal";
import { getPost, posts } from "@/lib/data/posts";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.legalName },
    publisher: { "@type": "Organization", name: site.legalName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={post.category} title={post.title} text={`${formatDate(post.date)} · ${post.readMins} min read · ${post.author}`} />
      <article className="container-x py-8">
        <Reveal>
          <div className="relative mx-auto mb-8 aspect-[16/8] max-w-4xl overflow-hidden rounded-[28px] border border-white/10">
            <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </Reveal>
        <Reveal>
          <div className="glass prose-exo mx-auto max-w-3xl rounded-[28px] p-7 sm:p-12">
            <p className="!text-lg !text-white/90">{post.excerpt}</p>
            {post.body.map((b, i) => {
              if (b.type === "ul")
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              const Tag = b.type;
              return <Tag key={i}>{b.text}</Tag>;
            })}
          </div>
        </Reveal>
        <div className="mx-auto mt-8 max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-mist hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>
        </div>
      </article>
      <section className="container-x py-12">
        <h2 className="font-display text-2xl font-bold">Keep reading</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {more.slice(0, 2).map((p, i) => (
            <PostCard key={p.slug} post={p} i={i + 1} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
