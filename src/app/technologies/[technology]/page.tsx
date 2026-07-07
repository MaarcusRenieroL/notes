import { IndexPage } from "~/components/pages/public/index-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getCollection, getNotesByGroup } from "~/server/content/queries";

type TechnologyPageProps = {
  params: Promise<{ technology: string }>;
};

export default async function TechnologyPage({ params }: TechnologyPageProps) {
  const { technology } = await params;
  const collection = await getCollection(technology);

  if (!collection) {
    return (
      <NotFoundPanel
        title="technology shelf missing"
        description="No technology shelf matches this address."
      />
    );
  }

  return (
    <IndexPage
      title={collection.title}
      description={collection.description}
      eyebrow="technology shelf"
      index="01"
      notes={await getNotesByGroup(collection.slug)}
      filters={collection.tags}
    />
  );
}
