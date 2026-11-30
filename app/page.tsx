import ExperienceItem from "@/components/ExperienceItem";
import ProjectCard from "@/components/ProjectCard";
import { ExternalLink, Section, Tag } from "@/components/ui";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { education, skills } from "@/content/skills";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pb-8 pt-20 sm:pt-28">
        <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-fg sm:text-6xl">{site.name}</h1>
        <p className="mt-3 text-xl text-muted sm:text-2xl">
          {site.title} · {site.location}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/80">{site.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <ExternalLink href={`mailto:${site.email}`}>Email</ExternalLink>
          {site.socials.map((s) => (
            <ExternalLink key={s.href} href={s.href}>
              {s.label}
            </ExternalLink>
          ))}
          {site.resume && <ExternalLink href={site.resume}>Resume</ExternalLink>}
        </div>
      </section>

      <Section id="experience" label="Experience">
        <div className="space-y-12">
          {experience.map((job) => (
            <ExperienceItem key={`${job.company}-${job.start}`} job={job} />
          ))}
        </div>
      </Section>

      <Section id="projects" label="Projects">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <Section id="skills" label="Skills & Education">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            {skills.map((group) => (
              <div key={group.label}>
                <h3 className="mb-3 text-sm font-semibold text-fg">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            {education.map((ed) => (
              <div key={ed.school} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-lg font-semibold text-fg">{ed.school}</h3>
                <p className="text-muted">{ed.degree}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {ed.location} · {ed.graduation}
                </p>
                {ed.coursework && (
                  <>
                    <h4 className="mb-2 mt-5 text-sm font-semibold text-fg">Relevant coursework</h4>
                    <p className="text-sm leading-relaxed text-fg/80">{ed.coursework.join(" · ")}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" label="Contact">
        <p className="max-w-xl text-lg leading-relaxed text-fg/80">
          I&apos;m open to software engineering internships and new-grad roles, especially in backend and
          distributed systems. The best way to reach me is email.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-6 inline-block rounded-lg border border-accent px-5 py-3 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-bg"
        >
          {site.email}
        </a>
      </Section>
    </>
  );
}
