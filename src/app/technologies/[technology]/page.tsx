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
        description="TODO(core): resolve this from categories and return the real 404 boundary once content routing is wired."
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
