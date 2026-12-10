export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; items?: NavItem[] };

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  description: string;
  bullets: string[];
  deliverables: string[];
  process: { title: string; body: string }[];
  technologies: string[];
  faqs: { q: string; a: string }[];
  relatedProducts?: string[];
};

export type Product = {
  slug: string;
  category: string;
  status: "Live" | "In development";
  name: string;
  tagline: string;
  summary: string;
  problem: string;
  builtFor: string[];
  features: { title: string; body: string }[];
  howItWorks: string[];
  tech: string[];
  inside?: string[];
  website?: string;
  accent?: string;
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  categories: string[];
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  tech: string[];
  liveUrl?: string;
  featured?: boolean;
};

export type Article = {
  slug: string;
  kind: "Guide" | "Article";
  topic: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  body: string[];
};
