import { index, pgTable, text, uniqueIndex } from "drizzle-orm/pg-core";
import { contentItems, difficulty } from "./contentItems";

export const problemMetadata = pgTable(
  "problem_metadata",
  {
    id: text("id").primaryKey(),
    contentId: text("content_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "cascade" }),
    platform: text("platform").notNull(),
    problemUrl: text("problem_url"),
    difficulty: difficulty("difficulty"),
    pattern: text("pattern"),
    timeComplexity: text("time_complexity"),
    spaceComplexity: text("space_complexity"),
  },
  (table) => [
    uniqueIndex("problem_metadata_content_id_idx").on(table.contentId),
    index("problem_metadata_platform_idx").on(table.platform),
    index("problem_metadata_pattern_idx").on(table.pattern),
  ],
);
