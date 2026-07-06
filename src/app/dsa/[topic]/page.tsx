import { IndexPage } from "~/components/pages/public/index-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getCollection, getNotesByGroup } from "~/server/content/queries";

type DsaTopicPageProps = {
  params: Promise<{ topic: string }>;
};

export default async function DsaTopicPage({ params }: DsaTopicPageProps) {
  const { topic } = await params;
  const collection = await getCollection(topic);

  if (!collection) {
    return (
      <NotFoundPanel
        title="topic missing"
        description="TODO(core): load DSA topics from categories and return a proper notFound() response."
      />
    );
  }

  return (
    <IndexPage
      title={collection.title}
      description={collection.description}
      eyebrow="dsa topic"
      index="02"
      notes={await getNotesByGroup(collection.slug)}
      filters={collection.tags}
    />
  );
}
