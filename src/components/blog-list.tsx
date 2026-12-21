"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";

const CATEGORIES = ["All", "Research", "Product", "Engineering"] as const;

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-y border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or author..."
            aria-label="Search articles"
            className="h-10 w-full rounded-md border border-white/15 bg-[#090a0c] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "border-white bg-white text-[#090a0c]"
                  : "border-white/12 bg-transparent text-zinc-400 hover:bg-white/8 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="divide-y divide-white/10 border-b border-white/10">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid gap-4 py-9 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-baseline"
            >
              <div className="text-[13px] text-[#8d8d96] md:col-span-3">
                <span className="text-zinc-300">{post.category}</span>
                <span className="mx-2 text-zinc-600">&middot;</span>
                <span>{post.date}</span>
              </div>
              <div className="md:col-span-7">
                <h2 className="text-2xl font-medium leading-snug tracking-[-0.02em] text-white group-hover:underline group-hover:decoration-white/40 group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#9c9ca5]">
                  {post.excerpt}
                </p>
              </div>
              <div className="text-[13px] text-[#9c9ca5] md:col-span-2 md:text-right">
                <span className="inline-flex items-center gap-1 group-hover:text-white">
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-white/12 bg-[#0f1115] px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-white">No matching articles</h2>
          <p className="mt-2 text-sm text-zinc-400">
            No published notes match your current search or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-5 cursor-pointer rounded-md border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
