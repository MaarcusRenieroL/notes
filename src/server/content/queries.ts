import { and, desc, eq } from "drizzle-orm";

import {
  type Collection,
  type ContentType,
  type Difficulty,
  type Note,
  type NoteDetail,
  collectionHref,
  noteHref,
} from "~/libs/content";
import {
  extractHeadings,
  readingTime,
} from "~/libs/markdown";
import { db } from "~/server/db";
import { contentItems } from "~/server/db/schema";

// Shape returned by the relational queries below, kept loose so the mapper can
// accept rows fetched with or without the related-content graph.
type ContentRow = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  contentType: ContentType;
  status: "draft" | "published" | "archived";
  difficulty: Difficulty | null;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: Date;
  category: { name: string; slug: string } | null;
  tags: Array<{ tag: { slug: string } | null }>;
  // Omitted by the lighter related-notes join, so keep it optional.
  problemMetadata?: {
    platform: string;
    problemUrl: string | null;
    pattern: string | null;
    timeComplexity: string | null;
    spaceComplexity: string | null;
  } | null;
};

const withTaxonomy = {
  category: true,
  tags: { with: { tag: true } },
  problemMetadata: true,
} as const;

// Lighter join for related-note cards: no problem metadata, and shallow enough
// to keep Postgres from truncating the generated relation alias.
const withCard = {
  category: true,
  tags: { with: { tag: true } },
} as const;

function mapRowToNote(row: ContentRow): Note {
  const groupSlug = row.category?.slug ?? "general";
  const type = row.contentType;
  const difficulty: Difficulty = row.difficulty ?? "beginner";

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    content: row.content,
    type,
    group: row.category?.name ?? "General",
    groupSlug,
    difficulty,
    readTime: readingTime(row.content),
    tags: row.tags
      .map((entry) => entry.tag?.slug)
      .filter((slug): slug is string => Boolean(slug)),
    status: row.status,
    updatedAt: row.updatedAt.toISOString().slice(0, 10),
    href: noteHref(type, groupSlug, row.slug),
    toc: extractHeadings(row.content),
    relatedSlugs: [],
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    problem: row.problemMetadata
      ? {
          platform: row.problemMetadata.platform,
          problemUrl: row.problemMetadata.problemUrl,
          pattern: row.problemMetadata.pattern,
          timeComplexity: row.problemMetadata.timeComplexity,
          spaceComplexity: row.problemMetadata.spaceComplexity,
        }
      : undefined,
  };
}

export async function getPublishedNotes(): Promise<Note[]> {
  const rows = await db.query.contentItems.findMany({
    where: eq(contentItems.status, "published"),
    with: withTaxonomy,
    orderBy: desc(contentItems.publishedAt),
  });
  return rows.map((row) => mapRowToNote(row as ContentRow));
}

export async function getNotesByType(type: ContentType): Promise<Note[]> {
  const rows = await db.query.contentItems.findMany({
    where: and(
      eq(contentItems.status, "published"),
      eq(contentItems.contentType, type),
    ),
    with: withTaxonomy,
    orderBy: desc(contentItems.publishedAt),
  });
  return rows.map((row) => mapRowToNote(row as ContentRow));
}

export async function getNotesByGroup(groupSlug: string): Promise<Note[]> {
  const rows = await db.query.contentItems.findMany({
    where: eq(contentItems.status, "published"),
    with: withTaxonomy,
    orderBy: desc(contentItems.publishedAt),
  });
  return rows
    .map((row) => mapRowToNote(row as ContentRow))
    .filter((note) => note.groupSlug === groupSlug);
}

// A single published note plus its related notes, category, tags, and problem
// metadata. Returns null when no published note matches the slug.
export async function getNoteBySlug(slug: string): Promise<NoteDetail | null> {
  const row = await db.query.contentItems.findFirst({
    where: and(
      eq(contentItems.slug, slug),
      eq(contentItems.status, "published"),
    ),
    with: {
      ...withTaxonomy,
      outgoingRelatedContent: {
        with: { targetContent: { with: withCard } },
      },
    },
  });

  if (!row) return null;

  const note = mapRowToNote(row as ContentRow);
  const related = (
    row as ContentRow & {
      outgoingRelatedContent: Array<{ targetContent: ContentRow }>;
    }
  ).outgoingRelatedContent
    .map((edge) => edge.targetContent)
    .filter((target) => target && target.status === "published")
    .map((target) => mapRowToNote(target));

  return { ...note, relatedSlugs: related.map((n) => n.slug), relatedNotes: related };
}

// Every category with published content, expressed as a public "collection".
export async function getCollections(): Promise<Collection[]> {
  const categories = await db.query.categories.findMany({
    with: {
      contentItems: {
        where: eq(contentItems.status, "published"),
        with: { tags: { with: { tag: true } } },
      },
    },
  });

  return categories
    .map((category) => {
      const items = category.contentItems;
      if (items.length === 0) return null;

      // A category holds one content type in practice; pick the most common.
      const counts = new Map<ContentType, number>();
      for (const item of items) {
        const type = item.contentType as ContentType;
        counts.set(type, (counts.get(type) ?? 0) + 1);
      }
      const type = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]![0];

      const tags = [
        ...new Set(
          items.flatMap((item) =>
            item.tags
              .map((entry) => entry.tag?.slug)
              .filter((slug): slug is string => Boolean(slug)),
          ),
        ),
      ];

      return {
        title: category.name,
        slug: category.slug,
        description: category.description,
        href: collectionHref(type, category.slug),
        type,
        tags,
        noteSlugs: items.map((item) => item.slug),
      } satisfies Collection;
    })
    .filter((collection): collection is Collection => collection !== null);
}

export async function getCollectionsByType(
  type: ContentType,
): Promise<Collection[]> {
  const collections = await getCollections();
  return collections.filter((collection) => collection.type === type);
}

export async function getCollection(
  slug: string,
): Promise<Collection | null> {
  const collections = await getCollections();
  return collections.find((collection) => collection.slug === slug) ?? null;
}
