import { IndexPage } from "~/components/pages/public/index-page";
import { collections, getNotesByType } from "~/libs/content";

export default function TechnologiesPage() {
  return (
    <IndexPage
      title="technologies"
      description="runtime notes for frontend, backend, databases, deployment, tooling, and production decisions."
      eyebrow="public index"
      index="01"
      collections={collections.filter(
        (collection) => collection.type === "technology",
      )}
      notes={getNotesByType("technology")}
      filters={["frontend", "backend", "database", "tooling"]}
    />
  );
}
