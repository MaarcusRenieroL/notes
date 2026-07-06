import { relations } from "drizzle-orm";
import { categories } from "./categories";
import { contentItems } from "./contentItems";
import { contentTags } from "./contentTags";
import { media } from "./media";
import { problemMetadata } from "./problemMetadata";
import { relatedContent } from "./relatedContent";
import { tags } from "./tags";

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  parent: one(categories, {
    fields: [categories.parentId],
    references: [categories.id],
    relationName: "category_parent",
  }),
  children: many(categories, {
    relationName: "category_parent",
  }),
  contentItems: many(contentItems),
}));

export const contentItemsRelations = relations(
  contentItems,
  ({ one, many }) => ({
    category: one(categories, {
      fields: [contentItems.categoryId],
      references: [categories.id],
    }),
    coverImage: one(media, {
      fields: [contentItems.coverImageId],
      references: [media.id],
    }),
    tags: many(contentTags),
    problemMetadata: one(problemMetadata),
    outgoingRelatedContent: many(relatedContent, {
      relationName: "source_content",
    }),
    incomingRelatedContent: many(relatedContent, {
      relationName: "target_content",
    }),
  }),
);

export const contentTagsRelations = relations(contentTags, ({ one }) => ({
  contentItem: one(contentItems, {
    fields: [contentTags.contentId],
    references: [contentItems.id],
  }),
  tag: one(tags, {
    fields: [contentTags.tagId],
    references: [tags.id],
  }),
}));

export const mediaRelations = relations(media, ({ many }) => ({
  contentItems: many(contentItems),
}));

export const problemMetadataRelations = relations(
  problemMetadata,
  ({ one }) => ({
    contentItem: one(contentItems, {
      fields: [problemMetadata.contentId],
      references: [contentItems.id],
    }),
  }),
);

export const relatedContentRelations = relations(relatedContent, ({ one }) => ({
  sourceContent: one(contentItems, {
    fields: [relatedContent.sourceContentId],
    references: [contentItems.id],
    relationName: "source_content",
  }),
  targetContent: one(contentItems, {
    fields: [relatedContent.targetContentId],
    references: [contentItems.id],
    relationName: "target_content",
  }),
}));

export const tagsRelations = relations(tags, ({ many }) => ({
  contentItems: many(contentTags),
}));
