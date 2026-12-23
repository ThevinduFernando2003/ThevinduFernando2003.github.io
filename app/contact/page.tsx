import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/contact/",
  "Contact",
  "Contact Thevindu Fernando — email, LinkedIn, GitHub and other profiles. Open to internships, collaborations and research."
);

export default function ContactPage() {
  return (
    <PageShell title="Contact Thevindu Fernando">
      <Contact />
    </PageShell>
  );
}
