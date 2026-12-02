"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const loading = () => <div className="h-[700px] animate-pulse rounded-xl border border-white/10 bg-white/[0.03]" />;
const d = (f: () => Promise<{ default: ComponentType }>) => dynamic(f, { ssr: false, loading });

/** slug → demo app. Loaded client-side only, so live/random data never mismatches the static HTML. */
export const DEMO_APPS: Record<string, ComponentType> = {
  "learnmate-ai": d(() => import("./apps/learnmate")),
  "ceylonguide-ai": d(() => import("./apps/ceylonguide")),
};

export default function DemoApp({ slug }: { slug: string }) {
  const App = DEMO_APPS[slug];
  return App ? <App /> : null;
}
