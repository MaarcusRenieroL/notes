import { index, pgEnum, pgTable, text, uniqueIndex } from "drizzle-orm/pg-core";
import { contentItems } from "./contentItems";

export const relationType = pgEnum("relation_type", [
  "prerequisite",
  "next",
  "related",
  "similar_problem",
]);

export const relatedContent = pgTable(
  "related_content",
  {
    id: text("id").primaryKey(),
    sourceContentId: text("source_content_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "cascade" }),
    targetContentId: text("target_content_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "cascade" }),
    relationType: relationType("relation_type").notNull(),
  },
  (table) => [
    uniqueIndex("related_content_pair_idx").on(
      table.sourceContentId,
      table.targetContentId,
      table.relationType,
    ),
    index("related_content_target_id_idx").on(table.targetContentId),
  ],
);
