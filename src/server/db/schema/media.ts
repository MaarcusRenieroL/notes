import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const media = pgTable("media", {
  id: text("id").notNull().primaryKey(),
  fileName: text("file_name").notNull(),
  url: text("url").notNull(),
  provider: text("provider").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
