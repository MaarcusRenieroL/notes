import { IndexPage } from "~/components/pages/public/index-page";
import { getNotesByType } from "~/libs/content";

export default function RoadmapsPage() {
  return (
    <IndexPage
      title="roadmaps"
      description="sequenced learning paths that connect topics, notes, projects, and problem sets into one route."
      eyebrow="learning paths"
      index="06"
      notes={getNotesByType("roadmap")}
      filters={["full-stack", "frontend", "backend", "practice"]}
    />
  );
}
