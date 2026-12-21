import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { mutateStore, readStore } from "@/lib/db";
import type { BlogPost } from "@/lib/blog-data";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ posts: store.posts });
}

export async function POST(req: Request) {
  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  let body: Partial<BlogPost> & { bodyText?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = (body.title ?? "").trim();
  const excerpt = (body.excerpt ?? "").trim();
  const category = body.category ?? "Research";
  const author = (body.author ?? "DomAiynLabs Research").trim();
  const paragraphs = (body.bodyText ?? "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (title.length < 5) {
    return NextResponse.json({ error: "Title must be at least 5 characters." }, { status: 400 });
  }
  if (excerpt.length < 10) {
    return NextResponse.json({ error: "Excerpt must be at least 10 characters." }, { status: 400 });
  }
  if (paragraphs.length === 0) {
    return NextResponse.json({ error: "Article content is required." }, { status: 400 });
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);

  const wordCount = paragraphs.join(" ").split(/\s+/).length;
  const readMinutes = Math.max(1, Math.round(wordCount / 180));

  const post: BlogPost = {
    slug: `${slug}-${Date.now().toString(36).slice(-4)}`,
    title,
    excerpt,
    category:
      category === "Product" || category === "Engineering" ? category : "Research",
    date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    readTime: `${readMinutes} min read`,
    author,
    content: paragraphs,
  };

  await mutateStore((store) => {
    store.posts.unshift(post);
  });

  return NextResponse.json({ ok: true, post }, { status: 201 });
}

export async function DELETE(req: Request) {
  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug query parameter." }, { status: 400 });
  }

  const deleted = await mutateStore((store) => {
    const before = store.posts.length;
    store.posts = store.posts.filter((p) => p.slug !== slug);
    return store.posts.length < before;
  });

  if (!deleted) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, slug });
}
