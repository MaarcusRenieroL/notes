import { AdminShell } from "~/components/pages/admin/admin-shell";
import { MediaManager } from "~/components/pages/admin/media-manager";
import { getMediaList } from "~/server/content/admin-queries";

export default async function AdminMediaPage() {
  const mediaRows = await getMediaList();

  return (
    <AdminShell
      title="media"
      description="upload, inspect, and insert image or file assets into notes and editor content."
    >
      <MediaManager media={mediaRows} />
    </AdminShell>
  );
}
