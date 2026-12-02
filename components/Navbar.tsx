"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSON } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "/demos", label: "Demos" },
  { href: "#teams", label: "Teams" },
  { href: "#publications", label: "Research" },
  { href: "#open-source", label: "Open Source" },
  { href: "#writing", label: "Writing" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-text hover:text-accent transition-colors"
        >
          TF<span className="text-accent">.</span>
        </a>

        <ul className="hidden xl:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-text-muted hover:text-accent transition-colors tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden xl:flex items-center gap-2">
          <a href={PERSON.resume} className="border border-accent/60 px-3 py-1.5 text-xs uppercase tracking-wider text-accent hover:bg-accent/10 transition-colors">
            Resume
          </a>
          <a href={PERSON.cv} target="_blank" rel="noopener" className="border border-accent/60 px-3 py-1.5 text-xs uppercase tracking-wider text-accent hover:bg-accent/10 transition-colors">
            CV
          </a>
        </div>

        <button
          className="xl:hidden text-text"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="xl:hidden border-t border-border bg-bg/95 backdrop-blur-md"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-text-muted hover:text-accent transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="flex gap-6 border-t border-border pt-4 text-accent">
                <a href={PERSON.resume}>Resume</a>
                <a href={PERSON.cv} target="_blank" rel="noopener">
                  CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
