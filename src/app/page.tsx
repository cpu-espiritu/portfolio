import Link from "next/link";
import { projects } from "@/lib/projects";

const interests = [
  "Machine learning",
  "Medical AI & imaging",
  "Time-series modelling",
  "Learning science",
  "Full-stack development",
  "Data visualization",
];

const experience = [
  {
    role: "AI Research Intern",
    org: "University of Birmingham",
    period: "Jun 2026 — Present",
    detail:
      "Own Stage 1 of a multi-stage NHS research programme predicting treatment response in wet AMD. Adapted RETFound (a ViT-Large retinal foundation model) to detect intraretinal fluid, subretinal fluid, and pigment epithelial detachment from OCT scans; ran an ablation across four fine-tuning strategies and enforced eye-level train/test splits across 3,049 B-scans from 156 eyes to remove patient-level leakage.",
  },
  {
    role: "President",
    org: "Filipino Society, University of Birmingham",
    period: "Sep 2024 — Jul 2025",
    detail:
      "Led a 9-person committee and acted as the main representative to the student union. Drove a 500% increase in sponsorships, 200% budget growth, and record membership, while running event logistics, risk assessments, and collaborations with societies across the UK.",
  },
  {
    role: "Software Engineering Job Simulation",
    org: "JPMorgan Chase (Forage)",
    period: "Jul 2024",
    detail:
      "Restored web-app functionality by debugging and refactoring repository files, and built a real-time data-visualisation dashboard with Perspective for monitoring financial feeds. Worked with Agile workflows, Git version control, and API integration.",
  },
  {
    role: "Social Secretary",
    org: "Filipino Society, University of Birmingham",
    period: "Dec 2023 — Jul 2024",
    detail:
      "Planned cross-society events and served as the main point of communication, briefing committees on logistics. Created promotional content and semester event timelines that grew the society's following by over 15%.",
  },
  {
    role: "Kitchen Assistant",
    org: "J D Wetherspoon",
    period: "Jul 2023 — Oct 2023",
    detail:
      "Supported kitchen operations by restocking ingredients and equipment and keeping a clean, organised workspace. Adhered to food safety and hygiene regulations throughout preparation and storage, working collaboratively with the kitchen team to maintain high standards.",
  },
  {
    role: "Student Ambassador",
    org: "St Brendan's Sixth Form College",
    period: "Oct 2022 — Jul 2023",
    detail:
      "Toured prospective students and parents around campus on open days, and delivered A-Level Chemistry and Physics overview presentations — including simplified practical demonstrations — to help GCSE students understand the courses.",
  },
];

const education = [
  {
    school: "University of Birmingham",
    credential: "BSc Computer Science",
    period: "2024 — Present",
    detail: "Coursework spanning AI/ML, algorithms, and software engineering.",
  },
  {
    school: "St Brendan's Sixth Form College",
    credential: "A-Levels: Computer Science, Chemistry, Physics",
    period: "2021 — 2023",
    detail: "Foundation in computing and the sciences.",
  },
];

/* ---------- Small inline SVG icons (no emoji as icons) ---------- */

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto w-full max-w-3xl border-t border-border px-6 py-20 sm:py-24"
    >
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-accent-strong">
          {label}
        </span>
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      {/* Sticky minimal nav */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-sm">
        <nav className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-display text-sm font-semibold tracking-tight">
            Paulino Espiritu<span className="text-accent-strong">.</span>
          </Link>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#work" className="transition-colors hover:text-foreground">
              Work
            </a>
            <a href="#experience" className="hidden transition-colors hover:text-foreground sm:inline">
              Experience
            </a>
            <a
              href="#contact"
              className="rounded-full bg-primary px-4 py-1.5 font-medium text-on-primary transition-colors hover:bg-accent hover:text-on-accent"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-3xl flex-col justify-center px-6 py-24 sm:py-32">
        <p className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-accent-strong">
          AI &amp; Machine Learning
        </p>
        <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
          I build machine learning
          <br />
          that holds up
          <span className="text-accent-strong">.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          I&apos;m a Computer Science student and AI researcher working on medical
          imaging and applied machine learning. I care about rigorous evaluation —
          honest baselines, no data leakage, and results you can trust. Below: what
          I&apos;m into, where I&apos;ve worked, and a few projects with full case
          studies.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#work"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-on-primary transition-colors hover:bg-accent hover:text-on-accent"
          >
            View work
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 font-medium transition-colors hover:border-foreground"
          >
            Get in touch
          </a>
        </div>
      </section>

      {/* Education */}
      <Section id="education" label="01" title="Education">
        <ol className="flex flex-col">
          {education.map((ed, i) => (
            <li
              key={ed.school}
              className={`grid gap-1 py-6 sm:grid-cols-[1fr_2fr] sm:gap-8 ${
                i > 0 ? "border-t border-border" : ""
              }`}
            >
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {ed.period}
                </p>
                <p className="mt-1 font-display font-semibold">{ed.school}</p>
              </div>
              <div>
                <p className="font-medium">{ed.credential}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {ed.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Experience */}
      <Section id="experience" label="02" title="Experience">
        <ol className="flex flex-col">
          {experience.map((job, i) => (
            <li
              key={job.org}
              className={`grid gap-1 py-6 sm:grid-cols-[1fr_2fr] sm:gap-8 ${
                i > 0 ? "border-t border-border" : ""
              }`}
            >
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {job.period}
                </p>
                <p className="mt-1 font-display font-semibold">{job.org}</p>
              </div>
              <div>
                <p className="font-medium">{job.role}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {job.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Projects */}
      <Section id="work" label="03" title="Selected work">
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  {project.year}
                </span>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link href={`/projects/${project.slug}`} className="flex-1">
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </Link>

              <div className="mt-6 flex items-center gap-4 text-sm font-medium">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-accent-strong transition-colors hover:text-accent-hover"
                >
                  Case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Interests & skills */}
      <Section id="interests" label="04" title="Interests & skills">
        <ul className="flex flex-wrap gap-3">
          {interests.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm text-card-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* Contact */}
      <Section id="contact" label="05" title="Get in touch">
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          I&apos;m open to new work and collaborations. The fastest way to reach me
          is email — I read everything.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="mailto:paulinoespiritu25@gmail.com"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent transition-colors hover:bg-accent-hover"
          >
            paulinoespiritu25@gmail.com
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a
              href="https://github.com/cpu-espiritu"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/paulino-espiritu-721386283/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Section>

      <footer className="mx-auto w-full max-w-3xl border-t border-border px-6 py-10">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Paulino Espiritu. Built with Next.js.
        </p>
      </footer>
    </div>
  );
}
