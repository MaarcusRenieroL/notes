import { IndexPage } from "~/components/pages/public/index-page";
import { collections, getNotesByType } from "~/libs/content";

export default function DsaPage() {
  return (
    <IndexPage
      title="dsa"
      description="topic maps, patterns, dry runs, data structure tradeoffs, and revision-friendly examples."
      eyebrow="practice index"
      index="03"
      collections={collections.filter(
        (collection) => collection.type === "dsa",
      )}
      notes={getNotesByType("dsa")}
      filters={["arrays", "searching", "graphs", "dynamic programming"]}
    />
  );
}
