import {
  ArchiveIcon,
  CheckCircle2Icon,
  DatabaseIcon,
  DraftingCompassIcon,
  FileTextIcon,
  ImageIcon,
  LinkIcon,
  SettingsIcon,
  TagsIcon,
} from "lucide-react";
import { notes } from "./content";

export const adminNavItems = [
  { label: "dashboard", href: "/admin", Icon: DatabaseIcon },
  { label: "content", href: "/admin/content", Icon: FileTextIcon },
  { label: "categories", href: "/admin/categories", Icon: DraftingCompassIcon },
  { label: "tags", href: "/admin/tags", Icon: TagsIcon },
  { label: "media", href: "/admin/media", Icon: ImageIcon },
  { label: "problems", href: "/admin/problems", Icon: LinkIcon },
  { label: "settings", href: "/admin/settings", Icon: SettingsIcon },
] as const;

export const adminStats = [
  {
    label: "published",
    value: String(notes.filter((note) => note.status === "published").length),
    detail: "public notes",
    Icon: CheckCircle2Icon,
  },
  {
    label: "drafts",
    value: String(notes.filter((note) => note.status === "draft").length),
    detail: "needs review",
    Icon: FileTextIcon,
  },
  {
    label: "archived",
    value: "0",
    detail: "hidden notes",
    Icon: ArchiveIcon,
  },
] as const;

export const categoryRows = [
  { name: "React", slug: "react", parent: "technologies", items: 1 },
  { name: "Next.js", slug: "nextjs", parent: "technologies", items: 2 },
  { name: "Arrays", slug: "arrays", parent: "dsa", items: 1 },
  { name: "Searching", slug: "searching", parent: "dsa", items: 1 },
  { name: "LeetCode", slug: "leetcode", parent: "problems", items: 2 },
] as const;

export const tagRows = [
  { name: "react", slug: "react", items: 1 },
  { name: "nextjs", slug: "nextjs", items: 2 },
  { name: "two-pointers", slug: "two-pointers", items: 2 },
  { name: "postgres", slug: "postgres", items: 1 },
  { name: "git", slug: "git", items: 1 },
] as const;

export const mediaRows = [
  {
    fileName: "nextjs-rendering-cover.png",
    type: "image/png",
    size: "184 KB",
    provider: "pending",
  },
  {
    fileName: "two-pointer-dry-run.webp",
    type: "image/webp",
    size: "96 KB",
    provider: "pending",
  },
  {
    fileName: "postgres-index-table.svg",
    type: "image/svg+xml",
    size: "18 KB",
    provider: "pending",
  },
] as const;

export const problemRows = notes
  .filter((note) => note.problem)
  .map((note) => ({
    title: note.title,
    platform: note.problem?.platform ?? "unknown",
    pattern: note.problem?.pattern ?? "pending",
    difficulty: note.difficulty,
    time: note.problem?.timeComplexity ?? "pending",
    space: note.problem?.spaceComplexity ?? "pending",
  }));

export const integrationHints = [
  "Protect every /admin route with the same auth guard used by admin mutations.",
  "Replace static arrays with content_items, categories, tags, media, and problem_metadata queries.",
  "Keep draft saves, publish, archive, and delete as explicit mutations with structured error responses.",
  "Generate slugs from title on create, then allow manual override before first publish.",
] as const;
