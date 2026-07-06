import { LinkIcon, PlusIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { Button } from "~/components/ui/button";
import { getProblemsList } from "~/server/content/admin-queries";

export default async function AdminProblemsPage() {
  const problemRows = await getProblemsList();

  return (
    <AdminShell
      title="problems"
      description="manage platform metadata, pattern labels, complexity, and original problem URLs."
      action={
        <Button type="button" className="gap-2 rounded-none">
          <PlusIcon className="h-4 w-4" />
          metadata
        </Button>
      }
    >
      <AdminTable
        columns={[
          "title",
          "platform",
          "pattern",
          "difficulty",
          "time",
          "space",
        ]}
        rows={problemRows.map((row) => [
          row.title,
          row.platform,
          row.pattern,
          row.difficulty,
          row.time,
          row.space,
        ])}
      />

      <AdminCard
        title="problem metadata hint"
        description="TODO(core): keep problem_metadata one-to-one with content_items where contentType=problem and validate platform slugs before publish."
        Icon={LinkIcon}
      />
    </AdminShell>
  );
}
