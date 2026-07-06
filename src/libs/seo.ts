import { type Metadata } from "next";
import { type Note } from "./content";

export const SITE_URL = "https://notes.maarcus.dev";

// Per-note metadata generated from the stored SEO fields, falling back to the
// title and summary. `absolute` avoids doubling the layout title template.
export function noteMetadata(note: Note): Metadata {
  const title = note.seoTitle || note.title;
  const description = note.seoDescription || note.summary;
  const url = `${SITE_URL}${note.href}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
    },
  };
}

export const notFoundMetadata: Metadata = {
  title: "Not found",
  robots: { index: false },
};
