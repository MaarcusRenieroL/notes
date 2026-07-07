import Link from "next/link";
import { Edit3Icon, PlusIcon } from "lucide-react";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { AdminTable } from "~/components/pages/admin/admin-table";
import { MetaChip } from "~/components/pages/public/meta-chip";
import { Button } from "~/components/ui/button";
import { type ContentType, type Status } from "~/libs/content";
import { getAllContent } from "~/server/content/admin-queries";
import { cn } from "~/libs/utils";

const STATUSES: Status[] = ["draft", "published", "archived"];
const TYPES: ContentType[] = [
  "technology",
  "dsa",
  "problem",
  "cheatsheet",
  "roadmap",
];

type AdminContentPageProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

function filterHref(
  current: Record<string, string | undefined>,
  key: string,
  value: string | undefined,
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(current)) if (v) params.set(k, v);
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  return query ? `/admin/content?${query}` : "/admin/content";
}

export default async function AdminContentPage({
  searchParams,
}: AdminContentPageProps) {
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as Status)
    ? (sp.status as Status)
    : undefined;
  const type = TYPES.includes(sp.type as ContentType)
    ? (sp.type as ContentType)
    : undefined;

  const active = { status, type };
  const all = await getAllContent();
  const notes = all.filter(
    (note) =>
      (!status || note.status === status) && (!type || note.type === type),
  );

  const chip = "border px-3 py-1 text-xs transition-colors";
  const on = "border-primary/60 bg-primary/10 text-primary";
  const off =
    "border-border/60 bg-background/55 text-muted-foreground hover:border-primary/40";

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
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground w-16 text-xs uppercase">
            status
          </span>
          <Link
            href={filterHref(active, "status", undefined)}
            className={cn(chip, status ? off : on)}
          >
            all
          </Link>
          {STATUSES.map((value) => (
            <Link
              key={value}
              href={filterHref(active, "status", value)}
              className={cn(chip, status === value ? on : off)}
            >
              {value}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground w-16 text-xs uppercase">
            type
          </span>
          <Link
            href={filterHref(active, "type", undefined)}
            className={cn(chip, type ? off : on)}
          >
            all
          </Link>
          {TYPES.map((value) => (
            <Link
              key={value}
              href={filterHref(active, "type", value)}
              className={cn(chip, type === value ? on : off)}
            >
              {value}
            </Link>
          ))}
        </div>
      </div>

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

      {notes.length === 0 && (
        <p className="text-muted-foreground text-sm">
          No content matches these filters.
        </p>
      )}
    </AdminShell>
  );
}
