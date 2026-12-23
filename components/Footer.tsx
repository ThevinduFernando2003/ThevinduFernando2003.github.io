import Link from "next/link";
import VisitCounter from "@/components/VisitCounter";
import SocialIcon from "@/components/SocialIcon";
import { NAV_LINKS } from "@/lib/nav";
import { SOCIALS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-text-muted">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-accent transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
        <ul className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Profiles">
          {SOCIALS.map((s) => (
            <li key={s.key}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Thevindu Fernando on ${s.label}`}
                title={s.label}
                className="flex h-9 w-9 items-center justify-center border border-border text-text-muted hover:border-accent hover:text-accent transition-colors"
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-dim">
          <p>© {new Date().getFullYear()} Thevindu Fernando · Colombo, Sri Lanka</p>
          <VisitCounter />
          <p className="font-[family-name:var(--font-display)] tracking-wide">
            TF<span className="text-accent">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
