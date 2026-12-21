import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedPosts } from "@/lib/db";
import { SITE } from "@/lib/site-config";
import { RequestBriefingButton } from "@/components/home-cta";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getPublishedPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE.url}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getPublishedPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All research &amp; notes</span>
      </Link>

      <header className="mt-8 border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          <span>{post.category}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">{post.excerpt}</p>
        <p className="mt-4 text-xs text-zinc-500">By {post.author}</p>
      </header>

      <div className="mt-10 space-y-6 text-base leading-[1.78] text-zinc-300">
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {post.sampleNote && (
        <p className="mt-10 rounded-md border border-white/10 bg-[#0f1115] px-4 py-3 font-mono text-[11px] text-zinc-400">
          {post.sampleNote}
        </p>
      )}

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-white/12 bg-[#0f1115] p-7 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Evaluating an AI system for production?
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Schedule an executive briefing on Bayora AI assurance.
          </p>
        </div>
        <RequestBriefingButton label="Request briefing" variant="gold" />
      </div>
      </article>
    </div>
  );
}
