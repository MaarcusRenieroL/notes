import { IndexPage } from "~/components/pages/public/index-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getCollection, getNotesByGroup } from "~/server/content/queries";

type ProblemPlatformPageProps = {
  params: Promise<{ platform: string }>;
};

export default async function ProblemPlatformPage({
  params,
}: ProblemPlatformPageProps) {
  const { platform } = await params;
  const collection = await getCollection(platform);

  if (!collection) {
    return (
      <NotFoundPanel
        title="platform missing"
        description="No problem platform matches this address."
      />
    );
  }

  return (
    <IndexPage
      title={collection.title}
      description={collection.description}
      eyebrow="problem platform"
      index="04"
      notes={await getNotesByGroup(collection.slug)}
      filters={collection.tags}
    />
  );
}
