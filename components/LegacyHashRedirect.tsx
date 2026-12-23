"use client";

import { useEffect } from "react";

// Sections used to live on the home page as #anchors. Old links (CV, profiles,
// search results) still point there, so send them to the page that now holds it.
const MOVED: Record<string, string> = {
  about: "/about/",
  journey: "/about/",
  experience: "/experience/",
  teams: "/experience/",
  projects: "/projects/",
  live: "/projects/#live",
  publications: "/research/",
  "open-source": "/open-source/",
  writing: "/blog/",
  achievements: "/achievements/",
  contact: "/contact/",
};

export default function LegacyHashRedirect() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const to = MOVED[id] ?? (id.startsWith("project-") ? `/projects/#${id}` : undefined);
    if (to) window.location.replace(to);
  }, []);
  return null;
}
