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
