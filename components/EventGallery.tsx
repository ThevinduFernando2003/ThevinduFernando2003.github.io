"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ImageOff, Images, Play } from "lucide-react";
import MediaModal from "./MediaModal";
import type { GalleryItem, MediaItem } from "@/types";
import { getYouTubeThumbnail } from "@/lib/youtube";

type Props = {
  items: GalleryItem[];
};

/** One tile in the grid: a single photo or video, or an album of related photos. */
type Tile = { id: string; title: string; category: string; cover: GalleryItem; items: GalleryItem[] };

function toTiles(items: GalleryItem[]): Tile[] {
  const tiles: Tile[] = [];
  const albums = new Map<string, Tile>();
  for (const item of items) {
    const album = item.album ? albums.get(item.album) : undefined;
    if (album) {
      album.items.push(item);
      continue;
    }
    const tile = { id: item.id, title: item.album ?? item.caption, category: item.category, cover: item, items: [item] };
    if (item.album) albums.set(item.album, tile);
    tiles.push(tile);
  }
  return tiles;
}

export default function EventGallery({ items }: Props) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState<Tile | null>(null);
  const [cat, setCat] = useState("All");
  const [limit, setLimit] = useState(12);
  const tiles = toTiles(items);
  const cats = ["All", ...Array.from(new Set(tiles.map((t) => t.category)))];
  const filtered = cat === "All" ? tiles : tiles.filter((t) => t.category === cat);
  // All tiles are rendered, and those not shown are only hidden, so every caption is
  // in the static HTML. Hidden lazy images are not downloaded.
  const position = new Map(filtered.slice(0, limit).map((tile, i) => [tile.id, i]));

  const modalMedia: MediaItem[] = useMemo(
    () => (active ? active.items.map((m) => ({ type: m.type, url: m.url, caption: m.caption })) : []),
    [active],
  );

  return (
    <div className="mb-16">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-sm tracking-[0.25em] uppercase text-accent mb-3"
      >
        Visual Evidence
      </motion.p>
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-8"
      >
        Event Highlights
      </motion.h3>

      {items.length === 1 ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          whileHover={{ scale: 1.01 }}
          onClick={() => setActive(tiles[0])}
          className="group relative block w-full overflow-hidden border border-border bg-bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="relative aspect-video">
            {failed[items[0].id] ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-bg-elevated to-bg-surface text-text-dim p-4">
                <ImageOff size={28} strokeWidth={1.25} />
                <span className="text-xs text-center">{items[0].caption}</span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={
                  items[0].type === "video"
                    ? getYouTubeThumbnail(items[0].url) ?? items[0].url
                    : items[0].url
                }
                alt={items[0].caption}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() =>
                  setFailed((f) => ({ ...f, [items[0].id]: true }))
                }
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

            {items[0].type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/50 bg-bg/60 text-accent backdrop-blur-sm">
                  <Play size={32} fill="currentColor" />
                </span>
              </div>
            )}

            <div className="absolute bottom-0 inset-x-0 p-6">
              <span className="text-xs uppercase tracking-widest text-accent">
                {items[0].category}
              </span>
              <p className="mt-1 text-lg font-medium leading-snug">
                {items[0].caption}
              </p>
            </div>
          </div>
        </motion.button>
      ) : (
        <>
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c);
                setLimit(12);
              }}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-wider border transition-colors ${
                cat === c ? "border-accent text-accent" : "border-border text-text-muted hover:border-border-hover"
              }`}
            >
              {c} <span className="text-text-dim">({c === "All" ? tiles.length : tiles.filter((t) => t.category === c).length})</span>
            </button>
          ))}
        </div>
        <div className="masonry">
          {tiles.map((tile) => {
            const item = tile.cover;
            const i = position.get(tile.id) ?? 0;
            const count = tile.items.length;
            return (
            <motion.button
              key={tile.id}
              hidden={!position.has(tile.id)}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min((i % 12) * 0.04, 0.3), duration: 0.4 }}
              whileHover={{ scale: 1.015 }}
              onClick={() => setActive(tile)}
              aria-label={count > 1 ? `${tile.title}: open ${count} photos` : undefined}
              className="group relative w-full overflow-hidden border border-border bg-bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div
                className={`relative ${
                  i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[3/4]"
                }`}
              >
                {failed[item.id] ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-bg-elevated to-bg-surface text-text-dim p-4">
                    <ImageOff size={28} strokeWidth={1.25} />
                    <span className="text-xs text-center">{item.caption}</span>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={
                      item.type === "video"
                        ? getYouTubeThumbnail(item.url) ?? item.url
                        : item.url
                    }
                    alt={count > 1 ? `${tile.title}: ${item.caption}` : item.caption}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={() =>
                      setFailed((f) => ({ ...f, [item.id]: true }))
                    }
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-bg/60 text-accent backdrop-blur-sm">
                      <Play size={18} fill="currentColor" />
                    </span>
                  </div>
                )}

                {count > 1 && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 border border-border bg-bg/70 px-2 py-1 text-[11px] text-text backdrop-blur-sm">
                    <Images size={13} aria-hidden /> {count} photos
                  </span>
                )}

                <div className="absolute bottom-0 inset-x-0 p-4">
                  <span className="text-[10px] uppercase tracking-widest text-accent">
                    {tile.category}
                  </span>
                  <p className="mt-1 text-sm font-medium leading-snug">
                    {tile.title}
                  </p>
                  {count > 1 && (
                    <ul className="sr-only">
                      {tile.items.map((m) => (
                        <li key={m.id}>{m.caption}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.button>
            );
          })}
        </div>
        {filtered.length > limit && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + 12)}
              className="border border-border px-5 py-2.5 text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
            >
              Show more ({filtered.length - limit} remaining)
            </button>
          </div>
        )}
        </>
      )}

      <MediaModal
        open={!!active}
        media={modalMedia}
        title={active?.title ?? ""}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
