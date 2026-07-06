import { count, desc, eq } from "drizzle-orm";

import {
  type ContentType,
  type Difficulty,
  type Status,
  noteHref,
} from "~/libs/content";
import { readingTime } from "~/libs/markdown";
import { db } from "~/server/db";
import { contentItems } from "~/server/db/schema";

export type AdminContentRow = {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  status: Status;
  difficulty: Difficulty | null;
  group: string;
  updatedAt: string;
  readTime: string;
  href: string;
};

export type EditableContent = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  contentType: ContentType;
  status: Status;
  difficulty: Difficulty;
  categoryId: string | null;
  seoTitle: string;
  seoDescription: string;
  tagSlugs: string[];
  problem: {
    platform: string;
    problemUrl: string;
    pattern: string;
    timeComplexity: string;
    spaceComplexity: string;
  } | null;
};

// All content across every status, newest edits first, for the admin queue.
export async function getAllContent(): Promise<AdminContentRow[]> {
  const rows = await db.query.contentItems.findMany({
    with: { category: true },
    orderBy: desc(contentItems.updatedAt),
  });

  return rows.map((row) => {
    const type = row.contentType as ContentType;
    const groupSlug = row.category?.slug ?? "general";
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      type,
      status: row.status as Status,
      difficulty: (row.difficulty as Difficulty | null) ?? null,
      group: row.category?.name ?? "General",
      updatedAt: row.updatedAt.toISOString().slice(0, 10),
      readTime: readingTime(row.content),
      href: noteHref(type, groupSlug, row.slug),
    };
  });
}

export async function getContentStats(): Promise<{
  published: number;
  draft: number;
  archived: number;
}> {
  const rows = await db
    .select({ status: contentItems.status, total: count() })
    .from(contentItems)
    .groupBy(contentItems.status);

  const stats = { published: 0, draft: 0, archived: 0 };
  for (const row of rows) {
    stats[row.status as Status] = Number(row.total);
  }
  return stats;
}

export async function getEditableContent(
  id: string,
): Promise<EditableContent | null> {
  const row = await db.query.contentItems.findFirst({
    where: eq(contentItems.id, id),
    with: {
      tags: { with: { tag: true } },
      problemMetadata: true,
    },
  });

  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    content: row.content,
    contentType: row.contentType as ContentType,
    status: row.status as Status,
    difficulty: (row.difficulty as Difficulty | null) ?? "beginner",
    categoryId: row.categoryId,
    seoTitle: row.seoTitle ?? "",
    seoDescription: row.seoDescription ?? "",
    tagSlugs: row.tags
      .map((entry) => entry.tag?.slug)
      .filter((slug): slug is string => Boolean(slug)),
    problem: row.problemMetadata
      ? {
          platform: row.problemMetadata.platform,
          problemUrl: row.problemMetadata.problemUrl ?? "",
          pattern: row.problemMetadata.pattern ?? "",
          timeComplexity: row.problemMetadata.timeComplexity ?? "",
          spaceComplexity: row.problemMetadata.spaceComplexity ?? "",
        }
      : null,
  };
}

export async function getCategoriesList() {
  const rows = await db.query.categories.findMany({
    with: { parent: true, contentItems: true },
  });
  return rows
    .map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      parent: row.parent?.name ?? "—",
      items: row.contentItems.length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getTagsList() {
  const rows = await db.query.tags.findMany({
    with: { contentItems: true },
  });
  return rows
    .map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      items: row.contentItems.length,
    }))
    .sort((a, b) => b.items - a.items);
}

export async function getMediaList() {
  return db.query.media.findMany({ orderBy: (m, { desc: d }) => d(m.createdAt) });
}

export async function getProblemsList() {
  const rows = await db.query.problemMetadata.findMany({
    with: { contentItem: true },
  });
  return rows.map((row) => ({
    title: row.contentItem?.title ?? "—",
    platform: row.platform,
    pattern: row.pattern ?? "—",
    difficulty: row.difficulty ?? "—",
    time: row.timeComplexity ?? "—",
    space: row.spaceComplexity ?? "—",
  }));
}
