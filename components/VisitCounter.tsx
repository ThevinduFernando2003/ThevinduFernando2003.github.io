"use client";

import { useEffect, useState } from "react";
import { Eye, Users } from "lucide-react";

/**
 * Site-wide counters stored on Abacus (https://abacus.jasoncameron.dev), a free
 * counting API: the site is a static export, so the numbers have to live elsewhere.
 * - views: +1 on every page load.
 * - visitors: +1 the first time a browser opens the site (remembered in localStorage).
 * Local development only reads the numbers, so testing does not inflate them.
 */
const API = "https://abacus.jasoncameron.dev";
const NS = "thevindufernando2003-github-io";
const SEEN = "tf-visited";

async function count(key: string, hit: boolean): Promise<number | null> {
  try {
    const res = await fetch(`${API}/${hit ? "hit" : "get"}/${NS}/${key}`, { cache: "no-store" });
    if (!res.ok) return null;
    const { value } = (await res.json()) as { value?: number };
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}

export default function VisitCounter({ className = "" }: { className?: string }) {
  const [counts, setCounts] = useState<{ views: number; visitors: number } | null>(null);

  useEffect(() => {
    const live = !["localhost", "127.0.0.1"].includes(window.location.hostname);
    let newVisitor = false;
    try {
      newVisitor = live && !localStorage.getItem(SEEN);
      if (newVisitor) localStorage.setItem(SEEN, "1");
    } catch {
      // Storage blocked: count the view, not the visitor.
    }
    Promise.all([count("views", live), count("visitors", newVisitor)]).then(([views, visitors]) => {
      if (views !== null && visitors !== null) setCounts({ views, visitors });
    });
  }, []);

  if (!counts) return null;
  const fmt = (n: number) => n.toLocaleString("en-US");
  return (
    <p className={`flex items-center gap-4 text-xs text-text-dim ${className}`} aria-label="Site statistics">
      <span className="inline-flex items-center gap-1.5" title="Page views">
        <Eye className="w-3.5 h-3.5" aria-hidden /> {fmt(counts.views)} views
      </span>
      <span className="inline-flex items-center gap-1.5" title="Unique visitors">
        <Users className="w-3.5 h-3.5" aria-hidden /> {fmt(counts.visitors)} visitors
      </span>
    </p>
  );
}
