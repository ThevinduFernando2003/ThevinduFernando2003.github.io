"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Calendar, Compass, LayoutDashboard, MapPin, Mic, MessageCircle, Sparkles, Star, Store, Users } from "lucide-react";
import { Btn, Card, Chat, DemoShell, H, Line, Pill, Progress, Stat, clamp, useDemo } from "../kit";

const LANGS = { en: "English", si: "සිංහල", ta: "தமிழ்", de: "Deutsch" } as const;
type Lang = keyof typeof LANGS;
const GREET: Record<Lang, string> = {
  en: "Ayubowan! Tell me how many days you have and what you love — beaches, wildlife, culture or tea country.",
  si: "ආයුබෝවන්! ඔබට දින කීයක් තිබේද, ඔබ කැමති මොනවාටද කියන්න.",
  ta: "வணக்கம்! உங்களிடம் எத்தனை நாட்கள் உள்ளன, என்ன பிடிக்கும் என்று சொல்லுங்கள்.",
  de: "Ayubowan! Wie viele Tage haben Sie und was mögen Sie — Strände, Tiere, Kultur oder Teeland?",
};

function Plan() {
  const { go, toast } = useDemo();
  const [lang, setLang] = useState<Lang>("en");
  const [listening, setListening] = useState(false);
  return (
    <>
      <H
        title="Plan a trip"
        sub="Chat or speak in your language"
        right={
          <div className="flex flex-wrap gap-1">
            {(Object.keys(LANGS) as Lang[]).map((l) => (
              <Btn key={l} small ghost={lang !== l} onClick={() => setLang(l)}>{LANGS[l]}</Btn>
            ))}
          </div>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
        <Chat
          key={lang}
          botName="CeylonGuide"
          height={500}
          greeting={GREET[lang]}
          suggestions={["5 days, culture and wildlife, family of 4", "Avoid crowds at Sigiriya", "Budget under $600"]}
          reply={(q) =>
            /crowd|sigiriya/i.test(q)
              ? { text: "Sigiriya scores 98 out of 100 for busyness at 10:00 in peak season. Above 80 I suggest an alternative: Pidurangala Rock at sunrise, which scores 38.", meta: <Btn small onClick={() => go("itinerary")}>See the updated plan</Btn> }
              : /budget|\$/i.test(q)
                ? { text: "Done — estimated total $560 for 4 people: guesthouses instead of resorts, the scenic train from Kandy to Ella, and a shared jeep safari in Minneriya.", meta: <Pill tone="green">Saved $210</Pill> }
                : { text: "Here is a 5-day plan: Day 1 Colombo → Dambulla cave temple · Day 2 Sigiriya at sunrise + Minneriya elephant safari · Day 3 Kandy, Temple of the Tooth · Day 4 train to Ella · Day 5 Nine Arch Bridge and Little Adam's Peak. I checked the busyness score for every stop.", meta: <Btn small onClick={() => go("itinerary")}>Open itinerary</Btn> }
          }
        />
        <Card className="flex flex-col items-center justify-center gap-4 text-center">
          <motion.button
            onClick={() => {
              setListening(true);
              setTimeout(() => { setListening(false); toast("Heard: “5 days with my kids, we love elephants”"); }, 2200);
            }}
            animate={listening ? { scale: [1, 1.12, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.9 }}
            className="grid h-20 w-20 place-items-center rounded-full bg-[var(--demo)] text-black shadow-[0_0_40px_var(--demo)]"
          >
            <Mic size={30} />
          </motion.button>
          <p className="text-sm">{listening ? "Listening…" : "Tap to speak"}</p>
          <div className="flex h-8 items-end gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span key={i} className="w-1.5 rounded bg-[var(--demo)]" animate={{ height: listening ? [4, 8 + ((i * 7) % 24), 4] : 4 }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.05 }} />
            ))}
          </div>
          <p className="text-xs opacity-50">Speech → text → same planner</p>
        </Card>
      </div>
    </>
  );
}

const DAYS = [
  { d: "Day 1", stops: [["Dambulla Cave Temple", 41], ["Spice garden, Matale", 22]] },
  { d: "Day 2", stops: [["Sigiriya Rock", 98], ["Minneriya safari", 58]] },
  { d: "Day 3", stops: [["Temple of the Tooth, Kandy", 77], ["Royal Botanic Gardens", 35]] },
  { d: "Day 4", stops: [["Kandy → Ella scenic train", 64], ["Ella town", 48]] },
  { d: "Day 5", stops: [["Nine Arch Bridge", 64], ["Little Adam's Peak", 39]] },
] as const;

function Itinerary() {
  const { toast } = useDemo();
  const [fixed, setFixed] = useState<string[]>([]);
  return (
    <>
      <H title="Your 5-day itinerary" sub="Busyness score for every stop. 80 or more triggers a swap" right={<Btn onClick={() => { setFixed(["Sigiriya Rock"]); toast("Sigiriya swapped for Pidurangala at sunrise"); }}><Sparkles size={15} /> Optimise for crowds</Btn>} />
      <div className="space-y-3">
        {DAYS.map((day, i) => (
          <motion.div key={day.d} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
            <Card>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Calendar size={15} className="text-[var(--demo)]" />{day.d}</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {day.stops.map(([name, crowd]) => {
                  const ok = fixed.includes(name);
                  const level = ok ? 38 : crowd;
                  return (
                    <div key={name} className="flex items-center justify-between gap-3 rounded-lg bg-current/5 px-3 py-2 text-sm">
                      <span className="flex items-center gap-2"><MapPin size={14} />{ok ? "Pidurangala Rock" : name}{ok && <Pill tone="green">06:00</Pill>}</span>
                      <Pill tone={level > 80 ? "red" : level > 55 ? "amber" : "green"}><Users size={11} />{level}%</Pill>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  );
}

const SITES = ["Sigiriya Rock", "Pidurangala Rock", "Temple of the Tooth", "Galle Fort", "Nine Arch Bridge", "Mirissa Beach"];

/** The project's rule-based score, simplified: peak season, a weekday, default peak hours. */
function busyness(site: string, hour: number) {
  let b = 55 + 18;
  if ([10, 11, 14, 15].includes(hour)) b += 20;
  else if (hour < 7 || hour > 17) b -= 15;
  if (site.startsWith("Sigiriya") && hour >= 9 && hour <= 12) b += 15;
  if (site.startsWith("Pidurangala") && hour <= 7) b -= 20;
  return clamp(b, 5, 98);
}

function Crowds() {
  const [hour, setHour] = useState(10);
  return (
    <>
      <H title="Crowd estimates" sub="A rule-based score, not live sensor data. Drag to change the hour" right={<Pill>{String(hour).padStart(2, "0")}:00</Pill>} />
      <input aria-label="Hour of day" type="range" min={5} max={19} value={hour} onChange={(e) => setHour(+e.target.value)} className="mb-5 w-full accent-[var(--demo)]" />
      <div className="grid gap-3 sm:grid-cols-2">
        {SITES.map((s) => {
          const v = busyness(s, hour);
          return (
            <Card key={s}>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><MapPin size={14} className="text-[var(--demo)]" />{s}</span>
                <span className="font-semibold tabular-nums">{v}</span>
              </div>
              <Progress value={v} className="mt-3" />
              <p className="mt-2 text-xs opacity-60">{v >= 80 ? "Very High" : v >= 60 ? "High" : v >= 40 ? "Moderate" : "Low"}</p>
            </Card>
          );
        })}
      </div>
    </>
  );
}

const OPS = [
  { n: "Sample Safari Co.", t: "Jeep safari · Yala", p: 85, r: 4.9 },
  { n: "Sample Kandy Walks", t: "Guided walk · Kandy", p: 18, r: 4.8 },
  { n: "Sample Ocean Tours", t: "Whale watching · Mirissa", p: 55, r: 4.7 },
  { n: "Sample Ella Trails", t: "Hiking guide · Ella", p: 25, r: 4.9 },
];

function Market() {
  const [book, setBook] = useState<(typeof OPS)[number] | null>(null);
  return (
    <>
      <H title="Local operators" sub="Admins review each operator first. Sample listings, simulated WhatsApp" />
      <div className="grid gap-3 sm:grid-cols-2">
        {OPS.map((o) => (
          <Card key={o.n}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5 font-medium">{o.n}<BadgeCheck size={15} className="text-[var(--demo)]" /></div>
                <div className="mt-1 text-xs opacity-60">{o.t}</div>
              </div>
              <span className="flex items-center gap-1 text-sm"><Star size={13} className="fill-amber-400 text-amber-400" />{o.r}</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-semibold">${o.p}<span className="text-xs font-normal opacity-60"> / person</span></span>
              <Btn small onClick={() => setBook(o)}><MessageCircle size={13} /> Book</Btn>
            </div>
          </Card>
        ))}
      </div>
      <AnimatePresence>
        {book && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBook(null)} className="absolute inset-0 z-10 grid place-items-center bg-black/60 p-4">
            <motion.div initial={{ y: 30, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-sm overflow-hidden rounded-2xl bg-[#0b141a] text-white">
              <div className="bg-[#202c33] px-4 py-3 text-sm font-medium">{book.n} <span className="text-xs opacity-60">· WhatsApp</span></div>
              <div className="space-y-2 p-4 text-sm">
                <div className="ml-auto max-w-[85%] rounded-lg bg-[#005c4b] px-3 py-2">Hi! Booking via CeylonGuide: {book.t}, 4 people, Thu 14 Jan. Ref CG-4821AB3F.</div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="max-w-[85%] rounded-lg bg-[#202c33] px-3 py-2">Confirmed ✅ Pickup at 5:30 am from your hotel. See you!</motion.div>
              </div>
              <div className="p-4 pt-0"><Btn className="w-full" onClick={() => setBook(null)}>Done</Btn></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Admin() {
  const hist = [41, 43, 42, 45, 47, 46, 49, 52, 51, 54, 57, 58];
  const fc = [...hist, 60, 61, 63, 62, 60, 57, 55, 53];
  return (
    <>
      <H title="Arrival forecast" sub="National weekly arrivals, 8 weeks ahead" right={<Pill tone="amber">Trained on synthetic data</Pill>} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="MAE" value={609.29} decimals={2} />
        <Stat label="MAPE" value={2.5} decimals={1} suffix="%" />
        <Stat label="Better than seasonal-naive" value={73.8} decimals={1} suffix="%" />
      </div>
      <Card className="mt-4">
        <div className="mb-2 flex justify-between text-sm">Weekly arrivals (illustrative curve) <Pill>forecast dashed</Pill></div>
        <Line data={fc} dashedFrom={hist.length - 1} height={220} />
      </Card>
      <p className="mt-4 text-sm opacity-70">Metrics come from the project&apos;s model card. The training series is synthetic, shaped like SLTDA arrivals, so real-world error will differ.</p>
    </>
  );
}

export default function CeylonGuideDemo() {
  return (
    <DemoShell
      app={{ name: "CeylonGuide", domain: "ceylonguide-demo", accent: "#2dd4bf", logo: Compass }}
      layout="topnav"
      pages={[
        { id: "plan", label: "Plan", icon: Sparkles, render: () => <Plan /> },
        { id: "itinerary", label: "Itinerary", icon: Calendar, render: () => <Itinerary /> },
        { id: "crowds", label: "Crowds", icon: Users, render: () => <Crowds /> },
        { id: "market", label: "Marketplace", icon: Store, render: () => <Market /> },
        { id: "admin", label: "Admin", icon: LayoutDashboard, render: () => <Admin /> },
      ]}
    />
  );
}
