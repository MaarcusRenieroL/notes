import { index, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { contentItems } from "./contentItems";
import { tags } from "./tags";

export const contentTags = pgTable(
  "content_tags",
  {
    contentId: text("content_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "cascade" }),
    tagId: text("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [
    primaryKey({ columns: [table.contentId, table.tagId] }),
    index("content_tags_tag_id_idx").on(table.tagId),
  ],
);
