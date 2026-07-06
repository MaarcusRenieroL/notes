import { IndexPage } from "~/components/pages/public/index-page";
import { getNotesByType } from "~/server/content/queries";

export default async function RoadmapsPage() {
  const notes = await getNotesByType("roadmap");

  return (
    <IndexPage
      title="roadmaps"
      description="sequenced learning paths that connect topics, notes, projects, and problem sets into one route."
      eyebrow="learning paths"
      index="06"
      notes={notes}
      filters={["full-stack", "frontend", "backend", "practice"]}
    />
  );
}
