import { type Metadata } from "next";
import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { noteMetadata, notFoundMetadata } from "~/libs/seo";
import { getNoteBySlug } from "~/server/content/queries";

type RoadmapPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: RoadmapPageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  return note ? noteMetadata(note) : notFoundMetadata;
}

export default async function RoadmapPage({ params }: RoadmapPageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return (
      <NotFoundPanel
        title="roadmap missing"
        description="This learning path may be unpublished or the link is out of date."
      />
    );
  }

  return (
    <NoteDetailPage note={note} parentHref="/roadmaps" parentLabel="roadmaps" />
  );
}
