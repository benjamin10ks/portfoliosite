import Link from "next/link";
import type { Project } from "@/content/types";
import { Tag } from "./ui";

export default function ProjectCard({ project }: { project: Project }) {
  const repo = project.links?.find((l) => l.label === "GitHub");

  return (
    <article
      className={`group relative flex flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/60 ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-fg">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        {repo && (
          <a
            href={repo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 shrink-0 font-mono text-xs text-muted hover:text-accent"
          >
            source ↗
          </a>
        )}
      </div>

      <p className="mt-3 leading-relaxed text-fg/80">{project.summary}</p>

      {project.metrics && (
        <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-line/70 bg-bg/60 px-3 py-2">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-base font-semibold text-accent">{m.value}</dd>
              <dd className="text-xs text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <span className="mt-5 font-mono text-xs text-muted transition-colors group-hover:text-accent">
        read more →
      </span>
    </article>
  );
}
