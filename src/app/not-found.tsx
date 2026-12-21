import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-5 pb-24 pt-28 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
        Error / 404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
        The resource you requested does not exist or has been moved. Return to the main
        DomAiynLabs platform overview or explore our research notes.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
        >
          <span>Research &amp; Blog</span>
        </Link>
      </div>
      </section>
    </div>
  );
}
