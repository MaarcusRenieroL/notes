import { IndexPage } from "~/components/pages/public/index-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getCollection, getNotesByGroup } from "~/libs/content";

type ProblemPlatformPageProps = {
  params: Promise<{ platform: string }>;
};

export default async function ProblemPlatformPage({
  params,
}: ProblemPlatformPageProps) {
  const { platform } = await params;
  const collection = getCollection(platform);

  if (!collection) {
    return (
      <NotFoundPanel
        title="platform missing"
        description="TODO(core): derive platforms from problem_metadata and redirect old platform slugs if needed."
      />
    );
  }

  return (
    <IndexPage
      title={collection.title}
      description={collection.description}
      eyebrow="problem platform"
      index="04"
      notes={getNotesByGroup(collection.slug)}
      filters={collection.tags}
    />
  );
}
