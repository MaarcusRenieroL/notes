import { ImageIcon, UploadIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { Button } from "~/components/ui/button";
import { mediaRows } from "~/libs/admin-ui";

export default function AdminMediaPage() {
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
          row.type,
          row.size,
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
