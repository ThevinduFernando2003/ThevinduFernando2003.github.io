"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type Shot = { src: string; caption: string };

type Props = { title: string; shots: Shot[]; ratio?: string };

/** Screenshot carousel: the first shot is the app's home page, the rest walk through features. */
export default function ProjectGallery({ title, shots, ratio = "aspect-[16/10]" }: Props) {
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const n = shots.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [full, go]);

  if (!n) return null;
  const shot = shots[i];
  const arrow =
    "absolute top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-bg/70 border border-border text-text hover:text-accent hover:border-accent backdrop-blur-sm transition-colors";

  return (
    <div>
      <div className={`group/g relative ${ratio} overflow-hidden border-b border-border bg-bg-elevated`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={shot.src}
          src={shot.src}
          alt={`${title} — ${shot.caption}`}
          loading="lazy"
          decoding="async"
          width={1280}
          height={800}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <button
          type="button"
          onClick={() => setFull(true)}
          aria-label={`View ${title} screenshots full screen`}
          className="absolute inset-0 cursor-zoom-in"
        />
        <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-bg/70 border border-border text-text-muted opacity-0 group-hover/g:opacity-100 transition-opacity">
          <Maximize2 size={14} />
        </span>
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={`${arrow} left-3`}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={`${arrow} right-3`}>
              <ChevronRight size={18} />
            </button>
            <span className="pointer-events-none absolute left-3 top-3 bg-bg/70 border border-border px-2 py-0.5 text-[11px] text-text-muted">
              {i + 1} / {n}
            </span>
          </>
        )}
      </div>
      <p className="px-6 pt-3 text-xs text-text-dim min-h-[2.25rem]">{shot.caption}</p>
      {n > 1 && (
        <div className="flex gap-2 overflow-x-auto px-6 pb-1 pt-1" role="tablist" aria-label={`${title} screenshots`}>
          {shots.map((s, k) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={s.caption}
              onClick={() => setI(k)}
              className={`relative h-10 w-16 shrink-0 overflow-hidden border transition-colors ${
                k === i ? "border-accent" : "border-border opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      {full && (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-bg/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshots`}
          onClick={() => setFull(false)}
        >
          <div className="flex items-center justify-between px-5 py-4 text-sm">
            <span className="text-text">
              {title} <span className="text-text-dim">· {i + 1} / {n}</span>
            </span>
            <button type="button" aria-label="Close" className="text-text-muted hover:text-accent">
              <X size={22} />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={`${title} — ${shot.caption}`} className="max-h-[78vh] max-w-full border border-border object-contain" />
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={`${arrow} left-2 sm:left-5`}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={`${arrow} right-2 sm:right-5`}>
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
          <p className="px-5 py-4 text-center text-sm text-text-muted" onClick={(e) => e.stopPropagation()}>
            {shot.caption}
          </p>
        </div>
      )}
    </div>
  );
}
