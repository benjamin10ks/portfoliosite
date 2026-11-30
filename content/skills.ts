import type { Education, SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["Go", "TypeScript", "Java", "Python", "C", "Bash", "SQL"] },
  { label: "Frameworks", items: ["Next.js / React", "Node.js", "HTMX"] },
  { label: "Tools", items: ["Linux", "Git", "Neovim", "Docker", "Kubernetes", "Kibana", "Postman"] },
];

export const education: Education[] = [
  {
    school: "Montana State University",
    location: "Bozeman, MT",
    degree: "B.S. Computer Science",
    graduation: "Expected May 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Computer Systems",
      "Calculus",
      "Statistics",
      "Hypermedia Systems",
      "Web Development",
    ],
  },
];
