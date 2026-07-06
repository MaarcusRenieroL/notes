import { IndexPage } from "~/components/pages/public/index-page";
import { NotFoundPanel } from "~/components/pages/public/not-found-panel";
import { getCollection, getNotesByGroup } from "~/libs/content";

type DsaTopicPageProps = {
  params: Promise<{ topic: string }>;
};

export default async function DsaTopicPage({ params }: DsaTopicPageProps) {
  const { topic } = await params;
  const collection = getCollection(topic);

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
      index="03"
      notes={getNotesByGroup(collection.slug)}
      filters={collection.tags}
    />
  );
}
