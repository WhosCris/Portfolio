export type Project = {
  slug: string;
  title: string;
  role: string;
  url?: string;
  summary: { problem: string; solution: string };
  stack: string[];
  decisions: { title: string; detail: string }[];
};

export type StackGroup = { title: string; items: string[] };

export type NavLink = { label: string; href: string };
