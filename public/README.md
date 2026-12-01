# Public assets

| Path | What |
|---|---|
| `images/profile/` | Portrait used in the hero, structured data and social previews |
| `images/projects/` | Project screenshots (1280×800 JPG), referenced from `data/projects.ts` |
| `images/gallery/` | Achievement photos, referenced from `data/gallery.json` and `data/achievements.json` |
| `cv/Thevindu_Fernando_CV.pdf` | CV linked from the navbar, hero and contact section |
| `papers/` | MERCon 2026 paper |
| `og-image.jpg` | 1200×630 social share card |

## Adding achievement photos

1. Compress the photo to about 1600px on the long side (JPG, quality ~78) and put it in `images/gallery/`.
2. Add an entry to `data/gallery.json` (`id`, `type: "image"`, `url`, `caption`, `category`).
3. To show it on a specific achievement, add `{ "type": "image", "url": "...", "caption": "..." }` to that achievement's `media` list in `data/achievements.json`.
