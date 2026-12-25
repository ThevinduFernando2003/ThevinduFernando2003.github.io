"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, FileText, Github, Globe, MousePointerClick } from "lucide-react";
import {
  featuredProjects,
  liveProjects,
  moreProjects,
  toolProjects,
  shotsFor,
  type Project,
} from "@/data/projects";
import { demoSlugs } from "@/data/demos";
import ProjectGallery from "./ProjectGallery";

function Links({ p }: { p: Project }) {
  const cls =
    "inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-colors";
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener" className={`${cls} text-accent`}>
          <Globe size={15} /> Live site
        </a>
      )}
      {demoSlugs.has(p.slug) && (
        <Link href={`/demos/${p.slug}`} className={`${cls} text-accent`}>
          <MousePointerClick size={15} /> Interactive demo
        </Link>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener" className={cls}>
          <Github size={15} /> Code
        </a>
      )}
      {p.paper && (
        <a href={p.paper} target="_blank" rel="noopener" className={cls}>
          <FileText size={15} /> Read paper
        </a>
      )}
      {!p.live && !p.github && !p.paper && (
        <span className="text-sm text-text-dim">{p.status ?? "Private repository"}</span>
      )}
    </div>
  );
}

function Cover({ p, tall }: { p: Project; tall?: boolean }) {
  const ratio = tall ? "aspect-[16/10]" : "aspect-[16/9]";
  const shots = shotsFor(p.slug);
  if (shots.length) return <ProjectGallery title={p.title} shots={shots} ratio={ratio} />;
  return (
    <div
      className={`${ratio} relative border-b border-border bg-gradient-to-br from-accent/15 via-bg-elevated to-bg-surface flex items-end p-5`}
    >
      <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-text/20">{p.title}</span>
    </div>
  );
}

function ProjectCard({ p, index, large }: { p: Project; index: number; large?: boolean }) {
  return (
    <motion.article
      id={`project-${p.slug}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative scroll-mt-24 border border-border bg-bg-surface overflow-hidden flex flex-col hover:border-accent/50 transition-colors"
    >
      <Cover p={p} tall={large} />
      <div className="flex flex-col flex-1 p-6">
        {p.context && (
          <p className="text-[11px] uppercase tracking-widest text-accent mb-2">{p.context}</p>
        )}
        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold group-hover:text-accent transition-colors">
          {p.title}
        </h3>
        <p className="mt-1 text-sm text-text">{p.tagline}</p>
        <p className="mt-3 text-sm text-text-muted leading-relaxed">{p.description}</p>
        {p.role && (
          <p className="mt-3 text-sm text-text-muted leading-relaxed">
            <span className="text-text">My part: </span>
            {p.role}
          </p>
        )}
        <div className="mt-auto pt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="text-xs border border-border px-2.5 py-1 text-text-dim">
              {t}
            </span>
          ))}
        </div>
        <Links p={p} />
      </div>
    </motion.article>
  );
}

function Heading({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10">
      <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">{kicker}</p>
      <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight">
        {title}
      </h2>
      {children && <p className="mt-4 text-text-muted max-w-2xl">{children}</p>}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Heading kicker="Featured Work" title="Projects">
          The projects on my CV, plus everything public on{" "}
          <a
            href="https://github.com/ThevinduFernando2003"
            target="_blank"
            rel="noopener"
            className="text-accent hover:underline"
          >
            github.com/ThevinduFernando2003
          </a>
          .
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} large />
          ))}
        </div>

        <div id="live" className="mt-24 scroll-mt-24">
          <Heading kicker="Deployed" title="Live on the web">
            Try them in your browser — each one is open to the public.
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {liveProjects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} large />
            ))}
          </div>
        </div>

        <div id="tools" className="mt-24 scroll-mt-24">
          <Heading kicker="Open to contribute" title="Everyday tools">
            Small tools I use every day. They are public, and I welcome pull requests and issues from anyone.
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {toolProjects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} large />
            ))}
          </div>
        </div>

        <div className="mt-24">
          <Heading kicker="Also built" title="More from GitHub" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreProjects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/ThevinduFernando2003?tab=repositories"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
          >
            <Github size={16} />
            View all repositories
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
