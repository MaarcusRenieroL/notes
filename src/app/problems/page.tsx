import { IndexPage } from "~/components/pages/public/index-page";
import {
  getCollectionsByType,
  getNotesByType,
} from "~/server/content/queries";

export default async function ProblemsPage() {
  const [collections, notes] = await Promise.all([
    getCollectionsByType("problem"),
    getNotesByType("problem"),
  ]);

  return (
    <IndexPage
      title="problems"
      description="problem explanations with brute force, optimized approaches, edge cases, and complexity notes."
      eyebrow="solutions index"
      index="04"
      collections={collections}
      notes={notes}
      filters={["leetcode", "codechef", "two pointers", "sliding window"]}
    />
  );
}
