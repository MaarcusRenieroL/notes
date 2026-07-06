import { PlusIcon, TagsIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { Button } from "~/components/ui/button";
import { getTagsList } from "~/server/content/admin-queries";

export default async function AdminTagsPage() {
  const tagRows = await getTagsList();

  return (
    <AdminShell
      title="tags"
      description="small, reusable labels for filtering notes, search results, related content, and admin queues."
      action={
        <Button type="button" className="gap-2 rounded-none">
          <PlusIcon className="h-4 w-4" />
          tag
        </Button>
      }
    >
      <AdminTable
        columns={["name", "slug", "items"]}
        rows={tagRows.map((row) => [row.name, row.slug, row.items])}
      />

      <AdminCard
        title="tagging hint"
        description="TODO(core): enforce unique slugs and update content_tags in one transaction when a content item is saved."
        Icon={TagsIcon}
      />
    </AdminShell>
  );
}
