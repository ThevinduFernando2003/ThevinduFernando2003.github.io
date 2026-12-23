"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown, FileText, Mail } from "lucide-react";
import SocialIcon from "./SocialIcon";
import { PERSON, SOCIALS } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient mesh */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="mesh-blob absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[100px]" />
        <div
          className="mesh-blob absolute top-1/3 -right-24 h-[22rem] w-[22rem] rounded-full bg-cyan-700/20 blur-[90px]"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="mesh-blob absolute -bottom-20 left-1/3 h-[18rem] w-[18rem] rounded-full bg-accent/5 blur-[80px]"
          style={{ animationDelay: "-12s" }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">
        <div className="text-center md:text-left">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm tracking-[0.25em] uppercase text-accent"
        >
          Software Engineer Intern · CSE, University of Moratuwa
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
        >
          Thevindu
          <br />
          <span className="text-accent">Fernando</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg md:text-xl text-text-muted leading-relaxed mx-auto md:mx-0"
        >
          Building intelligent systems and scalable full-stack applications —
          ML research, open-source contributor and national-level swimmer from
          Colombo, Sri Lanka.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row flex-wrap items-center gap-4 justify-center md:justify-start"
        >
          <a
            href="/projects/"
            className="group inline-flex items-center gap-2 bg-accent text-bg px-7 py-3.5 font-medium hover:scale-[1.03] transition-transform"
          >
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href={PERSON.resume}
            className="inline-flex items-center gap-2 border border-accent/60 text-accent px-7 py-3.5 hover:bg-accent/10 transition-colors"
          >
            <FileText size={16} />
            Resume
          </a>
          <a
            href={PERSON.cv}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 border border-accent/60 text-accent px-7 py-3.5 hover:bg-accent/10 transition-colors"
          >
            <FileDown size={16} />
            View CV
          </a>
          <a
            href="/contact/"
            className="inline-flex items-center gap-2 border border-border-hover text-text px-7 py-3.5 hover:border-accent hover:text-accent transition-colors"
          >
            <Mail size={16} />
            Contact
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start"
          aria-label="Profiles"
        >
          {SOCIALS.map((s) => (
            <li key={s.key}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Thevindu Fernando on ${s.label}`}
                title={s.label}
                className="flex h-10 w-10 items-center justify-center border border-border text-text-muted hover:border-accent hover:text-accent transition-colors"
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-56 sm:w-64 md:w-72"
        >
          <div className="absolute -inset-3 border border-accent/30 rotate-3" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PERSON.photo}
            alt="Thevindu Fernando — portrait"
            width={700}
            height={900}
            fetchPriority="high"
            className="relative w-full aspect-[7/9] object-cover border border-border"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-text-dim p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
