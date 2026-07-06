import { IndexPage } from "~/components/pages/public/index-page";
import { getNotesByType } from "~/libs/content";

export default function FrameworksPage() {
  return (
    <IndexPage
      title="frameworks"
      description="focused framework notes for rendering, routing, state, data loading, and deployment behavior."
      eyebrow="public index"
      index="02"
      notes={getNotesByType("framework")}
      filters={["nextjs", "react", "routing", "rendering"]}
    />
  );
}
