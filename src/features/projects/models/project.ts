export type ProjectLink = { kind: 'live' | 'code' | 'store'; label: string; href: string };

export type StackGroup = { label: string; items: readonly string[] };

export type Highlight = { title: string; text: string };

/** A choice made while building, why, and what was turned down. */
export type Decision = { title: string; why: string; dropped: string };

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
  media: { desktop: string; phone: string };
  decisions: readonly Decision[];
};

export type SideProject = { name: string; text: string; href: string };

/** A smaller write-up with captures: what it is, its stack and one link. */
export type CaseStudy = {
  slug: string;
  name: string;
  meta: string;
  summary: string;
  stackLabel: string;
  stack: readonly string[];
  link: ProjectLink;
  media: { desktop: string; phone: string };
};
