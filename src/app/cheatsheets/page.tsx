import { IndexPage } from "~/components/pages/public/index-page";
import { getNotesByType } from "~/libs/content";

export default function CheatsheetsPage() {
  return (
    <IndexPage
      title="cheatsheets"
      description="fast command, syntax, config, and API references for workflows that should not need another search."
      eyebrow="quick refs"
      index="05"
      notes={getNotesByType("cheatsheet")}
      filters={["git", "postgres", "terminal", "sql"]}
    />
  );
}
