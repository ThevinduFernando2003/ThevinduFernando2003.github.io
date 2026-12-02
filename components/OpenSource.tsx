"use client";

import { motion } from "framer-motion";
import { GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "@/data/projects";

export default function OpenSource() {
  const all = contributions.flatMap((c) => c.prs);
  const merged = all.filter((p) => p.state === "merged").length;

  return (
    <section id="open-source" className="relative py-24 md:py-32 bg-bg-elevated">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Open Source</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Contributions upstream
        </h2>
        <p className="text-text-muted mb-10 max-w-2xl">
          Pull requests to projects maintained by other people — {merged} merged
          and {all.length - merged} in review across {contributions.length} repositories.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contributions.map((c, i) => (
            <motion.article
              key={c.repo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.2) }}
              className="border border-border bg-bg-surface p-6"
            >
              <a
                href={c.repoUrl}
                target="_blank"
                rel="noopener"
                className="font-[family-name:var(--font-display)] text-lg font-semibold hover:text-accent transition-colors"
              >
                {c.repo}
              </a>
              <p className="mt-1 text-sm text-text-dim">{c.about}</p>
              <ul className="mt-4 space-y-2.5">
                {c.prs.map((pr) => (
                  <li key={pr.url} className="flex gap-2.5 text-sm">
                    {pr.state === "merged" ? (
                      <GitMerge size={16} className="shrink-0 mt-0.5 text-violet-400" aria-label="Merged" />
                    ) : (
                      <GitPullRequest size={16} className="shrink-0 mt-0.5 text-emerald-400" aria-label="Open" />
                    )}
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener"
                      className="text-text-muted hover:text-accent transition-colors leading-snug"
                    >
                      {pr.title}
                      <span className="ml-1.5 text-text-dim">#{pr.url.split("/").pop()}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
