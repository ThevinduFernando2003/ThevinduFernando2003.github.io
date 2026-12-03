import { BookOpen, ChartLine, Code2, Fingerprint, FlaskConical, Github, GraduationCap, Instagram, Linkedin, Youtube } from "lucide-react";
import type { SocialKey } from "@/lib/site";

const ICONS: Record<SocialKey, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  medium: BookOpen,
  kaggle: ChartLine,
  hackerrank: Code2,
  scholar: GraduationCap,
  orcid: Fingerprint,
  researchgate: FlaskConical,
  instagram: Instagram,
  youtube: Youtube,
};

export default function SocialIcon({ name, size = 18 }: { name: SocialKey; size?: number }) {
  const Icon = ICONS[name];
  return <Icon size={size} aria-hidden />;
}
