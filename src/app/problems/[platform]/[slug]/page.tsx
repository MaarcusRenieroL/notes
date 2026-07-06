import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getNoteBySlug } from "~/libs/content";

type ProblemNotePageProps = {
  params: Promise<{ platform: string; slug: string }>;
};

export default async function ProblemNotePage({
  params,
}: ProblemNotePageProps) {
  const { platform, slug } = await params;
  const note = getNoteBySlug(slug);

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
