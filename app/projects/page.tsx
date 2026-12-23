import PageShell from "@/components/PageShell";
import Projects from "@/components/Projects";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/projects/",
  "Projects",
  "Projects by Thevindu Fernando: LearnMate AI, CeylonGuide AI, MedBridge AI, VisualCS, Park Ceylon, AgriSenseNet and more — AI, full-stack and hackathon builds with live demos and code."
);

export default function ProjectsPage() {
  return (
    <PageShell title="Projects by Thevindu Fernando">
      <Projects />
    </PageShell>
  );
}
