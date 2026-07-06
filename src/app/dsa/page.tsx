import { IndexPage } from "~/components/pages/public/index-page";
import {
  getCollectionsByType,
  getNotesByType,
} from "~/server/content/queries";

export default async function DsaPage() {
  const [collections, notes] = await Promise.all([
    getCollectionsByType("dsa"),
    getNotesByType("dsa"),
  ]);

  return (
    <IndexPage
      title="dsa"
      description="your own concept notes, pattern recognition guides, dry runs, complexity notes, and topic maps."
      eyebrow="notes index"
      index="02"
      collections={collections}
      notes={notes}
      filters={["arrays", "searching", "graphs", "dynamic programming"]}
    />
  );
}
