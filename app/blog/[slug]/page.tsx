import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPosts } from "@/lib/blog";
import { PERSON, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// A static export needs at least one path, so an empty blog still builds this placeholder.
const EMPTY = "no-posts-yet";

export const dynamicParams = false;

export const generateStaticParams = () => {
  const posts = getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: EMPTY }];
};

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return getPosts().find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return { title: "Blog", robots: { index: false } };
  const url = `/blog/${p.slug}/`;
  return {
    title: p.title,
    description: p.description,
    keywords: p.tags,
    alternates: { canonical: url },
    robots: p.draft ? { index: false } : undefined,
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url,
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      authors: [SITE_URL],
      tags: p.tags,
      images: [p.cover ?? "/og-image.jpg"],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.cover ?? "/og-image.jpg"] },
  };
}

export default async function BlogPost({ params }: Props) {
  const p = await find(params);
  if (!p)
    return (
      <main className="mx-auto max-w-3xl px-6 py-10 text-text-muted">
        No posts yet. <Link href="/blog/" className="text-accent">Back to the blog</Link>
      </main>
    );

  const url = `${SITE_URL}/blog/${p.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    keywords: p.tags.join(", "),
    image: `${SITE_URL}${p.cover ?? "/og-image.jpg"}`,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: PERSON.name, url: SITE_URL },
  };

  return (
    <>
      <Navbar />
    <main className="mx-auto max-w-3xl px-6 pt-28 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/blog/" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent">
        <ArrowLeft size={15} /> All posts
      </Link>
      <article>
        <header className="mt-8 mb-10">
          <p className="text-xs uppercase tracking-widest text-accent">
            {p.draft && "Draft · "}
            {p.minutes} min read
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight md:text-4xl">{p.title}</h1>
          <p className="mt-4 text-lg text-text-muted">{p.description}</p>
          <p className="mt-4 text-sm text-text-dim">
            By{" "}
            <Link href="/" className="text-text-muted hover:text-accent">
              {PERSON.name}
            </Link>
          </p>
          {p.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover} alt="" className="mt-8 w-full border border-border" />
          )}
        </header>
        {/* Posts are Markdown files in this repository, so the HTML comes from a trusted source. */}
        <div className="medium-prose blog-prose" dangerouslySetInnerHTML={{ __html: p.html }} />
      </article>
      <footer className="mt-12 border-t border-border pt-6 text-sm text-text-dim">{p.tags.join(" · ")}</footer>
    </main>
      <Footer />
    </>
  );
}
