"use client";

/**
 * Shared building blocks for the interactive project demos under /demos.
 * Every demo runs fully in the browser on sample data, so it works on GitHub Pages.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCw, Send, type LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ shell */

export type DemoPage = {
  id: string;
  label: string;
  icon?: LucideIcon;
  render: () => ReactNode;
};

type Toast = { id: number; text: string; tone?: "ok" | "warn" | "info" };

type Ctx = {
  page: string;
  go: (id: string) => void;
  toast: (text: string, tone?: Toast["tone"]) => void;
  accent: string;
};

const DemoCtx = createContext<Ctx | null>(null);

export function useDemo() {
  const c = useContext(DemoCtx);
  if (!c) throw new Error("useDemo must be used inside DemoShell");
  return c;
}

export type AppInfo = {
  name: string;
  domain: string;
  accent: string;
  logo: LucideIcon;
  /** Light app surface instead of the default dark one. */
  light?: boolean;
};

export function DemoShell({
  app,
  pages,
  layout = "sidebar",
  footer,
}: {
  app: AppInfo;
  pages: DemoPage[];
  layout?: "sidebar" | "topnav";
  footer?: ReactNode;
}) {
  const ids = pages.map((p) => p.id);
  const [page, setPage] = useState(pages[0].id);
  const [hist, setHist] = useState<string[]>([pages[0].id]);
  const [pos, setPos] = useState(0);
  const [dir, setDir] = useState(1);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [tour, setTour] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const show = useCallback(
    (id: string, push = true) => {
      if (!ids.includes(id)) return;
      setDir(ids.indexOf(id) >= ids.indexOf(page) ? 1 : -1);
      setPage(id);
      if (push) {
        setHist((h) => [...h.slice(0, pos + 1), id]);
        setPos((p) => p + 1);
      }
      if (typeof window !== "undefined") history.replaceState(null, "", `#/${id}`);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page, pos, ids.join()],
  );

  // Deep links: /demos/x#/page and ?tour=1 for hands-free screen recording.
  useEffect(() => {
    const fromHash = location.hash.replace(/^#\/?/, "");
    if (fromHash && ids.includes(fromHash)) setPage(fromHash);
    if (new URLSearchParams(location.search).has("tour")) setTour(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!tour) return;
    const t = setTimeout(() => show(ids[(ids.indexOf(page) + 1) % ids.length]), 7000);
    return () => clearTimeout(t);
  }, [tour, page, show, ids]);

  const toast = useCallback((text: string, tone: Toast["tone"] = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const ctx = useMemo(() => ({ page, go: (id: string) => show(id), toast, accent: app.accent }), [page, show, toast, app.accent]);
  const current = pages.find((p) => p.id === page) ?? pages[0];
  const Logo = app.logo;

  const surface = app.light ? "demo-light bg-[#f6f7fb] text-slate-900" : "bg-[#0b0d12] text-slate-100";
  const navItem = (p: DemoPage) => {
    const active = p.id === page;
    const Icon = p.icon;
    return (
      <button
        key={p.id}
        onClick={() => show(p.id)}
        className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
          active ? "text-[var(--demo)]" : app.light ? "text-slate-500 hover:text-slate-900" : "text-slate-400 hover:text-white"
        }`}
      >
        {active && (
          <motion.span
            layoutId={`nav-${app.name}`}
            className="absolute inset-0 rounded-lg bg-[var(--demo)]/12"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}
        {Icon && <Icon size={16} className="relative" />}
        <span className="relative whitespace-nowrap">{p.label}</span>
      </button>
    );
  };

  return (
    <DemoCtx.Provider value={ctx}>
      <div
        style={{ ["--demo" as string]: app.accent }}
        className="overflow-hidden rounded-xl border border-white/10 bg-[#16181d] shadow-[0_30px_120px_-30px_rgba(0,0,0,.8)]"
      >
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
          <div className="hidden sm:flex gap-1.5 pr-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <button
            aria-label="Back"
            disabled={pos === 0}
            onClick={() => {
              setPos(pos - 1);
              show(hist[pos - 1], false);
            }}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            aria-label="Forward"
            disabled={pos >= hist.length - 1}
            onClick={() => {
              setPos(pos + 1);
              show(hist[pos + 1], false);
            }}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
          >
            <ArrowRight size={15} />
          </button>
          <button aria-label="Reload" onClick={() => setReloadKey((k) => k + 1)} className="p-1 text-slate-400 hover:text-white">
            <RotateCw size={14} />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-black/40 px-3 py-1.5 text-xs text-slate-400">
            <span className="shrink-0 rounded bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-400">SAMPLE DATA</span>
            <span className="truncate">
              {app.domain}
              <span className="text-slate-200">/{page === ids[0] ? "" : page}</span>
            </span>
          </div>
          <button
            onClick={() => setTour((t) => !t)}
            title="Auto-play every page (handy for screen recording)"
            className="flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[11px] text-slate-300 hover:border-[var(--demo)] hover:text-white"
          >
            {tour ? <Pause size={12} /> : <Play size={12} />}
            <span className="hidden sm:inline">{tour ? "Stop tour" : "Tour"}</span>
          </button>
        </div>

        <div className={`${surface} relative`}>
          {layout === "topnav" ? (
            <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${app.light ? "border-slate-200 bg-white" : "border-white/10"}`}>
              <span className="flex items-center gap-2 pr-3 font-semibold">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--demo)] text-black">
                  <Logo size={15} />
                </span>
                <span className="hidden sm:inline">{app.name}</span>
              </span>
              <nav className="flex gap-1 overflow-x-auto">{pages.map(navItem)}</nav>
            </div>
          ) : null}

          <div className="flex">
            {layout === "sidebar" && (
              <aside
                className={`hidden md:flex w-52 shrink-0 flex-col gap-1 border-r p-3 ${
                  app.light ? "border-slate-200 bg-white" : "border-white/10 bg-black/20"
                }`}
              >
                <div className="mb-3 flex items-center gap-2 px-2 py-1 font-semibold">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--demo)] text-black">
                    <Logo size={16} />
                  </span>
                  {app.name}
                </div>
                {pages.map(navItem)}
                {footer && <div className="mt-auto pt-4">{footer}</div>}
              </aside>
            )}
            <div className="min-w-0 flex-1">
              {layout === "sidebar" && (
                <nav
                  className={`flex gap-1 overflow-x-auto border-b px-2 py-2 md:hidden ${
                    app.light ? "border-slate-200 bg-white" : "border-white/10"
                  }`}
                >
                  {pages.map(navItem)}
                </nav>
              )}
              <div className="relative h-[640px] overflow-y-auto overflow-x-hidden">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={page + reloadKey}
                    custom={dir}
                    initial={{ opacity: 0, x: 40 * dir, filter: "blur(6px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: -40 * dir, filter: "blur(6px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="p-4 sm:p-6"
                  >
                    {current.render()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex flex-col items-end gap-2">
            <AnimatePresence>
              {toasts.map((t) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 30 }}
                  className={`rounded-lg px-4 py-2.5 text-sm shadow-lg ${
                    t.tone === "warn"
                      ? "bg-amber-400 text-black"
                      : t.tone === "info"
                        ? "bg-slate-800 text-white"
                        : "bg-[var(--demo)] text-black"
                  }`}
                >
                  {t.text}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DemoCtx.Provider>
  );
}

/* ------------------------------------------------------------- primitives */

export function H({ title, sub, right }: { title: string; sub?: string; right?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        {sub && <p className="mt-1 text-sm opacity-60">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Card({ children, className = "", onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`demo-card rounded-xl border border-white/10 bg-white/[0.03] p-4 ${
        onClick ? "cursor-pointer transition hover:-translate-y-0.5 hover:border-[var(--demo)]/60" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Btn({
  children,
  onClick,
  ghost,
  small,
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  ghost?: boolean;
  small?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition disabled:opacity-40 ${
        small ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
      } ${ghost ? "border border-current/20 hover:border-[var(--demo)] hover:text-[var(--demo)]" : "bg-[var(--demo)] text-black hover:brightness-110"} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function Pill({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "red" | "amber" | "green" | "muted" }) {
  const c = {
    accent: "bg-[var(--demo)]/15 text-[var(--demo)]",
    red: "bg-red-500/15 text-red-400",
    amber: "bg-amber-400/15 text-amber-500",
    green: "bg-emerald-500/15 text-emerald-500",
    muted: "bg-current/10 opacity-70",
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${c}`}>{children}</span>;
}

export function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      setV(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function Stat({
  label,
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  delta,
  icon: Icon,
}: {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  delta?: string;
  icon?: LucideIcon;
}) {
  const v = useCountUp(value);
  return (
    <Card>
      <div className="flex items-center justify-between text-xs opacity-60">
        {label}
        {Icon && <Icon size={15} className="text-[var(--demo)] opacity-100" />}
      </div>
      <div className="mt-2 text-2xl font-semibold tabular-nums">
        {prefix}
        {v.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        {suffix}
      </div>
      {delta && <div className={`mt-1 text-xs ${delta.startsWith("-") ? "text-red-400" : "text-emerald-500"}`}>{delta}</div>}
    </Card>
  );
}

/** Calls fn every ms while mounted — drives the "live" parts of demos. */
export function useTicker(fn: () => void, ms: number) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const t = setInterval(() => ref.current(), ms);
    return () => clearInterval(t);
  }, [ms]);
}

/** A rolling numeric series that updates on its own. */
export function useLiveSeries(len: number, next: (prev: number) => number, ms = 1200, seed = 50) {
  const [s, setS] = useState(() => {
    const a = [seed];
    for (let i = 1; i < len; i++) a.push(next(a[i - 1]));
    return a;
  });
  useTicker(() => setS((a) => [...a.slice(1), next(a[a.length - 1])]), ms);
  return s;
}

export function Bars({ data, labels, height = 140, max }: { data: number[]; labels?: string[]; height?: number; max?: number }) {
  const m = max ?? Math.max(...data, 1);
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(d / m) * 100}%` }}
            transition={{ duration: 0.6, delay: i * 0.03 }}
            className="w-full rounded-t bg-[var(--demo)]/80"
            title={`${labels?.[i] ?? i}: ${d}`}
          />
          {labels && <span className="text-[10px] opacity-50">{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

export function Line({
  data,
  height = 120,
  fill = true,
  color = "var(--demo)",
  dashedFrom,
}: {
  data: number[];
  height?: number;
  fill?: boolean;
  color?: string;
  /** Index from which the line is drawn dashed (forecast). */
  dashedFrom?: number;
}) {
  const w = 300;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const y = (v: number) => height - 8 - ((v - min) / (max - min || 1)) * (height - 16);
  const x = (i: number) => (i / (data.length - 1)) * w;
  const pts = data.map((v, i) => `${x(i)},${y(v)}`);
  const solid = dashedFrom ? pts.slice(0, dashedFrom + 1) : pts;
  const dashed = dashedFrom ? pts.slice(dashedFrom) : [];
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {fill && <polygon points={`0,${height} ${solid.join(" ")} ${x(solid.length - 1)},${height}`} fill={color} opacity={0.12} />}
      <polyline points={solid.join(" ")} fill="none" stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      {dashed.length > 0 && (
        <polyline points={dashed.join(" ")} fill="none" stroke={color} strokeWidth={2} strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

export function Donut({ value, size = 96, label }: { value: number; size?: number; label?: string }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={r} stroke="currentColor" strokeOpacity={0.1} strokeWidth={10} fill="none" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          stroke="var(--demo)"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - value / 100) }}
          transition={{ duration: 1 }}
        />
      </svg>
      <div className="text-center">
        <div className="text-lg font-semibold">{Math.round(value)}%</div>
        {label && <div className="text-[10px] opacity-60">{label}</div>}
      </div>
    </div>
  );
}

export function Progress({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-current/10 ${className}`}>
      <motion.div className="h-full rounded-full bg-[var(--demo)]" animate={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-current/5 text-left text-xs uppercase tracking-wide opacity-70">
            {head.map((h) => (
              <th key={h} className="px-3 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="border-t border-white/10"
            >
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2.5 align-middle">
                  {c}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm outline-none placeholder:opacity-50 focus:border-[var(--demo)] ${props.className ?? ""}`}
    />
  );
}

export function Steps({ steps, at }: { steps: string[]; at: number }) {
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-3 text-sm">
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold transition ${
              i < at ? "bg-[var(--demo)] text-black" : i === at ? "border-2 border-[var(--demo)] text-[var(--demo)]" : "border border-current/20 opacity-50"
            }`}
          >
            {i < at ? "✓" : i + 1}
          </span>
          <span className={i <= at ? "" : "opacity-50"}>{s}</span>
          {i === at && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--demo)]" />}
        </li>
      ))}
    </ol>
  );
}

/** Runs through steps one by one; returns the current index and a start function. */
export function useStepper(count: number, ms = 700) {
  const [at, setAt] = useState(-1);
  useEffect(() => {
    if (at < 0 || at >= count) return;
    const t = setTimeout(() => setAt((a) => a + 1), ms);
    return () => clearTimeout(t);
  }, [at, count, ms]);
  return { at, running: at >= 0 && at < count, done: at >= count, start: () => setAt(0), reset: () => setAt(-1) };
}

/* -------------------------------------------------------------------- chat */

export type ChatMsg = { role: "user" | "bot"; text: string; meta?: ReactNode };

/** Types text out like a streamed LLM response. */
function Streamed({ text, onDone }: { text: string; onDone?: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) {
      onDone?.();
      return;
    }
    const t = setTimeout(() => setN((x) => Math.min(text.length, x + 3)), 14);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, text]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-current align-middle" />}
    </>
  );
}

export function Chat({
  greeting,
  suggestions,
  reply,
  placeholder = "Ask anything…",
  height = 460,
  botName = "Assistant",
}: {
  greeting: string;
  suggestions: string[];
  reply: (q: string) => { text: string; meta?: ReactNode };
  placeholder?: string;
  height?: number;
  botName?: string;
}) {
  const [msgs, setMsgs] = useState<ChatMsg[]>([{ role: "bot", text: greeting }]);
  const [q, setQ] = useState("");
  const [thinking, setThinking] = useState(false);
  const [streaming, setStreaming] = useState(-1);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs, thinking]);

  const ask = (text: string) => {
    if (!text.trim() || thinking || streaming >= 0) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setQ("");
    setThinking(true);
    setTimeout(() => {
      const r = reply(text);
      setThinking(false);
      setMsgs((m) => {
        setStreaming(m.length);
        return [...m, { role: "bot", ...r }];
      });
    }, 650);
  };

  return (
    <div className="flex flex-col rounded-xl border border-white/10 bg-black/10" style={{ height }}>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user" ? "rounded-br-sm bg-[var(--demo)] text-black" : "rounded-bl-sm bg-current/[0.07]"
              }`}
            >
              {m.role === "bot" && <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--demo)]">{botName}</div>}
              {i === streaming ? <Streamed text={m.text} onDone={() => setStreaming(-1)} /> : m.text}
              {m.meta && (i !== streaming) && <div className="mt-2 border-t border-current/10 pt-2">{m.meta}</div>}
            </div>
          </motion.div>
        ))}
        {thinking && (
          <div className="flex gap-1 px-2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-2 w-2 rounded-full bg-[var(--demo)]"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.12 }}
              />
            ))}
          </div>
        )}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => ask(s)}
            className="rounded-full border border-current/15 px-3 py-1 text-xs opacity-80 transition hover:border-[var(--demo)] hover:text-[var(--demo)] hover:opacity-100"
          >
            {s}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
        className="flex gap-2 border-t border-white/10 p-3"
      >
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} />
        <Btn>
          <Send size={15} />
        </Btn>
      </form>
    </div>
  );
}

/** Pick the scripted answer whose keywords best match the question. */
export function matcher<T>(table: { keys: string[]; answer: T }[], fallback: T) {
  return (q: string) => {
    const s = q.toLowerCase();
    let best = fallback;
    let score = 0;
    for (const row of table) {
      const n = row.keys.filter((k) => s.includes(k)).length;
      if (n > score) {
        score = n;
        best = row.answer;
      }
    }
    return best;
  };
}

export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
