import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Organizations from "@/components/Organizations";
import OpenSource from "@/components/OpenSource";
import Publications from "@/components/Publications";
import Writing from "@/components/Writing";
import AchievementsSection from "@/components/AchievementsSection";
import Contact from "@/components/Contact";
import achievements from "@/data/achievements.json";
import gallery from "@/data/gallery.json";
import type { Achievement, GalleryItem } from "@/types";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Organizations />
      <Publications />
      <OpenSource />
      <Writing />
      <Timeline />
      <AchievementsSection
        achievements={achievements as Achievement[]}
        gallery={gallery as GalleryItem[]}
      />
      <Contact />
    </main>
  );
}
