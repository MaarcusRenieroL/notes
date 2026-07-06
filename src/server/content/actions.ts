"use server";

import { randomUUID } from "node:crypto";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { slugify } from "~/libs/markdown";
import { getAdmin } from "~/server/auth/guard";
import { db } from "~/server/db";
import {
  categories,
  contentItems,
  contentTags,
  media,
  problemMetadata,
  tags,
} from "~/server/db/schema";

export type ActionResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

const problemSchema = z.object({
  platform: z.string().trim().min(1, "platform is required"),
  problemUrl: z.string().trim().optional().default(""),
  pattern: z.string().trim().optional().default(""),
  timeComplexity: z.string().trim().optional().default(""),
  spaceComplexity: z.string().trim().optional().default(""),
});

const contentSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "title is required"),
  slug: z.string().trim().optional().default(""),
  summary: z.string().trim().optional().default(""),
  content: z.string().optional().default(""),
  contentType: z.enum([
    "technology",
    "dsa",
    "problem",
    "cheatsheet",
    "roadmap",
  ]),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  categoryId: z.string().trim().nullable().optional(),
  seoTitle: z.string().trim().optional().default(""),
  seoDescription: z.string().trim().optional().default(""),
  tags: z.array(z.string()).optional().default([]),
  problem: problemSchema.nullable().optional(),
});

export type ContentInput = z.input<typeof contentSchema>;

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

function refreshEverything() {
  // Low-traffic single-admin CMS: revalidate the whole tree so freshly saved
  // content shows on public indexes and detail pages immediately.
  revalidatePath("/", "layout");
}

// Resolve a set of tag slugs to tag ids, creating any that do not yet exist.
async function ensureTags(tx: Tx, tagSlugs: string[]): Promise<string[]> {
  const ids: string[] = [];
  const seen = new Set<string>();

  for (const raw of tagSlugs) {
    const slug = slugify(raw);
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);

    const existing = await tx.query.tags.findFirst({
      where: eq(tags.slug, slug),
    });
    if (existing) {
      ids.push(existing.id);
      continue;
    }

    const id = randomUUID();
    await tx.insert(tags).values({ id, name: slug, slug });
    ids.push(id);
  }

  return ids;
}

export async function saveContent(input: ContentInput): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  const parsed = contentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const data = parsed.data;
  const slug = data.slug ? slugify(data.slug) : slugify(data.title);
  if (!slug) {
    return { ok: false, error: "A title or slug is required to build a slug." };
  }

  // Slugs must be unique across content items.
  const slugOwner = await db.query.contentItems.findFirst({
    where: data.id
      ? and(eq(contentItems.slug, slug), ne(contentItems.id, data.id))
      : eq(contentItems.slug, slug),
    columns: { id: true },
  });
  if (slugOwner) {
    return { ok: false, error: `Slug "${slug}" is already in use.` };
  }

  const id = data.id ?? randomUUID();

  try {
    await db.transaction(async (tx) => {
      const values = {
        title: data.title,
        slug,
        summary: data.summary,
        content: data.content,
        contentType: data.contentType,
        status: data.status,
        difficulty: data.difficulty,
        categoryId: data.categoryId || null,
        seoTitle: data.seoTitle || null,
        seoDescription: data.seoDescription || null,
        updatedAt: new Date(),
      };

      if (data.id) {
        await tx
          .update(contentItems)
          .set(values)
          .where(eq(contentItems.id, data.id));
      } else {
        await tx.insert(contentItems).values({ id, ...values });
      }

      // Replace the tag set in the same transaction.
      await tx.delete(contentTags).where(eq(contentTags.contentId, id));
      const tagIds = await ensureTags(tx, data.tags);
      for (const tagId of tagIds) {
        await tx.insert(contentTags).values({ contentId: id, tagId });
      }

      // Problem metadata is one-to-one for problem notes.
      await tx
        .delete(problemMetadata)
        .where(eq(problemMetadata.contentId, id));
      if (data.contentType === "problem" && data.problem) {
        await tx.insert(problemMetadata).values({
          id: randomUUID(),
          contentId: id,
          platform: data.problem.platform,
          problemUrl: data.problem.problemUrl || null,
          pattern: data.problem.pattern || null,
          difficulty: data.difficulty,
          timeComplexity: data.problem.timeComplexity || null,
          spaceComplexity: data.problem.spaceComplexity || null,
        });
      }
    });
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to save content.",
    };
  }

  refreshEverything();
  return { ok: true, id };
}

export async function publishContent(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  const row = await db.query.contentItems.findFirst({
    where: eq(contentItems.id, id),
  });
  if (!row) return { ok: false, error: "Content not found." };

  const missing: string[] = [];
  if (!row.title.trim()) missing.push("title");
  if (!row.slug.trim()) missing.push("slug");
  if (!row.summary.trim()) missing.push("summary");
  if (!row.content.trim()) missing.push("content");
  if (!row.categoryId) missing.push("category");
  if (missing.length > 0) {
    return { ok: false, error: `Cannot publish; missing: ${missing.join(", ")}.` };
  }

  await db
    .update(contentItems)
    .set({ status: "published", publishedAt: new Date(), updatedAt: new Date() })
    .where(eq(contentItems.id, id));

  refreshEverything();
  return { ok: true, id };
}

export async function archiveContent(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  await db
    .update(contentItems)
    .set({ status: "archived", updatedAt: new Date() })
    .where(eq(contentItems.id, id));

  refreshEverything();
  return { ok: true, id };
}

export async function deleteContent(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  // content_tags, problem_metadata, and related_content cascade on delete.
  await db.delete(contentItems).where(eq(contentItems.id, id));

  refreshEverything();
  return { ok: true, id };
}

// ---- Category actions -----------------------------------------------------

const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "name is required"),
  slug: z.string().trim().optional().default(""),
  description: z.string().trim().optional().default(""),
  parentId: z.string().trim().nullable().optional(),
});

export async function saveCategory(
  input: z.input<typeof categorySchema>,
): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  const parsed = categorySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const data = parsed.data;
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  if (!slug) return { ok: false, error: "A name or slug is required." };

  const owner = await db.query.categories.findFirst({
    where: data.id
      ? and(eq(categories.slug, slug), ne(categories.id, data.id))
      : eq(categories.slug, slug),
    columns: { id: true },
  });
  if (owner) return { ok: false, error: `Slug "${slug}" is already in use.` };

  const id = data.id ?? randomUUID();
  const values = {
    name: data.name,
    slug,
    description: data.description,
    parentId: data.parentId || null,
    updatedAt: new Date(),
  };

  if (data.id) {
    await db.update(categories).set(values).where(eq(categories.id, data.id));
  } else {
    await db.insert(categories).values({ id, ...values });
  }

  refreshEverything();
  return { ok: true, id };
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  // content_items.category_id is set null on delete, so notes are preserved.
  await db.delete(categories).where(eq(categories.id, id));

  refreshEverything();
  return { ok: true, id };
}

// ---- Tag actions ----------------------------------------------------------

const tagSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "name is required"),
  slug: z.string().trim().optional().default(""),
});

export async function saveTag(
  input: z.input<typeof tagSchema>,
): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  const parsed = tagSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const data = parsed.data;
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  if (!slug) return { ok: false, error: "A name or slug is required." };

  const owner = await db.query.tags.findFirst({
    where: data.id
      ? and(eq(tags.slug, slug), ne(tags.id, data.id))
      : eq(tags.slug, slug),
    columns: { id: true },
  });
  if (owner) return { ok: false, error: `Slug "${slug}" is already in use.` };

  const id = data.id ?? randomUUID();
  if (data.id) {
    await db
      .update(tags)
      .set({ name: data.name, slug, updatedAt: new Date() })
      .where(eq(tags.id, data.id));
  } else {
    await db.insert(tags).values({ id, name: data.name, slug });
  }

  refreshEverything();
  return { ok: true, id };
}

export async function deleteTag(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  await db.delete(tags).where(eq(tags.id, id));

  refreshEverything();
  return { ok: true, id };
}

// ---- Media actions --------------------------------------------------------

export async function deleteMedia(id: string): Promise<ActionResult> {
  if (!(await getAdmin())) {
    return { ok: false, error: "Not authorized." };
  }

  const row = await db.query.media.findFirst({ where: eq(media.id, id) });
  await db.delete(media).where(eq(media.id, id));

  // Best-effort removal of the local file; ignore if it is already gone.
  if (row?.provider === "local") {
    try {
      await unlink(path.join(process.cwd(), "public", row.url));
    } catch {
      // no-op
    }
  }

  refreshEverything();
  return { ok: true, id };
}
