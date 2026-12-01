"use client";

import { motion } from "framer-motion";
import { Github, Users } from "lucide-react";
import { organizations } from "@/data/projects";

export default function Organizations() {
  return (
    <section id="teams" className="relative py-24 md:py-32 bg-bg-elevated">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Team Builds</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Organizations I build with
        </h2>
        <p className="text-text-muted mb-14 max-w-2xl">
          Hackathon and university teams, each with its own GitHub organization.
          What we built, and the part I played.
        </p>

        <div className="space-y-16">
          {organizations.map((o, i) => (
            <motion.article
              key={o.name}
              id={`org-${o.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                {o.cover ? (
                  <div className="relative aspect-[16/10] overflow-hidden border border-border bg-bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={o.cover}
                      alt={`${o.name} — screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                ) : null}
                {o.screenshots.length > 1 && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {o.screenshots.slice(1).map((s) => (
                      <figure key={s.src} className="border border-border bg-bg-surface">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={s.src}
                            alt={`${o.name} — ${s.caption}`}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover object-top"
                          />
                        </div>
                        <figcaption className="px-3 py-2 text-xs text-text-dim">{s.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-widest text-accent">{o.event}</p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
                  {o.name}
                </h3>
                <p className="mt-4 text-text-muted leading-relaxed">{o.summary}</p>
                <h4 className="mt-6 text-xs uppercase tracking-widest text-text-dim">What we built</h4>
                <ul className="mt-3 space-y-2 text-sm text-text-muted list-disc pl-5">
                  {o.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-text-muted flex gap-2">
                  <Users size={16} className="text-accent shrink-0 mt-0.5" aria-hidden />
                  <span>
                    <span className="text-text">My role: </span>
                    {o.myRole}
                  </span>
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {o.stack.map((t) => (
                    <span key={t} className="text-xs border border-border px-2.5 py-1 text-text-dim">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-5 text-sm">
                  <a href={o.github} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent">
                    <Github size={15} /> Organization
                  </a>
                  {o.repo && (
                    <a href={o.repo} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent">
                      <Github size={15} /> Main repository
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
