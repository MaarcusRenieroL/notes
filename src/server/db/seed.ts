import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";

import { readingTime, renderMarkdown } from "../../libs/markdown";
import { db } from "./index";
import {
  account,
  categories,
  contentItems,
  contentTags,
  problemMetadata,
  relatedContent,
  tags,
  user,
} from "./schema";
import {
  seedCollections,
  seedNotes,
  type SeedNote,
} from "./seed-content";

// Admin credentials come from env in production; the fallbacks mirror the
// values shown on the local /auth/sign-in form.
const ADMIN = {
  email: process.env.ADMIN_EMAIL ?? "admin@notes.maarcus.dev",
  password: process.env.ADMIN_PASSWORD ?? "notes-admin-demo",
  name: process.env.ADMIN_NAME ?? "Maarcus Reniero L",
};

function noteToMarkdown(note: SeedNote): string {
  const parts = note.sections.map(
    (section) => `## ${section.title}\n\n${section.body}`,
  );
  if (note.code) {
    parts.push(`## Code\n\n\`\`\`ts\n${note.code}\n\`\`\``);
  }
  return parts.join("\n\n");
}

async function seedAdmin() {
  const existing = await db.query.user.findFirst({
    where: eq(user.email, ADMIN.email),
  });

  if (existing) {
    console.log(`• admin already present: ${ADMIN.email}`);
    return;
  }

  const userId = randomUUID();
  await db.insert(user).values({
    id: userId,
    name: ADMIN.name,
    email: ADMIN.email,
    emailVerified: true,
  });

  await db.insert(account).values({
    id: randomUUID(),
    accountId: userId,
    providerId: "credential",
    userId,
    password: await hashPassword(ADMIN.password),
  });

  console.log(`• seeded admin: ${ADMIN.email} / ${ADMIN.password}`);
}

async function seedContent() {
  // Idempotent: rebuild the content graph from scratch each run. Media rows
  // (real uploads) are intentionally left untouched.
  await db.delete(relatedContent);
  await db.delete(contentTags);
  await db.delete(problemMetadata);
  await db.delete(contentItems);
  await db.delete(categories);
  await db.delete(tags);

  // Categories: one per unique note group, described by a matching collection.
  const groupBySlug = new Map<string, { name: string; description: string }>();
  for (const collection of seedCollections) {
    groupBySlug.set(collection.slug, {
      name: collection.title,
      description: collection.description,
    });
  }
  for (const note of seedNotes) {
    if (!groupBySlug.has(note.groupSlug)) {
      groupBySlug.set(note.groupSlug, {
        name: note.group,
        description: `${note.group} notes and references.`,
      });
    }
  }

  const categoryIdBySlug = new Map<string, string>();
  for (const [slug, meta] of groupBySlug) {
    const id = randomUUID();
    categoryIdBySlug.set(slug, id);
    await db.insert(categories).values({
      id,
      name: meta.name,
      slug,
      description: meta.description,
    });
  }

  // Tags: unique across all notes.
  const tagIdBySlug = new Map<string, string>();
  const allTagSlugs = [...new Set(seedNotes.flatMap((note) => note.tags))];
  for (const slug of allTagSlugs) {
    const id = randomUUID();
    tagIdBySlug.set(slug, id);
    await db.insert(tags).values({ id, name: slug, slug });
  }

  // Content items + their taxonomy and metadata.
  const contentIdBySlug = new Map<string, string>();
  for (const note of seedNotes) {
    const id = randomUUID();
    contentIdBySlug.set(note.slug, id);
    // Store rendered HTML so the Tiptap editor loads structured content.
    const content = renderMarkdown(noteToMarkdown(note));
    const publishedAt =
      note.status === "published" ? new Date(note.updatedAt) : null;

    await db.insert(contentItems).values({
      id,
      title: note.title,
      slug: note.slug,
      summary: note.summary,
      content,
      contentType: note.type,
      status: note.status,
      difficulty: note.difficulty,
      categoryId: categoryIdBySlug.get(note.groupSlug) ?? null,
      seoTitle: note.seoTitle ?? `${note.title} | notes.maarcus.dev`,
      seoDescription: note.seoDescription ?? note.summary,
      publishedAt,
      updatedAt: new Date(note.updatedAt),
    });

    void readingTime(content); // read time is derived at query time

    for (const tagSlug of note.tags) {
      const tagId = tagIdBySlug.get(tagSlug);
      if (tagId) {
        await db.insert(contentTags).values({ contentId: id, tagId });
      }
    }

    if (note.type === "problem" && note.problem) {
      await db.insert(problemMetadata).values({
        id: randomUUID(),
        contentId: id,
        platform: note.problem.platform,
        problemUrl: note.problem.problemUrl ?? null,
        difficulty: note.difficulty,
        pattern: note.problem.pattern,
        timeComplexity: note.problem.timeComplexity,
        spaceComplexity: note.problem.spaceComplexity,
      });
    }
  }

  // Related content: map relatedSlugs -> "related" edges (skip unknown slugs).
  for (const note of seedNotes) {
    const sourceId = contentIdBySlug.get(note.slug);
    if (!sourceId) continue;
    for (const targetSlug of note.relatedSlugs) {
      const targetId = contentIdBySlug.get(targetSlug);
      if (!targetId || targetId === sourceId) continue;
      await db.insert(relatedContent).values({
        id: randomUUID(),
        sourceContentId: sourceId,
        targetContentId: targetId,
        relationType: "related",
      });
    }
  }

  console.log(
    `• seeded ${groupBySlug.size} categories, ${allTagSlugs.length} tags, ${seedNotes.length} content items`,
  );
}

async function main() {
  const adminOnly = process.argv.includes("--admin-only");
  console.log("Seeding notes.maarcus.dev ...");
  await seedAdmin();
  if (!adminOnly) {
    await seedContent();
  }
  console.log("Done.");
  process.exit(0);
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
