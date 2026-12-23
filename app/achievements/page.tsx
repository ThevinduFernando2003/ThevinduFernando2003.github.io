import PageShell from "@/components/PageShell";
import AchievementsSection from "@/components/AchievementsSection";
import achievements from "@/data/achievements.json";
import gallery from "@/data/gallery.json";
import type { Achievement, GalleryItem } from "@/types";
import { pageMeta } from "@/lib/pages";

export const metadata = pageMeta(
  "/achievements/",
  "Achievements & Awards",
  "Achievements of Thevindu Fernando: MERCon 2026 Best Paper nominee, Top 30 Hemas AITHON 2026, University Colours for Swimming (2024, 2025), 1st place 400m freestyle at the National Sports Festival, Fritz Kunz Memorial Trophy and more."
);

export default function AchievementsPage() {
  return (
    <PageShell title="Achievements and awards — Thevindu Fernando">
      <AchievementsSection
        achievements={achievements as Achievement[]}
        gallery={gallery as GalleryItem[]}
      />
    </PageShell>
  );
}
