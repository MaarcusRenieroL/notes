import {
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { categories } from "./categories";
import { media } from "./media";

export const contentType = pgEnum("content_type", [
  "technology",
  "dsa",
  "problem",
  "cheatsheet",
  "roadmap",
]);
export const status = pgEnum("status", ["draft", "published", "archived"]);
export const difficulty = pgEnum("difficulty", [
  "beginner",
  "intermediate",
  "advanced",
]);

export const contentItems = pgTable(
  "content_items",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    contentType: contentType("content_type").notNull(),
    status: status("status").default("draft").notNull(),
    difficulty: difficulty("difficulty"),
    categoryId: text("category_id").references(() => categories.id, {
      onDelete: "set null",
    }),
    coverImageId: text("cover_image_id").references(() => media.id, {
      onDelete: "set null",
    }),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("content_items_slug_idx").on(table.slug),
    index("content_items_type_status_idx").on(table.contentType, table.status),
    index("content_items_category_id_idx").on(table.categoryId),
    index("content_items_published_at_idx").on(table.publishedAt),
  ],
);
