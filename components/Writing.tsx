"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, X } from "lucide-react";
import posts from "@/data/medium.json";

type Post = (typeof posts)[number];

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Reader({ post, onClose }: { post: Post; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-bg/90 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <article
        className="relative mx-auto my-10 max-w-3xl border border-border bg-bg-elevated px-5 py-10 sm:px-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story"
          className="absolute right-4 top-4 text-text-muted hover:text-accent"
        >
          <X size={22} />
        </button>
        <p className="text-xs uppercase tracking-widest text-accent">
          {fmt(post.date)} · {post.minutes} min read
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold leading-tight">
          {post.title}
        </h2>
        <a
          href={post.link}
          target="_blank"
          rel="noopener"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent"
        >
          <ExternalLink size={14} /> Read on Medium
        </a>
        {/* Content is reduced to an allow-list of tags at build time (scripts/fetch-medium.mjs). */}
        <div className="medium-prose mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="mt-10 border-t border-border pt-6">
          <a
            href={post.link}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 bg-accent text-bg px-5 py-2.5 text-sm font-medium"
          >
            Clap or comment on Medium <ExternalLink size={14} />
          </a>
        </div>
      </article>
    </div>
  );
}

export default function Writing() {
  const [open, setOpen] = useState<Post | null>(null);
  if (!posts.length) return null;

  return (
    <section id="writing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Writing</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Stories on Medium
        </h2>
        <p className="text-text-muted mb-12 max-w-2xl">
          On research, hackathons, learning DSA and a life in the pool. Read them
          here, or on{" "}
          <a
            href="https://medium.com/@thevindufernando0315"
            target="_blank"
            rel="noopener"
            className="text-accent hover:underline"
          >
            Medium
          </a>
          . Project write-ups are on{" "}
          <Link href="/blog/" className="text-accent hover:underline">
            my blog
          </Link>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.2) }}
              className="group flex flex-col border border-border bg-bg-surface overflow-hidden hover:border-accent/50 transition-colors"
            >
              {p.cover && (
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.cover}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] uppercase tracking-widest text-text-dim">
                  {fmt(p.date)} · {p.minutes} min read
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-text-muted leading-relaxed flex-1">{p.excerpt}</p>
                <div className="mt-5 flex items-center gap-5 border-t border-border pt-4 text-sm">
                  <button
                    type="button"
                    onClick={() => setOpen(p)}
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    <BookOpen size={15} /> Read here
                  </button>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent"
                  >
                    <ExternalLink size={14} /> Medium
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      {open && <Reader post={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
