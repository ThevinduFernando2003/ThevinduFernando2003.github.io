import PageShell from "@/components/PageShell";
import Experience from "@/components/Experience";
import Organizations from "@/components/Organizations";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/experience/",
  "Experience & Teams",
  "Thevindu Fernando's work experience — Software Engineer Intern at Axienta (Pvt) Ltd and Vendix AI (Pvt) Ltd — and the student teams and organisations he builds with."
);

export default function ExperiencePage() {
  return (
    <PageShell title="Experience and teams — Thevindu Fernando">
      <Experience />
      <Organizations />
    </PageShell>
  );
}
