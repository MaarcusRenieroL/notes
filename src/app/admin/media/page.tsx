import { ImageIcon, UploadIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { Button } from "~/components/ui/button";
import { getMediaList } from "~/server/content/admin-queries";

function formatSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} KB`;
  return `${bytes} B`;
}

export default async function AdminMediaPage() {
  const mediaRows = await getMediaList();

  return (
    <AdminShell
      title="media"
      description="upload, inspect, and insert image or file assets into notes and editor content."
      action={
        <Button type="button" className="gap-2 rounded-none">
          <UploadIcon className="h-4 w-4" />
          upload
        </Button>
      }
    >
      <AdminTable
        columns={["file", "type", "size", "provider"]}
        rows={mediaRows.map((row) => [
          row.fileName,
          row.mimeType,
          formatSize(row.size),
          row.provider,
        ])}
      />

      <AdminCard
        title="upload hint"
        description="TODO(core): add an admin-only upload endpoint, validate MIME/size, persist media rows, and return insertable URLs for the editor."
        Icon={ImageIcon}
      />
    </AdminShell>
  );
}
