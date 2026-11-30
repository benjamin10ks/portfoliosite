import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Tag } from "@/components/ui";
import { getProject, projects } from "@/content/projects";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <article className="py-16 sm:py-20">
      <Link href="/#projects" className="font-mono text-sm text-muted hover:text-accent">
        ← all projects
      </Link>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/80">{project.summary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      {project.links && (
        <div className="mt-6 flex gap-6 text-sm">
          {project.links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
            </ExternalLink>
          ))}
        </div>
      )}

      {project.metrics && (
        <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-line bg-surface p-5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-accent">{m.value}</dd>
              <dd className="mt-1 text-sm text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <h2 className="mb-6 mt-14 font-mono text-sm uppercase tracking-[0.2em] text-accent">Highlights</h2>
      <ul className="space-y-4 text-[17px] leading-relaxed text-fg/85">
        {project.highlights.map((h) => (
          <li key={h} className="relative pl-6 before:absolute before:left-0 before:text-accent before:content-['▹']">
            {h}
          </li>
        ))}
      </ul>
    </article>
  );
}
