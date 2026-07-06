import { IndexPage } from "~/components/pages/public/index-page";
import { collections, getNotesByType } from "~/libs/content";

export default function ProblemsPage() {
  return (
    <IndexPage
      title="problems"
      description="problem explanations with brute force, optimized approaches, edge cases, and complexity notes."
      eyebrow="solutions index"
      index="04"
      collections={collections.filter(
        (collection) => collection.type === "problem",
      )}
      notes={getNotesByType("problem")}
      filters={["leetcode", "codechef", "two pointers", "sliding window"]}
    />
  );
}
