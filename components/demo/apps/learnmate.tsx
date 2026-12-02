"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Brain, FileText, GraduationCap, Layers, MessageSquare, RefreshCw, Upload } from "lucide-react";
import { Btn, Card, Chat, DemoShell, H, Pill, Progress, Stat, Steps, Table, matcher, useDemo, useStepper } from "../kit";

const DOCS = [
  { name: "Constitution — Chapter III (Fundamental Rights).pdf", pages: 42, chunks: 318, topic: "Constitutional Law" },
  { name: "Law of Contract — Lecture 4 (Roman-Dutch causa).pptx", pages: 27, chunks: 141, topic: "Contract" },
  { name: "Penal Code — General Exceptions.docx", pages: 19, chunks: 96, topic: "Criminal Law" },
  { name: "Delict — Aquilian action notes.pdf", pages: 33, chunks: 204, topic: "Delict" },
];

function Library() {
  const { go } = useDemo();
  return (
    <>
      <H title="Your study library" sub="Everything you uploaded, indexed for grounded answers" right={<Btn onClick={() => go("upload")}><Upload size={15} /> Upload notes</Btn>} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Documents" value={4} icon={FileText} />
        <Stat label="Indexed chunks" value={759} icon={Layers} />
        <Stat label="Average judge score" value={84} suffix=" / 100" icon={GraduationCap} />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {DOCS.map((d) => (
          <Card key={d.name} onClick={() => go("ask")}>
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--demo)]/15 text-[var(--demo)]"><FileText size={18} /></span>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{d.name}</div>
                <div className="mt-1 flex flex-wrap gap-2 text-xs opacity-60">{d.pages} pages · {d.chunks} chunks</div>
                <div className="mt-2"><Pill>{d.topic}</Pill></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

const PIPE = ["Extract text (PDF / Word / PowerPoint / LaTeX)", "Clean headers, footers and page numbers", "Split into chunks (size 900, overlap 150)", "Embed chunks (all-MiniLM-L6-v2)", "Store vectors in Qdrant", "Write summary (Qwen 2.5 3B), graded by Llama 3.2 3B"];

function UploadPage() {
  const { toast, go } = useDemo();
  const s = useStepper(PIPE.length, 750);
  const [drag, setDrag] = useState(false);
  return (
    <>
      <H title="Upload lecture notes" sub="Drop a file — it is parsed, chunked and indexed for search" />
      <div className="grid gap-5 lg:grid-cols-2">
        <motion.div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); s.start(); }}
          onClick={() => !s.running && s.start()}
          animate={{ scale: drag ? 1.02 : 1 }}
          className={`grid h-64 cursor-pointer place-items-center rounded-xl border-2 border-dashed text-center transition ${drag ? "border-[var(--demo)] bg-[var(--demo)]/10" : "border-current/20"}`}
        >
          <div>
            <Upload className="mx-auto text-[var(--demo)]" size={34} />
            <p className="mt-3 text-sm font-medium">Drop a file or click to use the sample</p>
            <p className="mt-1 text-xs opacity-60">Sample: “Administrative Law — Writs.pdf” (24 pages)</p>
          </div>
        </motion.div>
        <Card>
          <div className="mb-4 flex items-center justify-between text-sm font-medium">
            Ingestion pipeline {s.done ? <Pill tone="green">Indexed</Pill> : s.running ? <Pill tone="amber">Running</Pill> : <Pill tone="muted">Idle</Pill>}
          </div>
          <Steps steps={PIPE} at={s.at < 0 ? -1 : s.at} />
          <Progress value={s.at < 0 ? 0 : (s.at / PIPE.length) * 100} className="mt-5" />
          <AnimatePresence>
            {s.done && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-lg bg-[var(--demo)]/10 p-3 text-sm">
                <b>Summary:</b> Writs of certiorari, mandamus and prohibition let courts review public decisions for illegality, irrationality and procedural impropriety. 187 chunks indexed.
                <div className="mt-3 flex gap-2">
                  <Btn small onClick={() => go("ask")}>Ask about it</Btn>
                  <Btn small ghost onClick={() => { toast("Quiz generated: 10 questions"); go("quiz"); }}>Make a quiz</Btn>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </>
  );
}

const scored = (src: string, score: number, note?: string) => (
  <div className="space-y-1 text-[11px]">
    <div className="flex items-center gap-2 opacity-80"><BookOpen size={12} /> {src}</div>
    <div className="flex flex-wrap items-center gap-2"><Pill tone="green">Judge {score} / 100 · passed</Pill>{note && <span className="opacity-60">{note}</span>}</div>
  </div>
);
const answers = matcher(
  [
    { keys: ["article 12", "equal"], answer: { text: "Article 12(1) says all persons are equal before the law and are entitled to the equal protection of the law. Article 12(2) bars discrimination on grounds such as race, religion, language, caste, sex, political opinion or place of birth.", meta: scored("Constitution — Chapter III, p.4", 91) } },
    { keys: ["consideration", "causa", "contract"], answer: { text: "Sri Lankan contract law follows Roman-Dutch law, so a contract needs a 'causa' (a serious and deliberate reason) instead of English-style consideration.", meta: scored("Law of Contract — Lecture 4, slide 12", 83, "attempt 2 of 2 — first try scored 58 and was rewritten") } },
    { keys: ["summar", "delict", "aquilian"], answer: { text: "The Aquilian action needs: (1) a wrongful act, (2) fault, (3) causation, (4) patrimonial loss. It compensates financial loss.", meta: scored("Delict — Aquilian action notes, p.2", 88) } },
  ],
  { text: "Nothing in your notes matches this, so the real app would answer from the model's general knowledge. This scripted demo has no live model.", meta: <Pill tone="amber">Not scored — no source text to check against</Pill> },
);

function Ask() {
  return (
    <>
      <H title="Ask your notes" sub="Qwen 2.5 3B writes, Llama 3.2 3B grades. 70 or more passes." right={<Pill>Writer + judge</Pill>} />
      <Chat
        botName="LearnMate"
        greeting="Hi! I've read your 4 documents. Ask about them and I'll cite the page. A second model grades each grounded answer."
        suggestions={["What does Article 12 say about equality?", "Do contracts need consideration in Sri Lanka?", "Summarise the Aquilian action", "Who won the 2023 cricket world cup?"]}
        reply={answers}
      />
    </>
  );
}

const QUIZ = [
  { q: "Within what time must a fundamental-rights petition be filed under Article 126?", o: ["Two weeks", "One month", "Three months", "One year"], a: 1 },
  { q: "Sri Lankan contract law is mainly based on…", o: ["English common law", "Roman-Dutch law", "Kandyan law", "Thesawalamai"], a: 1 },
  { q: "Which is NOT an element of the Aquilian action?", o: ["Fault", "Causation", "Patrimonial loss", "Written contract"], a: 3 },
  { q: "Article 12(1) guarantees…", o: ["Freedom of speech", "Equality before the law", "Right to vote", "Freedom of movement"], a: 1 },
];

function Quiz() {
  const { toast } = useDemo();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUIZ.length;
  const q = QUIZ[i];
  return (
    <>
      <H title="Practice quiz" sub="MCQs generated from your notes" right={<Pill>{done ? "Finished" : `Question ${i + 1} / ${QUIZ.length}`}</Pill>} />
      <Progress value={(i / QUIZ.length) * 100} className="mb-5" />
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="py-10 text-center">
              <GraduationCap className="mx-auto text-[var(--demo)]" size={40} />
              <div className="mt-3 text-3xl font-semibold">{score} / {QUIZ.length}</div>
              <p className="mt-1 text-sm opacity-60">Questions generated from your notes</p>
              <Btn className="mt-5" onClick={() => { setI(0); setScore(0); setPick(null); }}><RefreshCw size={14} /> Try again</Btn>
            </Card>
          </motion.div>
        ) : (
          <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <Card>
              <p className="font-medium">{q.q}</p>
              <div className="mt-4 grid gap-2">
                {q.o.map((o, k) => {
                  const state = pick === null ? "" : k === q.a ? "border-emerald-500 bg-emerald-500/10" : k === pick ? "border-red-500 bg-red-500/10" : "opacity-50";
                  return (
                    <button key={o} disabled={pick !== null} onClick={() => { setPick(k); if (k === q.a) { setScore((s) => s + 1); toast("Correct!"); } else toast("Not quite — see the source", "warn"); }}
                      className={`rounded-lg border border-current/15 px-4 py-2.5 text-left text-sm transition hover:border-[var(--demo)] ${state}`}>
                      {String.fromCharCode(65 + k)}. {o}
                    </button>
                  );
                })}
              </div>
              {pick !== null && <div className="mt-4 flex justify-end"><Btn onClick={() => { setI(i + 1); setPick(null); }}>Next</Btn></div>}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const POINTS = [
  "Article 126 gives the Supreme Court sole jurisdiction over fundamental-rights violations by executive or administrative action.",
  "A fundamental-rights petition must be filed within one month of the infringement.",
  "Article 12(1) guarantees equality before the law and equal protection of the law.",
  "Roman-Dutch contract law asks for causa, not consideration.",
];

function KeyPoints() {
  return (
    <>
      <H title="Key points" sub="Generated from your document, then graded" right={<Pill tone="green">Judge 86 / 100</Pill>} />
      <div className="space-y-3">
        {POINTS.map((t, i) => (
          <motion.div key={t} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}>
            <Card className="flex gap-3 text-sm leading-relaxed">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[var(--demo)]/15 text-xs font-bold text-[var(--demo)]">{i + 1}</span>
              {t}
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  );
}

/** Numbers copied from model-Thevindu/04_docs/model_card.md in LearnMateAI/project. */
function ModelLab() {
  const bad = <Pill tone="red">Fail</Pill>;
  const ok = <Pill tone="green">Pass</Pill>;
  return (
    <>
      <H title="Model lab" sub="Real results from the project's model card (test split, 15 Aug 2026)" right={<Pill tone="red">Not promoted</Pill>} />
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Stat label="Training pairs" value={1590} icon={Layers} />
        <Stat label="Optimizer steps" value={597} icon={Brain} />
        <Stat label="Training time" value={93.7} decimals={1} suffix=" min" />
      </div>
      <Table
        head={["Metric", "LoRA (Qwen 2.5 1.5B)", "Gate", "Result"]}
        rows={[
          ["Accuracy (LLM judge)", "0.557", "at least 0.70", bad],
          ["Groundedness", "0.877", "at least 0.85", ok],
          ["Hallucination rate", "0.123", "at most 0.15", ok],
          ["Latency p95 (Colab T4)", "16.4 s", "at most 8 s", bad],
          ["Accuracy vs gpt-4o-mini", "0.557 vs 0.871", "must beat it", bad],
        ]}
      />
      <p className="mt-4 text-sm opacity-70">The adapter failed the promotion gate, so the app runs the stock Qwen 2.5 3B model instead.</p>
    </>
  );
}

export default function LearnMateDemo() {
  return (
    <DemoShell
      app={{ name: "LearnMate AI", domain: "learnmate-demo", accent: "#818cf8", logo: GraduationCap, light: true }}
      pages={[
        { id: "library", label: "Library", icon: BookOpen, render: () => <Library /> },
        { id: "upload", label: "Upload", icon: Upload, render: () => <UploadPage /> },
        { id: "ask", label: "Ask", icon: MessageSquare, render: () => <Ask /> },
        { id: "quiz", label: "Quiz", icon: GraduationCap, render: () => <Quiz /> },
        { id: "key-points", label: "Key points", icon: Layers, render: () => <KeyPoints /> },
        { id: "model-lab", label: "Model lab", icon: Brain, render: () => <ModelLab /> },
      ]}
    />
  );
}
