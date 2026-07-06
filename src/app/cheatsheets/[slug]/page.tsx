import { type Metadata } from "next";
import { NoteDetailPage } from "~/components/pages/public/note-detail-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { noteMetadata, notFoundMetadata } from "~/libs/seo";
import { getNoteBySlug } from "~/server/content/queries";

type CheatsheetPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CheatsheetPageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  return note ? noteMetadata(note) : notFoundMetadata;
}

export default async function CheatsheetPage({ params }: CheatsheetPageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return (
      <NotFoundPanel
        title="cheatsheet missing"
        description="TODO(core): use content_type=cheatsheet and slug to fetch this page."
      />
    );
  }

  return (
    <NoteDetailPage
      note={note}
      parentHref="/cheatsheets"
      parentLabel="cheatsheets"
    />
  );
}
