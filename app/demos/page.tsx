import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Youtube } from "lucide-react";
import { demos } from "@/data/demos";
import { YOUTUBE_CHANNEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interactive project demos",
  description:
    "Click-through demos of Thevindu Fernando's projects — AI study tools, travel planners, healthcare agents, IoT dashboards and more. Runs in the browser with sample data.",
  alternates: { canonical: "/demos/" },
};

export default function DemosIndex() {
  return (
    <>
      <Navbar />
    <main className="mx-auto max-w-6xl px-6 pt-28 pb-16">
      <Link href="/projects/" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent">
        <ArrowLeft size={15} /> Back to portfolio
      </Link>
      <header className="mt-8 mb-12 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.25em] text-accent">Try them</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold md:text-5xl">Interactive demos</h1>
        <p className="mt-4 text-text-muted">
          A simplified click-through recreation of each project, running in your browser on scripted sample data. Every demo has several pages
          and a <span className="text-text">Tour</span> button that plays it for you. I post videos on{" "}
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-accent hover:underline">
            <Youtube size={15} /> my YouTube channel
          </a>
          .
        </p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((d, i) => (
          <Link
            key={d.slug}
            href={`/demos/${d.slug}`}
            className="group flex flex-col border border-border bg-bg-surface p-6 transition-colors hover:border-accent/50"
          >
            <span className="text-xs text-text-dim tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-2 flex items-center justify-between font-[family-name:var(--font-display)] text-xl font-semibold group-hover:text-accent">
              {d.title}
              <ArrowUpRight size={18} className="opacity-0 transition group-hover:opacity-100" />
            </h2>
            <p className="mt-1 text-sm text-text-muted">{d.tagline}</p>
            <p className="mt-auto pt-5 text-xs text-text-dim">{d.pages.join(" · ")}</p>
          </Link>
        ))}
      </div>
    </main>
      <Footer />
    </>
  );
}
