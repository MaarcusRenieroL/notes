import { AdminShell } from "~/components/pages/admin/admin-shell";
import { TagManager } from "~/components/pages/admin/tag-manager";
import { getTagsList } from "~/server/content/admin-queries";

export default async function AdminTagsPage() {
  const tagRows = await getTagsList();

  return (
    <AdminShell
      title="tags"
      description="small, reusable labels for filtering notes, search results, related content, and admin queues."
    >
      <TagManager tags={tagRows} />
    </AdminShell>
  );
}
