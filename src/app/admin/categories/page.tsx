import { DraftingCompassIcon, PlusIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { Button } from "~/components/ui/button";
import { getCategoriesList } from "~/server/content/admin-queries";

export default async function AdminCategoriesPage() {
  const categoryRows = await getCategoriesList();

  return (
    <AdminShell
      title="categories"
      description="manage parent and child shelves for technologies, DSA topics, platforms, and cheatsheet groups."
      action={
        <Button type="button" className="gap-2 rounded-none">
          <PlusIcon className="h-4 w-4" />
          category
        </Button>
      }
    >
      <AdminTable
        columns={["name", "slug", "parent", "items"]}
        rows={categoryRows.map((row) => [
          row.name,
          row.slug,
          row.parent,
          row.items,
        ])}
      />

      <AdminCard
        title="taxonomy hint"
        description="TODO(core): categories need parentId support so /technologies/[technology], /dsa/[topic], and /problems/[platform] resolve from one tree."
        Icon={DraftingCompassIcon}
      />
    </AdminShell>
  );
}
