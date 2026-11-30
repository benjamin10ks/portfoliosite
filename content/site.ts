import type { Link } from "./types";

export const site = {
  name: "Brendan Kelly",
  title: "Software Engineer",
  location: "Bozeman, MT",
  tagline:
    "I build distributed systems and backend infrastructure — consensus protocols, event-driven data pipelines, and the tooling that keeps production running.",
  email: "brendan.kelly8333@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/benjamin10ks" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/brendan-kelly-7a8263260/" },
  ] satisfies Link[],
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to show a resume link.
  resume: null as string | null,
};
