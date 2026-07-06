import { IndexPage } from "~/components/pages/public/index-page";
import { collections, getNotesByType } from "~/libs/content";

export default function DsaPage() {
  return (
    <IndexPage
      title="dsa"
      description="your own concept notes, pattern recognition guides, dry runs, complexity notes, and topic maps."
      eyebrow="notes index"
      index="02"
      collections={collections.filter(
        (collection) => collection.type === "dsa",
      )}
      notes={getNotesByType("dsa")}
      filters={["arrays", "searching", "graphs", "dynamic programming"]}
    />
  );
}
