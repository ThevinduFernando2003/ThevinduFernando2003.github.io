export const SITE_URL = "https://thevindufernando2003.github.io";

export const PERSON = {
  name: "Thevindu Fernando",
  fullName: "W. Thevindu Fernando",
  headline: "Software Engineer Intern · CSE Undergraduate, University of Moratuwa",
  description:
    "Thevindu Fernando – Computer Science & Engineering undergraduate at the University of Moratuwa, Sri Lanka. Software Engineer Intern at Axienta (Vendix AI), AI/full-stack builder, open-source contributor, MERCon 2026 Best Paper nominee and national-level swimmer.",
  location: "Colombo, Sri Lanka",
  photo: "/images/profile/thevindu-fernando.jpg",
  cv: "/cv/Thevindu_Fernando_CV.pdf",
  resume: "/resume/",
  resumePdf: "/resume/Thevindu_Fernando_Resume.pdf",
};

export const EMAILS = {
  personal: "thevindufernando0315@gmail.com",
  university: "thevinduf.23@cse.mrt.ac.lk",
  work: "thevindu.fernando@vendixai.com",
};

export type SocialKey =
  | "github"
  | "linkedin"
  | "medium"
  | "kaggle"
  | "hackerrank"
  | "scholar"
  | "orcid"
  | "researchgate"
  | "instagram"
  | "youtube";

export const SOCIALS: { key: SocialKey; label: string; handle: string; url: string }[] = [
  { key: "github", label: "GitHub", handle: "ThevinduFernando2003", url: "https://github.com/ThevinduFernando2003" },
  { key: "linkedin", label: "LinkedIn", handle: "thevindu-fernando", url: "https://www.linkedin.com/in/thevindu-fernando-4a63b3283/" },
  { key: "scholar", label: "Google Scholar", handle: "Thevindu Fernando", url: "https://scholar.google.com/citations?user=PvZ84I0AAAAJ&hl=en" },
  { key: "orcid", label: "ORCID", handle: "0009-0003-7084-5279", url: "https://orcid.org/0009-0003-7084-5279" },
  { key: "researchgate", label: "ResearchGate", handle: "Thevindu-Fernando", url: "https://www.researchgate.net/profile/Thevindu-Fernando" },
  { key: "medium", label: "Medium", handle: "@thevindufernando0315", url: "https://medium.com/@thevindufernando0315" },
  { key: "kaggle", label: "Kaggle", handle: "thevifernando", url: "https://www.kaggle.com/thevifernando" },
  { key: "hackerrank", label: "HackerRank", handle: "thevindufernando", url: "https://www.hackerrank.com/profile/thevindufernando" },
  { key: "instagram", label: "Instagram", handle: "@fernando_thevindu", url: "https://www.instagram.com/fernando_thevindu/" },
  { key: "youtube", label: "YouTube", handle: "@ThevinduFernando", url: "https://www.youtube.com/@ThevinduFernando" },
];

// Profile pages that identify the same person (for Google's knowledge graph).
export const SAME_AS = SOCIALS.map((s) => s.url);

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@ThevinduFernando";

export const FEATURED_VIDEO = {
  id: "4QBQeXTYpYI",
  url: "https://www.youtube.com/watch?v=4QBQeXTYpYI",
  title: "Fritz Kunz Memorial Challenge Trophy 2023 — Thevindu Fernando — Ananda College Annual Prize Giving",
};
