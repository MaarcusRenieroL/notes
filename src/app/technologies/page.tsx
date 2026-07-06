import { IndexPage } from "~/components/pages/public/index-page";
import {
  getCollectionsByType,
  getNotesByType,
} from "~/server/content/queries";

export default async function TechnologiesPage() {
  const [collections, notes] = await Promise.all([
    getCollectionsByType("technology"),
    getNotesByType("technology"),
  ]);

  return (
    <IndexPage
      title="technologies"
      description="runtime notes for frontend, backend, databases, deployment, tooling, and production decisions."
      eyebrow="public index"
      index="01"
      collections={collections}
      notes={notes}
      filters={["frontend", "backend", "database", "tooling"]}
    />
  );
}
