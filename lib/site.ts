export const SITE_URL = "https://thevindufernando2003.github.io";

export const PERSON = {
  name: "Thevindu Fernando",
  fullName: "W. Thevindu Fernando",
  headline: "Software Engineer Intern · CSE Undergraduate, University of Moratuwa",
  description:
    "Thevindu Fernando is a Computer Science & Engineering undergraduate at the University of Moratuwa, Sri Lanka, and a Software Engineer intern at Axienta (Vendix AI). He builds full-stack and machine-learning systems, contributes to open source, and co-authored a MERCon 2026 paper nominated for Best Paper.",
  location: "Colombo, Sri Lanka",
  photo: "/images/profile/thevindu-fernando.jpg",
  cv: "/cv/Thevindu_Fernando_CV.pdf",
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
  | "hackerrank"
  | "researchgate"
  | "instagram"
  | "youtube";

export const SOCIALS: { key: SocialKey; label: string; handle: string; url: string }[] = [
  { key: "github", label: "GitHub", handle: "ThevinduFernando2003", url: "https://github.com/ThevinduFernando2003" },
  { key: "linkedin", label: "LinkedIn", handle: "thevindu-fernando", url: "https://www.linkedin.com/in/thevindu-fernando-4a63b3283/" },
  { key: "researchgate", label: "ResearchGate", handle: "Thevindu-Fernando", url: "https://www.researchgate.net/profile/Thevindu-Fernando" },
  { key: "medium", label: "Medium", handle: "@thevindufernando0315", url: "https://medium.com/@thevindufernando0315" },
  { key: "hackerrank", label: "HackerRank", handle: "thevindufernando", url: "https://www.hackerrank.com/profile/thevindufernando" },
  { key: "instagram", label: "Instagram", handle: "@fernando_thevindu", url: "https://www.instagram.com/fernando_thevindu/" },
  { key: "youtube", label: "YouTube", handle: "Fritz Kunz Trophy", url: "https://www.youtube.com/watch?v=4QBQeXTYpYI" },
];

// Profile pages that identify the same person (for Google's knowledge graph).
// The YouTube link is a single video, not a channel, so it is left out here.
export const SAME_AS = SOCIALS.filter((s) => s.key !== "youtube").map((s) => s.url);

export const FEATURED_VIDEO = {
  id: "4QBQeXTYpYI",
  url: "https://www.youtube.com/watch?v=4QBQeXTYpYI",
  title: "Fritz Kunz Memorial Challenge Trophy 2023 — Thevindu Fernando — Ananda College Annual Prize Giving",
};
