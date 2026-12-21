import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { BLOG_POSTS } from "@/lib/blog-data";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Research & Blog",
  description: `Analysis, safety research, and engineering notes from the ${SITE.name} team on AI security and trustworthy systems.`,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Research & Blog | ${SITE.name}`,
    description: `AI security research and engineering notes from ${SITE.name}.`,
    url: `${SITE.url}/blog`,
  },
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          {SITE.name} / Research &amp; Blog
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
          Insights, Research &amp; Perspectives.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Technical notes on adversarial evaluation, AI governance alignment, open-source
          security tooling, and enterprise deployment readiness.
        </p>
      </div>

      <div className="mt-12">
        <BlogList posts={BLOG_POSTS} />
      </div>
    </section>
  );
}
