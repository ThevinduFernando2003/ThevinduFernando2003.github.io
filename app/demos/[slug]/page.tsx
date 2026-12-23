import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Github, Globe, Youtube } from "lucide-react";
import DemoApp from "@/components/demo/registry";
import { demos, getDemo } from "@/data/demos";
import { YOUTUBE_CHANNEL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDemo((await params).slug);
  if (!d) return {};
  return {
    title: `${d.title} — interactive demo`,
    description: `${d.tagline}. ${d.description}`,
    alternates: { canonical: `/demos/${d.slug}` },
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDemo(slug);
  if (!d) notFound();
  const i = demos.indexOf(d);
  const prev = demos[(i - 1 + demos.length) % demos.length];
  const next = demos[(i + 1) % demos.length];
  const link = "inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-colors";

  return (
    <>
      <Navbar />
    <main className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href="/demos" className={link}>
          <ArrowLeft size={15} /> All demos
        </Link>
        <Link href={`/projects/#project-${d.slug}`} className={link}>
          Back to portfolio
        </Link>
      </div>

      <header className="mt-6 mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Interactive demo · {i + 1} of {demos.length}</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">{d.title}</h1>
          <p className="mt-2 text-text-muted">{d.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {d.live && (
            <a href={d.live} target="_blank" rel="noopener" className={`${link} text-accent`}>
              <Globe size={15} /> Live site
            </a>
          )}
          {d.github && (
            <a href={d.github} target="_blank" rel="noopener" className={link}>
              <Github size={15} /> Code
            </a>
          )}
          <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener" className={link}>
            <Youtube size={15} /> YouTube channel
          </a>
        </div>
      </header>

      <DemoApp slug={d.slug} />

      <p className="mt-4 text-xs text-text-dim">
        A simplified recreation of the project that runs in your browser. Data and AI replies are scripted samples, not the live system. Click around, or press{" "}
        <span className="text-text-muted">Tour</span> to auto-play every page.
      </p>

      <section className="mt-10 grid gap-6 border-t border-border pt-8 md:grid-cols-[2fr_1fr]">
        <p className="text-sm leading-relaxed text-text-muted">{d.description}</p>
        <div className="flex flex-wrap content-start gap-2">
          {d.tags.map((t) => (
            <span key={t} className="border border-border px-2.5 py-1 text-xs text-text-dim">
              {t}
            </span>
          ))}
        </div>
      </section>

      <nav className="mt-10 flex justify-between gap-4 border-t border-border pt-6 text-sm">
        <Link href={`/demos/${prev.slug}`} className={link}>
          <ArrowLeft size={15} /> {prev.title}
        </Link>
        <Link href={`/demos/${next.slug}`} className={link}>
          {next.title} <ArrowRight size={15} />
        </Link>
      </nav>
    </main>
      <Footer />
    </>
  );
}
