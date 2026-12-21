import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { getPublishedPosts } from "@/lib/db";
import { BlogList } from "@/components/blog-list";

export const dynamic = "force-dynamic";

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

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-28 sm:px-10 sm:pt-32">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#e6cf98]">Research &amp; Blog</p>
          <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Insights, Research &amp; Perspectives.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-emerald-100/75">
            Technical notes on adversarial evaluation, governance alignment, and
            production AI security.
          </p>
        </div>

        <div className="mt-12">
          <BlogList posts={posts} />
        </div>
      </section>
    </div>
  );
}
