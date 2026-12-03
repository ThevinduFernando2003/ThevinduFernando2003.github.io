"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Database, FileText, FlaskConical, Github, GraduationCap } from "lucide-react";

const paper = {
  title:
    "Impact of Cyclone Ditwah on the Colombo Stock Exchange: An Event Study on Market Reactions to Natural Disasters",
  venue: "MERCon 2026 — Moratuwa Engineering Research Conference",
  status: "Accepted · Nominated for the Best Paper Award",
  authors: [
    "Anupama Wickramaratne‡",
    "Thevindu Fernando‡",
    "Tharupahan Jayawardana‡",
    "Dehan Wijesinghe‡",
    "Senindu Dinapura‡",
    "Madara Mendis",
    "Nevidu Jayatilleke",
    "Sandareka Wickramanayake",
    "Nisansa de Silva",
  ],
  affiliation: "Department of Computer Science & Engineering, University of Moratuwa",
  abstract:
    "Using a classical event-study framework on 71,044 daily records for 289 CSE-listed stocks (February 2025 – February 2026), the paper examines how the Colombo Stock Exchange absorbed Cyclone Ditwah, which struck Sri Lanka on 28 November 2025 and caused USD 4.1 billion in damage. Market-model parameters for 203 stocks across 19 sectors show that frontier markets do not absorb disaster shocks instantly — losses accumulate over five trading days; that foreseeable disasters are partly priced in before landfall; and that the overall CAR of −2.57% hides large differences between sectors, with only Consumer Services, Insurance, Diversified Financials and Utilities repricing consistently under both parametric and non-parametric tests.",
  keywords: ["Event Study", "Colombo Stock Exchange", "Abnormal Returns", "Sector Heterogeneity"],
  cover: "/images/projects/cyclone-ditwah.jpg",
  links: [
    { label: "Read the paper (PDF)", href: "/papers/cyclone-ditwah-cse-event-study.pdf", icon: FileText, primary: true },
    { label: "Code & data", href: "https://github.com/dehanf/Disaster-Shock-Market-Response", icon: Github },
    { label: "Dataset on Hugging Face", href: "https://huggingface.co/datasets/tharu-jwd/cse-market-data", icon: Database },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=PvZ84I0AAAAJ&hl=en", icon: GraduationCap },
    { label: "ResearchGate", href: "https://www.researchgate.net/profile/Thevindu-Fernando", icon: FlaskConical },
    {
      label: "Plain-language story on Medium",
      href: "https://medium.com/@thevindufernando0315/what-a-cyclone-taught-us-about-how-frontier-markets-actually-absorb-shocks-72a025c69e75",
      icon: BookOpen,
    },
  ],
};

export default function Publications() {
  return (
    <section id="publications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Research</p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-12">
          Publications
        </h2>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 border border-border bg-bg-surface p-6 md:p-8"
        >
          <a
            href={paper.links[0].href}
            target="_blank"
            rel="noopener"
            className="block relative aspect-[16/10] overflow-hidden border border-border bg-white"
            aria-label="Open the paper PDF"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={paper.cover}
              alt="First page of the MERCon 2026 paper on Cyclone Ditwah and the Colombo Stock Exchange"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </a>

          <div>
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
              <Award size={14} aria-hidden /> {paper.status}
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold leading-snug">
              {paper.title}
            </h3>
            <p className="mt-2 text-sm text-text">{paper.venue}</p>
            <p className="mt-3 text-sm text-text-muted">
              {paper.authors.map((a, i) => (
                <span key={a}>
                  {a.startsWith("Thevindu") ? <strong className="text-text">{a}</strong> : a}
                  {i < paper.authors.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
            <p className="mt-1 text-xs text-text-dim">‡ Joint first authors · {paper.affiliation}</p>
            <p className="mt-5 text-sm text-text-muted leading-relaxed">{paper.abstract}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {paper.keywords.map((k) => (
                <span key={k} className="text-xs border border-border px-2.5 py-1 text-text-dim">
                  {k}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {paper.links.map(({ label, href, icon: Icon, primary }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className={
                    primary
                      ? "inline-flex items-center gap-2 bg-accent text-bg px-4 py-2 text-sm font-medium"
                      : "inline-flex items-center gap-2 border border-border px-4 py-2 text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
                  }
                >
                  <Icon size={15} /> {label}
                </a>
              ))}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
