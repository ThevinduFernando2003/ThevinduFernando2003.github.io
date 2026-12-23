import type { Metadata } from "next";

/** Title, description and canonical URL for one portfolio page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Thevindu Fernando`, description, url: path, type: "profile" },
  };
}
