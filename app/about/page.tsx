import PageShell from "@/components/PageShell";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/about/",
  "About",
  "About Thevindu Fernando: Computer Science & Engineering undergraduate at the University of Moratuwa, software engineer, ML researcher and national-level swimmer from Colombo, Sri Lanka. Skills and journey so far."
);

export default function AboutPage() {
  return (
    <PageShell title="About Thevindu Fernando">
      <About />
      <Timeline />
    </PageShell>
  );
}
