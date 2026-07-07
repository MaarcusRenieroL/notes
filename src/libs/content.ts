import { type Heading } from "./markdown";

// Client-safe content types shared across public pages, cards, and the editor.
// All data now comes from the database via ~/server/content/queries; this file
// only holds the shapes and label maps that both server and client import.

export type ContentType =
  | "technology"
  | "dsa"
  | "problem"
  | "cheatsheet"
  | "roadmap";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Status = "draft" | "published" | "archived";

export type NoteProblem = {
  platform: string;
  problemUrl?: string | null;
  pattern: string | null;
  timeComplexity: string | null;
  spaceComplexity: string | null;
};

export type Note = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  type: ContentType;
  group: string;
  groupSlug: string;
  difficulty: Difficulty;
  readTime: string;
  tags: string[];
  status: Status;
  updatedAt: string;
  href: string;
  toc: Heading[];
  relatedSlugs: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  problem?: NoteProblem;
};

export type NoteDetail = Note & { relatedNotes: Note[] };

export type Collection = {
  title: string;
  slug: string;
  description: string;
  href: string;
  type: ContentType;
  tags: string[];
  noteSlugs: string[];
};

export const typeLabels: Record<ContentType, string> = {
  technology: "Technology",
  dsa: "DSA",
  problem: "Problem",
  cheatsheet: "Cheatsheet",
  roadmap: "Roadmap",
};

// Public route for a note, derived from its content type and category slug.
export function noteHref(
  type: ContentType,
  groupSlug: string,
  slug: string,
): string {
  switch (type) {
    case "technology":
      return `/technologies/${groupSlug}/${slug}`;
    case "dsa":
      return `/dsa/${groupSlug}/${slug}`;
    case "problem":
      return `/problems/${groupSlug}/${slug}`;
    case "cheatsheet":
      return `/cheatsheets/${slug}`;
    case "roadmap":
      return `/roadmaps/${slug}`;
  }
}

// Index route for a category "collection", derived the same way.
export function collectionHref(type: ContentType, slug: string): string {
  switch (type) {
    case "technology":
      return `/technologies/${slug}`;
    case "dsa":
      return `/dsa/${slug}`;
    case "problem":
      return `/problems/${slug}`;
    case "cheatsheet":
      return `/cheatsheets`;
    case "roadmap":
      return `/roadmaps`;
  }
}
