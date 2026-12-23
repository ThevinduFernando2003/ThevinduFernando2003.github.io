import PageShell from "@/components/PageShell";
import Publications from "@/components/Publications";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/research/",
  "Research & Publications",
  "Research by Thevindu Fernando: Impact of Cyclone Ditwah on the Colombo Stock Exchange — MERCon 2026, joint first author, Best Paper Award nominee. Paper, code and data."
);

export default function ResearchPage() {
  return (
    <PageShell title="Research and publications — Thevindu Fernando">
      <Publications />
    </PageShell>
  );
}
