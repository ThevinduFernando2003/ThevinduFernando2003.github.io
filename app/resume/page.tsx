import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileDown } from "lucide-react";
import { resume as r } from "@/data/resume";
import { EMAILS, PERSON, SITE_URL, SOCIALS } from "@/lib/site";
import "./resume.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "One-page resume of Thevindu Fernando — software engineer intern and Computer Science & Engineering undergraduate at the University of Moratuwa.",
  alternates: { canonical: "/resume" },
};

const social = (key: string) => SOCIALS.find((s) => s.key === key)!.url;

export default function ResumePage() {
  return (
    <main className="resume-page px-4 py-8">
      <div className="resume-bar mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4 text-sm">
        <Link href="/" className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent">
          <ArrowLeft size={15} /> Back to portfolio
        </Link>
        <span className="flex flex-wrap items-center gap-5">
          <a href={PERSON.cv} target="_blank" rel="noopener" className="text-text-muted hover:text-accent">
            Full CV
          </a>
          <a href={PERSON.resumePdf} download className="inline-flex items-center gap-2 bg-accent px-4 py-2 font-medium text-bg">
            <FileDown size={15} /> Download resume (PDF)
          </a>
        </span>
      </div>

      <article className="resume">
        <header>
          <h1>{PERSON.name}</h1>
          <p>{r.title}</p>
          <div className="contact">
            <span>{PERSON.location}</span>
            <a href={`mailto:${EMAILS.personal}`}>{EMAILS.personal}</a>
            {/* Filled in by scripts/build-resume.mjs, so the number appears only in the PDF. */}
            <span data-phone hidden />
            <a href={social("linkedin")}>LinkedIn</a>
            <a href={social("github")}>GitHub</a>
            <a href={SITE_URL}>Portfolio</a>
          </div>
        </header>

        <p className="summary">{r.summary}</p>

        <h2>Experience</h2>
        {r.experience.map((e) => (
          <div key={e.role} className="item">
            <div className="row">
              <h3>
                <strong>{e.role}</strong>, {e.org}
              </h3>
              <span className="muted">{e.period}</span>
            </div>
            <ul className="points">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Projects</h2>
        {r.projects.map((p) => (
          <div key={p.name} className="item">
            <h3>
              <a href={p.url}>
                <strong>{p.name}</strong>
              </a>
              , {p.about}
            </h3>
            <p className="muted">{p.stack}</p>
            <ul className="points">
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Research and open source</h2>
        <p className="item">
          <a href={`${SITE_URL}${r.research.url}`}>
            <strong>{r.research.title}</strong>
          </a>
          . {r.research.detail}
        </p>
        <p className="item">{r.openSource}</p>

        <h2>Education</h2>
        {r.education.map((e) => (
          <div key={e.name} className="item">
            <div className="row">
              <h3>
                <strong>{e.name}</strong>
              </h3>
              <span className="muted">{e.period}</span>
            </div>
            <p>{e.detail}</p>
          </div>
        ))}

        <h2>Skills</h2>
        {r.skills.map(([k, v]) => (
          <p key={k}>
            <strong>{k}:</strong> {v}
          </p>
        ))}

        <h2>Leadership and awards</h2>
        <ul className="points">
          {r.leadership.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </article>
    </main>
  );
}
