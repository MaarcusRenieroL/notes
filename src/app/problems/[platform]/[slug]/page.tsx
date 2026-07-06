import { type Metadata } from "next";
import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { noteMetadata, notFoundMetadata } from "~/libs/seo";
import { getNoteBySlug } from "~/server/content/queries";

type ProblemNotePageProps = {
  params: Promise<{ platform: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: ProblemNotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  return note ? noteMetadata(note) : notFoundMetadata;
}

export default async function ProblemNotePage({
  params,
}: ProblemNotePageProps) {
  const { platform, slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return (
      <NotFoundPanel
        title="problem missing"
        description="TODO(core): load problem notes through problem_metadata so platform filters stay canonical."
      />
    );
  }

  return (
    <NoteDetailPage note={note} parentHref="/problems" parentLabel={platform} />
  );
}
