"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import { Briefcase, FileDown, GraduationCap, Mail, Send } from "lucide-react";
import VisitCounter from "@/components/VisitCounter";
import SocialIcon from "./SocialIcon";
import { EMAILS, PERSON, SOCIALS } from "@/lib/site";

const emailRows = [
  { icon: Mail, label: "Personal", value: EMAILS.personal },
  { icon: GraduationCap, label: "University", value: EMAILS.university },
  { icon: Briefcase, label: "Work · Vendix AI", value: EMAILS.work },
];

export default function Contact() {
  // Static hosting has no backend, so the form opens the visitor's mail app
  // with the message pre-filled instead of pretending to send it.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Portfolio enquiry from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAILS.personal}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-bg-elevated">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm tracking-[0.25em] uppercase text-accent mb-3">Contact</p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-5">
              Let&apos;s build something
              <br />
              <span className="text-text-muted">worth shipping.</span>
            </h2>
            <p className="text-text-muted leading-relaxed max-w-md">
              Based in Colombo, Sri Lanka. Open to internships, research
              collaborations and engineering projects.
            </p>

            <ul className="mt-8 space-y-3">
              {emailRows.map(({ icon: Icon, label, value }) => (
                <li key={value} className="flex items-center gap-3 text-sm">
                  <Icon size={16} className="text-accent shrink-0" aria-hidden />
                  <span className="text-text-dim w-24 sm:w-32 shrink-0 text-xs sm:text-sm">{label}</span>
                  <a href={`mailto:${value}`} className="text-text-muted hover:text-accent break-all">
                    {value}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={PERSON.cv}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex items-center gap-2 bg-accent text-bg px-5 py-2.5 text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              <FileDown size={16} /> One-page CV (PDF)
            </a>
            <a
              href={PERSON.resume}
              className="mt-3 sm:ml-3 inline-flex items-center gap-2 border border-accent/60 text-accent px-5 py-2.5 text-sm font-medium hover:bg-accent/10 transition-colors"
            >
              Full resume
            </a>

            <h3 className="mt-10 text-xs uppercase tracking-widest text-text-dim">Find me online</h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="flex items-center gap-3 border border-border px-4 py-3 text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
                  >
                    <SocialIcon name={s.key} />
                    <span>
                      <span className="block text-text">{s.label}</span>
                      <span className="block text-xs text-text-dim">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="border border-border bg-bg p-6 md:p-8 space-y-5 self-start"
          >
            {[
              { id: "name", label: "Name", type: "text", auto: "name", ph: "Your name" },
              { id: "email", label: "Email", type: "email", auto: "email", ph: "you@example.com" },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-xs uppercase tracking-wider text-text-dim mb-2">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required
                  maxLength={120}
                  autoComplete={f.auto}
                  className="w-full bg-bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder={f.ph}
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-wider text-text-dim mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                maxLength={4000}
                className="w-full bg-bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="What are you working on?"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-accent text-bg px-6 py-3 text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              <Send size={15} /> Send via email
            </button>
            <p className="text-[11px] text-text-dim">Opens your email app with the message ready to send.</p>
          </motion.form>
        </div>

        <footer className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-dim">
          <p>© {new Date().getFullYear()} Thevindu Fernando · Colombo, Sri Lanka</p>
          <VisitCounter />
          <p className="font-[family-name:var(--font-display)] tracking-wide">
            TF<span className="text-accent">.</span>
          </p>
        </footer>
      </div>
    </section>
  );
}
