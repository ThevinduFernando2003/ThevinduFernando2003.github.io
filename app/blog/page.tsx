import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import stories from "@/data/medium.json";
import { formatDate, getPosts } from "@/lib/blog";
import VisitCounter from "@/components/VisitCounter";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thevindu Fernando on building software: project write-ups, machine learning experiments, open source and what went wrong along the way.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent">
        <ArrowLeft size={15} /> Back to portfolio
      </Link>
      <header className="mt-8 mb-12">
        <p className="text-sm uppercase tracking-[0.25em] text-accent">Writing</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold md:text-5xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-text-muted">
          How I built things, why I made the choices I did, and what broke on the way.
        </p>
      </header>

      {posts.length > 0 && (
        <ul className="mb-16 space-y-5">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}/`}
                className="group block border border-border bg-bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <p className="text-xs uppercase tracking-widest text-text-dim">
                  {p.draft && <span className="mr-2 text-accent">Draft</span>}
                  {p.minutes} min read
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug group-hover:text-accent">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.description}</p>
                <p className="mt-4 text-xs text-text-dim">{p.tags.join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {stories.length > 0 && (
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">Earlier stories on Medium</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {stories.map((s) => (
              <li key={s.id}>
                <a href={s.link} target="_blank" rel="noopener" className="group flex items-start justify-between gap-4 py-4">
                  <span>
                    <span className="block text-text group-hover:text-accent">{s.title}</span>
                    <span className="text-xs text-text-dim">
                      {formatDate(s.date)} · {s.minutes} min read
                    </span>
                  </span>
                  <ExternalLink size={15} className="mt-1 shrink-0 text-text-dim" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <VisitCounter className="mt-16 justify-center" />
    </main>
  );
}
