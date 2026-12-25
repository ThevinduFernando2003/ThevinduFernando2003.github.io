import Link from "next/link";
import {
  ArrowRight, Award, BookOpen, Briefcase, Code2, FlaskConical, GitPullRequest, Mail, MonitorPlay, Trophy, User,
} from "lucide-react";
import { featuredProjects, liveProjects, moreProjects, toolProjects } from "@/data/projects";
import { getPosts } from "@/lib/blog";

const glance = [
  { icon: Briefcase, label: "Now", value: "Software Engineer Intern", detail: "Axienta (Pvt) Ltd · Vendix AI (Pvt) Ltd" },
  { icon: FlaskConical, label: "Research", value: "Best Paper nominee", detail: "MERCon 2026 · joint first author" },
  { icon: Award, label: "Hackathons", value: "Top 30", detail: "Hemas AITHON 2026" },
  { icon: Trophy, label: "Swimming", value: "University Colours", detail: "University of Moratuwa · 2024 & 2025" },
];

export default function HomeOverview() {
  const projectCount = featuredProjects.length + liveProjects.length + toolProjects.length + moreProjects.length;
  const postCount = getPosts().filter((p) => !p.draft).length;

  const sections = [
    { href: "/about/", icon: User, title: "About", text: "Who I am, my skills and the journey from Ananda College to the University of Moratuwa." },
    { href: "/experience/", icon: Briefcase, title: "Experience", text: "Internship at Axienta and Vendix AI, plus the student teams I lead and build with." },
    { href: "/projects/", icon: Code2, title: "Projects", text: `${projectCount} projects: AI platforms, hackathon builds and apps that are live on the web.` },
    { href: "/demos/", icon: MonitorPlay, title: "Demos", text: "Try LearnMate AI and CeylonGuide AI in the browser, no sign-up needed." },
    { href: "/research/", icon: FlaskConical, title: "Research", text: "Cyclone Ditwah and the Colombo Stock Exchange: an event study, MERCon 2026." },
    { href: "/open-source/", icon: GitPullRequest, title: "Open Source", text: "Pull requests to community projects, and VisualCS, my open visual textbook for CS." },
    { href: "/achievements/", icon: Trophy, title: "Achievements", text: "Awards in research, hackathons, academics, leadership and swimming, with photos." },
    { href: "/blog/", icon: BookOpen, title: "Blog", text: `${postCount} write-ups on how I built things and what broke on the way.` },
  ];

  return (
    <>
      <section aria-labelledby="glance" className="relative py-16 md:py-20 bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6">
          <h2 id="glance" className="text-sm tracking-[0.25em] uppercase text-accent mb-8">At a glance</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {glance.map((g) => (
              <li key={g.label} className="border border-border bg-bg-surface p-6">
                <g.icon className="text-accent mb-4" size={24} strokeWidth={1.5} aria-hidden />
                <p className="text-xs uppercase tracking-widest text-text-dim">{g.label}</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold">{g.value}</p>
                <p className="mt-1 text-sm text-text-muted">{g.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="featured" className="relative py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Featured work</p>
              <h2 id="featured" className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight">
                Selected projects
              </h2>
            </div>
            <Link href="/projects/" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
              All {projectCount} projects <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProjects.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                href={`/projects/#project-${p.slug}`}
                className="group flex flex-col border border-border bg-bg-surface p-6 hover:border-accent/50 transition-colors"
              >
                {p.context && <p className="text-[11px] uppercase tracking-widest text-accent mb-2">{p.context}</p>}
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{p.tagline}</p>
                <p className="mt-auto pt-5 text-xs text-text-dim">{p.tags.slice(0, 4).join(" · ")}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="explore" className="relative py-20 md:py-24 bg-bg-elevated">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Explore</p>
          <h2 id="explore" className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-10">
            More about my work
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex flex-col border border-border bg-bg-surface p-6 hover:border-accent/50 transition-colors"
              >
                <s.icon className="text-accent mb-4" size={24} strokeWidth={1.5} aria-hidden />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{s.text}</p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm text-accent">
                  Open <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight">
            Let&apos;s build something
          </h2>
          <p className="mt-4 text-text-muted">Open to internships, research collaborations and open-source work.</p>
          <Link
            href="/contact/"
            className="mt-8 inline-flex items-center gap-2 bg-accent text-bg px-7 py-3.5 font-medium hover:scale-[1.03] transition-transform"
          >
            <Mail size={16} /> Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
