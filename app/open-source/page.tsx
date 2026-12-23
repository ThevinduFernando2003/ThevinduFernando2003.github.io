import PageShell from "@/components/PageShell";
import OpenSource from "@/components/OpenSource";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/open-source/",
  "Open Source",
  "Thevindu Fernando's open-source contributions: pull requests to community projects and VisualCS, an open interactive visual textbook for computer science."
);

export default function OpenSourcePage() {
  return (
    <PageShell title="Open-source contributions — Thevindu Fernando">
      <OpenSource />
    </PageShell>
  );
}
