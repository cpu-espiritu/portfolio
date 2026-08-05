import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.title} — Case study`, description: project.summary };
}

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Prose({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-semibold tracking-tight">{heading}</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>
    </section>
  );
}

function BulletList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-semibold tracking-tight">{heading}</h2>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-muted-foreground">
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span className="text-lg leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto w-full max-w-4xl px-6 py-4">
          <Link
            href="/#work"
            className="text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to work
          </Link>
        </div>
      </header>

      <article className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent-strong">
          Case study · {project.year}
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        {/* Meta + links */}
        <div className="mt-10 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Role
            </p>
            <p className="mt-1 text-lg font-medium">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Stack
            </p>
            <p className="mt-1 text-lg font-medium">{project.stack.join(", ")}</p>
          </div>
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Links
            </p>
            <div className="mt-1 flex flex-col gap-1 text-base font-medium">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent-strong transition-colors hover:text-accent-hover"
                >
                  Live demo <ArrowUpRight />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  Source <ArrowUpRight />
                </a>
              )}
              {!project.demoUrl && !project.repoUrl && (
                <span className="text-muted-foreground">Available on request</span>
              )}
            </div>
          </div>
        </div>

        {/* By the numbers */}
        {cs?.metrics && (
          <section className="mt-12">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-5">
              {cs.metrics.map((m) => (
                <div key={m.label} className="flex flex-col gap-1 bg-card p-5">
                  <dt className="order-2 text-sm leading-snug text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="order-1 font-display text-4xl font-bold tracking-tight text-accent-strong">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Highlights */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Highlights</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span className="text-lg leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Narrative case study — only the sections that exist */}
        {cs && (
          <div className="mt-12 flex flex-col gap-12">
            {cs.context && <Prose heading="Context & Problem">{cs.context}</Prose>}
            {cs.solution && <Prose heading="Solution">{cs.solution}</Prose>}
            {cs.architecture && (
              <Prose heading="Architecture & System Design">{cs.architecture}</Prose>
            )}
            {cs.contribution && <BulletList heading="My Role" items={cs.contribution} />}
            {cs.impact && (
              <Prose heading="Impact & Business Value">{cs.impact}</Prose>
            )}
            {cs.learnings && (
              <Prose heading="Learnings & Improvements">{cs.learnings}</Prose>
            )}
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-10 sm:flex-row">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent transition-colors hover:bg-accent-hover"
            >
              Try the demo <ArrowUpRight />
            </a>
          )}
          <Link
            href="/#contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 font-medium transition-colors hover:border-foreground"
          >
            Get in touch
          </Link>
        </div>
      </article>
    </div>
  );
}
