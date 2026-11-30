import type { Experience } from "@/content/types";
import { Tag } from "./ui";

export default function ExperienceItem({ job }: { job: Experience }) {
  return (
    <article className="relative border-l border-line pl-6 sm:pl-8">
      <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-lg font-semibold text-fg">
          {job.role} <span className="text-muted">· {job.company}</span>
        </h3>
        <p className="shrink-0 font-mono text-xs text-muted">
          {job.start} — {job.end ?? "Present"}
        </p>
      </div>
      <p className="mt-1 text-sm text-muted">{job.location}</p>
      <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-fg/80">
        {job.highlights.map((h) => (
          <li key={h} className="relative pl-5 before:absolute before:left-0 before:text-accent before:content-['▹']">
            {h}
          </li>
        ))}
      </ul>
      {job.tags && (
        <div className="mt-4 flex flex-wrap gap-2">
          {job.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </article>
  );
}
