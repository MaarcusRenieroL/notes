import { type Metadata } from "next";
import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { noteMetadata, notFoundMetadata } from "~/libs/seo";
import { getNoteBySlug } from "~/server/content/queries";

type TechnologyNotePageProps = {
  params: Promise<{ technology: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: TechnologyNotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  return note ? noteMetadata(note) : notFoundMetadata;
}

export default async function TechnologyNotePage({
  params,
}: TechnologyNotePageProps) {
  const { technology, slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return (
      <NotFoundPanel
        title="note missing"
        description="This note may be unpublished or the link is out of date."
      />
    );
  }

  return (
    <NoteDetailPage
      note={note}
      parentHref="/technologies"
      parentLabel={technology}
    />
  );
}
