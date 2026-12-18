import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileDown } from "lucide-react";
import { contributions, featuredProjects, liveProjects, moreProjects, organizations, type Project } from "@/data/projects";
import { resume as r } from "@/data/resume";
import { EMAILS, PERSON, SITE_URL, SOCIALS } from "@/lib/site";
import "./resume.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Complete resume of Thevindu Fernando, with all projects, research, open source and awards — software engineer intern and Computer Science & Engineering undergraduate at the University of Moratuwa.",
  alternates: { canonical: "/resume" },
};

const social = (key: string) => SOCIALS.find((s) => s.key === key)!.url;

const merged = contributions
  .filter((c) => c.repo !== "firstcontributions/first-contributions")
  .map((c) => ({ ...c, prs: c.prs.filter((pr) => pr.state === "merged") }))
  .filter((c) => c.prs.length);

const Points = ({ items }: { items: string[] }) => (
  <ul className="points">
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

const Role = (e: { role: string; org: string; period: string; points: string[] }) => (
  <div className="item">
    <div className="row">
      <h3>
        <strong>{e.role}</strong>, {e.org}
      </h3>
      <span className="muted">{e.period}</span>
    </div>
    <Points items={e.points} />
  </div>
);

function ProjectItem({ p }: { p: Project }) {
  const url = p.github ?? p.live;
  return (
    <div className="item">
      <h3>
        {url ? (
          <a href={url}>
            <strong>{p.title}</strong>
          </a>
        ) : (
          <strong>{p.title}</strong>
        )}
        , {p.tagline}
        {p.live && p.github && (
          <>
            {" "}
            (<a href={p.live}>live</a>)
          </>
        )}
      </h3>
      <p className="muted">{[p.tags.join(", "), p.context, p.status].filter(Boolean).join(" · ")}</p>
      <p>{p.description}</p>
      {p.role && <Points items={[`Role: ${p.role}`]} />}
    </div>
  );
}

export default function ResumePage() {
  return (
    <main className="resume-page px-4 py-8">
      <div className="resume-bar mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4 text-sm">
        <Link href="/" className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent">
          <ArrowLeft size={15} /> Back to portfolio
        </Link>
        <span className="flex flex-wrap items-center gap-5">
          <a href={PERSON.cv} target="_blank" rel="noopener" className="text-text-muted hover:text-accent">
            One-page CV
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
          <Role key={e.role} {...e} />
        ))}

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

        <h2>Research</h2>
        <div className="item">
          <h3>
            <a href={`${SITE_URL}${r.research.url}`}>
              <strong>{r.research.title}</strong>
            </a>{" "}
            (<a href={r.research.code}>code and data</a>)
          </h3>
          <Points items={r.research.points} />
        </div>

        <h2>Main projects</h2>
        {featuredProjects.map((p) => (
          <ProjectItem key={p.slug} p={p} />
        ))}

        <h2>Team builds</h2>
        {organizations.map((o) => (
          <div key={o.name} className="item">
            <h3>
              <a href={o.repo ?? o.github}>
                <strong>{o.name}</strong>
              </a>
              , {o.event}
            </h3>
            <p className="muted">{o.stack.join(", ")}</p>
            <p>{o.summary}</p>
            <Points items={[...o.built, `Role: ${o.myRole}`]} />
          </div>
        ))}

        <h2>Live web apps</h2>
        {liveProjects.map((p) => (
          <ProjectItem key={p.slug} p={p} />
        ))}

        <h2>Other projects</h2>
        {moreProjects.map((p) => (
          <ProjectItem key={p.slug} p={p} />
        ))}

        <h2>Open source</h2>
        <p>{merged.reduce((n, c) => n + c.prs.length, 0)} merged pull requests to projects maintained by others.</p>
        {merged.map((c) => (
          <div key={c.repo} className="item">
            <h3>
              <a href={c.repoUrl}>
                <strong>{c.repo}</strong>
              </a>
              , {c.about}
            </h3>
            <ul className="points">
              {c.prs.map((pr) => (
                <li key={pr.url}>
                  <a href={pr.url}>{pr.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Leadership and activities</h2>
        {r.leadership.map((e) => (
          <Role key={e.role} {...e} />
        ))}

        <h2>Honours and awards</h2>
        {r.awards.map(([group, items]) => (
          <div key={group} className="item">
            <h3>
              <strong>{group}</strong>
            </h3>
            <Points items={items} />
          </div>
        ))}

        <h2>Swimming</h2>
        <Points items={r.swimming} />
        <p>
          Every result is in the <a href={`${SITE_URL}/#achievements`}>full achievements list</a>.
        </p>

        <h2>Certificates</h2>
        <Points items={r.certificates} />

        <h2>Writing</h2>
        <p>
          Articles on algorithms, AI, market research, swimming and running on <a href={social("medium")}>Medium</a>.
        </p>
      </article>
    </main>
  );
}
