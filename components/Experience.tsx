"use client";

import { motion } from "framer-motion";
import { Briefcase, Youtube } from "lucide-react";
import { experience } from "@/data/projects";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 bg-bg-elevated">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Experience</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-12">
          Work & Leadership
        </h2>

        <ol className="space-y-6">
          {experience.map((e, i) => (
            <motion.li
              key={e.role + e.org}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.2) }}
              className={`border bg-bg-surface p-6 md:p-8 ${
                i === 0 ? "border-accent/50" : "border-border"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div className="flex items-start gap-3">
                  {i === 0 && <Briefcase size={20} className="text-accent mt-1 shrink-0" aria-hidden />}
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                      {e.role}
                    </h3>
                    <p className="text-text-muted">
                      {e.org}
                      {e.location && <span className="text-text-dim"> · {e.location}</span>}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-accent whitespace-nowrap">{e.period}</p>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-text-muted leading-relaxed list-disc pl-5">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {e.links?.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  <Youtube size={15} aria-hidden /> {l.label}
                </a>
              ))}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
