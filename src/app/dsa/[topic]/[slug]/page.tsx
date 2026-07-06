import { type Metadata } from "next";
import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { noteMetadata, notFoundMetadata } from "~/libs/seo";
import { getNoteBySlug } from "~/server/content/queries";

type DsaNotePageProps = {
  params: Promise<{ topic: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: DsaNotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  return note ? noteMetadata(note) : notFoundMetadata;
}

export default async function DsaNotePage({ params }: DsaNotePageProps) {
  const { topic, slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return (
      <NotFoundPanel
        title="dsa note missing"
        description="TODO(core): fetch by topic slug and note slug after the markdown renderer lands."
      />
    );
  }

  return <NoteDetailPage note={note} parentHref="/dsa" parentLabel={topic} />;
}
