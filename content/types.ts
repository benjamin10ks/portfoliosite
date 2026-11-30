// Shared content types. Add a new entry to the arrays in this folder and the
// site picks it up automatically — no component changes needed.

export type Link = { label: string; href: string };

export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string; // e.g. "May 2026"
  end?: string; // omit for "Present"
  highlights: string[];
  tags?: string[];
};

export type Metric = { value: string; label: string };

export type Project = {
  slug: string; // used for /projects/[slug]
  title: string;
  summary: string; // one or two sentences for the card
  tech: string[];
  highlights: string[]; // full bullet list for the detail page
  metrics?: Metric[]; // headline numbers shown on the card + detail page
  links?: Link[];
  featured?: boolean; // featured projects get a wider card on the home page
  year?: string;
};

export type SkillGroup = { label: string; items: string[] };

export type Education = {
  school: string;
  location: string;
  degree: string;
  graduation: string;
  coursework?: string[];
};
