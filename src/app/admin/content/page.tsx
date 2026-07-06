import Link from "next/link";
import { Edit3Icon, PlusIcon } from "lucide-react";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { MetaChip } from "~/components/pages/public/meta-chip";
import { Button } from "~/components/ui/button";
import { getAllContent } from "~/server/content/admin-queries";

export default async function AdminContentPage() {
  const notes = await getAllContent();

  return (
    <AdminShell
      title="content"
      description="list, filter, draft, publish, archive, and edit all public notes from one content queue."
      action={
        <Button asChild className="rounded-none">
          <Link href="/admin/content/new" className="gap-2">
            <PlusIcon className="h-4 w-4" />
            new note
          </Link>
        </Button>
      }
    >
      <AdminTable
        columns={["title", "type", "status", "difficulty", "updated", "action"]}
        rows={notes.map((note) => [
          <span key="title" className="font-medium">
            {note.title}
          </span>,
          note.type,
          <MetaChip key="status">{note.status}</MetaChip>,
          note.difficulty ?? "—",
          note.updatedAt,
          <Link
            key="action"
            href={`/admin/content/${note.id}/edit`}
            className="text-primary inline-flex items-center gap-2 text-sm font-medium"
          >
            <Edit3Icon className="h-4 w-4" />
            edit
          </Link>,
        ])}
      />
    </AdminShell>
  );
}
