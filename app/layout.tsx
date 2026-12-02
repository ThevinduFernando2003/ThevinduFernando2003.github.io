import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { EMAILS, FEATURED_VIDEO, PERSON, SAME_AS, SITE_URL } from "@/lib/site";

const syne = Syne({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const TITLE = "Thevindu Fernando — Software Engineer & CSE Undergraduate, University of Moratuwa";

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Thevindu Fernando" },
  description: PERSON.description,
  applicationName: "Thevindu Fernando",
  keywords: [
    "Thevindu Fernando",
    "W. Thevindu Fernando",
    "Thevindu Fernando University of Moratuwa",
    "Thevindu Fernando Ananda College",
    "Thevindu Fernando swimmer",
    "Thevindu Fernando Vendix AI",
    "Thevindu Fernando Axienta",
    "Software Engineer Sri Lanka",
    "Computer Science and Engineering",
    "Machine Learning",
    "MERCon 2026",
    "Cyclone Ditwah Colombo Stock Exchange",
    "LearnMate AI",
    "CeylonGuide AI",
    "MedBridge AI",
    "Park Ceylon",
  ],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  alternates: { canonical: "/" },
  verification: { google: "FKiyh_JmLr2TFf724cds2HPf9O3tUcPLNLGo6clAApY" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    firstName: "Thevindu",
    lastName: "Fernando",
    username: "ThevinduFernando2003",
    title: TITLE,
    description: PERSON.description,
    url: SITE_URL,
    siteName: "Thevindu Fernando",
    locale: "en_US",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Thevindu Fernando" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: PERSON.description,
    images: ["/og-image.jpg"],
  },
  icons: { icon: "/favicon.svg", apple: "/images/profile/thevindu-fernando.jpg" },
  other: { referrer: "strict-origin-when-cross-origin" },
};

const personId = `${SITE_URL}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: PERSON.name,
      alternateName: [PERSON.fullName, "W.T.D. Fernando", "Thevindu", "ThevinduFernando2003"],
      givenName: "Thevindu",
      familyName: "Fernando",
      url: SITE_URL,
      image: `${SITE_URL}${PERSON.photo}`,
      email: `mailto:${EMAILS.personal}`,
      jobTitle: "Software Engineer Intern",
      description: PERSON.description,
      worksFor: [
        { "@type": "Organization", name: "Axienta (Pvt) Ltd" },
        { "@type": "Organization", name: "Vendix AI (Pvt) Ltd" },
      ],
      memberOf: [
        { "@type": "Organization", name: "IEEE Computational Intelligence Society — University of Moratuwa Student Branch" },
      ],
      affiliation: [
        { "@type": "CollegeOrUniversity", name: "University of Moratuwa", url: "https://uom.lk" },
        { "@type": "Organization", name: "IEEE Computational Intelligence Society — University of Moratuwa Student Branch" },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of Moratuwa", department: "Department of Computer Science & Engineering", sameAs: "https://en.wikipedia.org/wiki/University_of_Moratuwa" },
        { "@type": "HighSchool", name: "Ananda College, Colombo", sameAs: "https://en.wikipedia.org/wiki/Ananda_College" },
      ],
      address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
      nationality: { "@type": "Country", name: "Sri Lanka" },
      knowsAbout: [
        "Software Engineering", "Full-Stack Development", "Artificial Intelligence", "Machine Learning", "Large Language Models",
        "Retrieval-Augmented Generation", "Software Quality Assurance", "Python", "TypeScript", "React",
        "Next.js", "FastAPI", "Flutter", "C++", "Event Study", "Competitive Programming", "Competitive Swimming",
      ],
      award: [
        "Best Paper Award nominee — MERCon 2026",
        "Top 30 — Hemas AITHON 2026",
        "University Colours for Swimming — University of Moratuwa (2024, 2025)",
        "1st Place 400m Freestyle — XLVI National Sports Festival",
        "Fritz Kunz Memorial Challenge Trophy — Ananda College",
        "Ananda Padma Award for Swimming — Ananda College",
      ],
      sameAs: SAME_AS,
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: TITLE,
      mainEntity: { "@id": personId },
      inLanguage: "en",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Thevindu Fernando",
      author: { "@id": personId },
    },
    {
      "@type": "ScholarlyArticle",
      headline:
        "Impact of Cyclone Ditwah on the Colombo Stock Exchange: An Event Study on Market Reactions to Natural Disasters",
      author: { "@id": personId },
      datePublished: "2026",
      publisher: { "@type": "Organization", name: "MERCon 2026 — Moratuwa Engineering Research Conference" },
      url: `${SITE_URL}/papers/cyclone-ditwah-cse-event-study.pdf`,
    },
    {
      "@type": "VideoObject",
      name: FEATURED_VIDEO.title,
      description: "Thevindu Fernando receiving the Fritz Kunz Memorial Challenge Trophy at the Ananda College Annual Prize Giving 2023.",
      thumbnailUrl: `https://i.ytimg.com/vi/${FEATURED_VIDEO.id}/hqdefault.jpg`,
      embedUrl: `https://www.youtube.com/embed/${FEATURED_VIDEO.id}`,
      contentUrl: FEATURED_VIDEO.url,
      uploadDate: "2026-06-15T02:07:28-07:00",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="antialiased font-[family-name:var(--font-body)]">{children}</body>
    </html>
  );
}
