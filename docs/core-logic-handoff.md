# Core Logic Handoff

UI is scaffolded with static data in `src/libs/content.ts` and `src/libs/admin-ui.ts`.
Replace those exports with real queries/mutations gradually instead of rewriting page components.

## Suggested Order

1. Protect admin routes.
   - Add a shared admin session guard.
   - Use the same guard for admin pages and mutation endpoints.
   - Disable public signup before exposing CMS routes.

2. Replace static content reads.
   - `getPublishedNotes()` should query published `content_items`.
   - `getNotesByType()` should filter by `contentType`.
   - `getNotesByGroup()` should join through `categories`.
   - `getNoteBySlug()` should return one published item plus tags, category, related notes, and problem metadata.

3. Wire content mutations.
   - Create/update should validate title, slug, content type, status, difficulty, category, tags, and SEO fields.
   - Save tags through `content_tags` in the same transaction as the content item.
   - Publish should reject missing slug, summary, category, and content body.

4. Add markdown rendering.
   - Store either markdown or structured editor JSON consistently.
   - Render table of contents from headings.
   - Add copy buttons to code blocks after the renderer owns code block markup.

5. Finish search.
   - Keep filters in URL query state.
   - Search title, summary, content, tag, category, difficulty, and platform.
   - Reuse the same query layer for `/search` and public index pages.

6. Media flow.
   - Add admin-only upload endpoint.
   - Validate MIME type and file size.
   - Persist provider URL and metadata in `media`.
   - Return insertable URLs for the editor.

7. SEO and publishing.
   - Generate per-page metadata from content rows.
   - Keep sitemap public-only.
   - Keep `/admin` disallowed in robots.

## Pseudocode

### Admin Guard

```ts
async function requireAdmin() {
  const session = await auth.api.getSession(headers());

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    notFound();
  }

  return session.user;
}
```

### Public Note Lookup

```ts
async function getPublicNote(params) {
  const note = await db.query.contentItems.findFirst({
    where: and(
      eq(contentItems.slug, params.slug),
      eq(contentItems.status, "published"),
    ),
    with: {
      category: true,
      tags: true,
      problemMetadata: true,
      relatedContent: true,
    },
  });

  if (!note) {
    notFound();
  }

  return note;
}
```

### Index Pages

```ts
async function getPublicIndex({ contentType, categorySlug, platform }) {
  const filters = [
    eq(contentItems.status, "published"),
    contentType ? eq(contentItems.contentType, contentType) : undefined,
    categorySlug ? eq(categories.slug, categorySlug) : undefined,
    platform ? eq(problemMetadata.platform, platform) : undefined,
  ].filter(Boolean);

  return db
    .select()
    .from(contentItems)
    .leftJoin(categories, eq(contentItems.categoryId, categories.id))
    .leftJoin(problemMetadata, eq(problemMetadata.contentId, contentItems.id))
    .where(and(...filters))
    .orderBy(desc(contentItems.publishedAt));
}
```

### Create Or Update Content

```ts
async function saveContent(input) {
  await requireAdmin();

  const parsed = contentSchema.parse(input);
  const slug = parsed.slug || slugify(parsed.title);

  return db.transaction(async (tx) => {
    const content = await tx
      .insert(contentItems)
      .values({ ...parsed, slug })
      .onConflictDoUpdate({
        target: contentItems.id,
        set: { ...parsed, slug, updatedAt: new Date() },
      })
      .returning();

    await tx.delete(contentTags).where(eq(contentTags.contentId, content.id));

    for (const tagId of parsed.tagIds) {
      await tx.insert(contentTags).values({ contentId: content.id, tagId });
    }

    if (parsed.contentType === "problem") {
      await upsertProblemMetadata(tx, content.id, parsed.problemMetadata);
    }

    return content;
  });
}
```

### Publish Content

```ts
async function publishContent(id) {
  await requireAdmin();

  const content = await getDraftById(id);
  assert(content.title, "title required");
  assert(content.slug, "slug required");
  assert(content.summary, "summary required");
  assert(content.content, "content required");
  assert(content.categoryId, "category required");

  await db
    .update(contentItems)
    .set({ status: "published", publishedAt: new Date() })
    .where(eq(contentItems.id, id));
}
```

### Search

```ts
async function searchContent(query) {
  const parsed = searchParamsSchema.parse(query);

  return db
    .select()
    .from(contentItems)
    .leftJoin(categories, eq(contentItems.categoryId, categories.id))
    .leftJoin(contentTags, eq(contentTags.contentId, contentItems.id))
    .leftJoin(tags, eq(contentTags.tagId, tags.id))
    .where(
      and(
        eq(contentItems.status, "published"),
        parsed.type ? eq(contentItems.contentType, parsed.type) : undefined,
        parsed.difficulty
          ? eq(contentItems.difficulty, parsed.difficulty)
          : undefined,
        parsed.q
          ? or(
              ilike(contentItems.title, `%${parsed.q}%`),
              ilike(contentItems.summary, `%${parsed.q}%`),
              ilike(contentItems.content, `%${parsed.q}%`),
            )
          : undefined,
      ),
    )
    .limit(50);
}
```

### Markdown Rendering

```ts
function renderNote(content) {
  const ast = parseMarkdown(content);
  const headings = extractHeadings(ast);
  const html = renderMarkdown(ast, {
    codeBlocks: {
      syntaxHighlight: true,
      copyButton: true,
    },
    embeds: {
      youtube: true,
      images: true,
    },
  });

  return { html, headings };
}
```

### Media Upload

```ts
async function uploadMedia(file) {
  await requireAdmin();
  assertAllowedMime(file.type);
  assertMaxSize(file.size, "5MB");

  const uploaded = await storage.put(file);

  return db.insert(media).values({
    fileName: file.name,
    url: uploaded.url,
    provider: uploaded.provider,
    mimeType: file.type,
    size: file.size,
  });
}
```
