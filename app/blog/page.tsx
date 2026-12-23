import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getPosts } from "@/lib/blog";
import Writing from "@/components/Writing";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thevindu Fernando on building software: project write-ups, machine learning experiments, open source and what went wrong along the way.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <Navbar />
    <main className="mx-auto max-w-4xl px-6 pt-28 pb-6">
      <header className="mb-12">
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
    </main>
      <Writing />
      <Footer />
    </>
  );
}
