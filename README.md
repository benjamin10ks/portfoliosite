# portfoliosite

Personal portfolio built with Next.js (App Router) and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

All content lives in `content/` — components just render it.

| File                    | What it holds                                   |
| ----------------------- | ----------------------------------------------- |
| `content/site.ts`       | Name, tagline, email, social links, resume link |
| `content/experience.ts` | Jobs, most recent first                         |
| `content/projects.ts`   | Projects (display order)                        |
| `content/skills.ts`     | Skill groups and education                      |

**Add a project:** append an object to `projects` in `content/projects.ts`. It shows up as a card on the
home page and gets its own page at `/projects/<slug>`. Set `featured: true` for a full-width card; leave it
off for a half-width card. `metrics` and `links` are optional.

**Add a job:** add an object to the top of `experience` in `content/experience.ts`. Omit `end` for "Present".

**Add a resume:** put a PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `content/site.ts`.
