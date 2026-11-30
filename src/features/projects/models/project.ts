export type ProjectLink = { kind: 'live' | 'code' | 'store'; label: string; href: string };

export type StackGroup = { label: string; items: readonly string[] };

export type Highlight = { title: string; text: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  meta: string;
  summary: string;
  highlights: readonly Highlight[];
  stack: readonly StackGroup[];
  stats: readonly { value: string; label: string }[];
  links: readonly ProjectLink[];
};

export type SideProject = { name: string; text: string; href: string };
