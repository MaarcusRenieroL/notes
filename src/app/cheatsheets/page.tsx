import { IndexPage } from "~/components/pages/public/index-page";
import { getNotesByType } from "~/server/content/queries";

export default async function CheatsheetsPage() {
  const notes = await getNotesByType("cheatsheet");

  return (
    <IndexPage
      title="cheatsheets"
      description="fast command, syntax, config, and API references for workflows that should not need another search."
      eyebrow="quick refs"
      index="05"
      notes={notes}
      filters={["git", "postgres", "terminal", "sql"]}
    />
  );
}
