import Link from "next/link";
import {
  ArchiveIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  FileTextIcon,
  LightbulbIcon,
  PlusIcon,
} from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { MetaChip } from "~/components/pages/public/meta-chip";
import { Button } from "~/components/ui/button";
import { integrationHints } from "~/libs/admin-ui";
import {
  getAllContent,
  getContentStats,
} from "~/server/content/admin-queries";

export default async function AdminPage() {
  const [stats, content] = await Promise.all([
    getContentStats(),
    getAllContent(),
  ]);

  const adminStats = [
    {
      label: "published",
      value: String(stats.published),
      detail: "public notes",
      Icon: CheckCircle2Icon,
    },
    {
      label: "drafts",
      value: String(stats.draft),
      detail: "needs review",
      Icon: FileTextIcon,
    },
    {
      label: "archived",
      value: String(stats.archived),
      detail: "hidden notes",
      Icon: ArchiveIcon,
    },
  ];

  return (
    <AdminShell
      title="dashboard"
      description="content operations overview for drafts, published notes, problem metadata, media, and taxonomy health."
      action={
        <Button asChild className="rounded-none">
          <Link href="/admin/content/new" className="gap-2">
            <PlusIcon className="h-4 w-4" />
            new note
          </Link>
        </Button>
      }
    >
      <section className="grid gap-4 md:grid-cols-3">
        {adminStats.map(({ label, value, detail, Icon }) => (
          <AdminCard key={label} title={label} description={detail} Icon={Icon}>
            <div className="text-primary text-4xl font-bold">{value}</div>
          </AdminCard>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <AdminCard
          title="recent content"
          description="latest working set across all content types"
        >
          <div className="grid gap-3">
            {content.slice(0, 5).map((note) => (
              <Link
                key={note.id}
                href={`/admin/content/${note.id}/edit`}
                className="border-border/60 bg-card/35 hover:border-primary/50 flex items-center justify-between gap-4 border p-3 transition-colors"
              >
                <span className="grid gap-1">
                  <span className="text-sm font-medium">{note.title}</span>
                  <span className="text-muted-foreground text-xs">
                    {note.type} / {note.group}
                  </span>
                </span>
                <MetaChip>{note.status}</MetaChip>
              </Link>
            ))}
          </div>
        </AdminCard>

        <AdminCard
          title="logic handoff"
          description="implementation hints for your core pass"
          Icon={LightbulbIcon}
        >
          <div className="grid gap-3">
            {integrationHints.map((hint) => (
              <div
                key={hint}
                className="flex items-start gap-3 text-sm leading-6"
              >
                <ArrowRightIcon className="text-primary mt-1 h-4 w-4 shrink-0" />
                <span className="text-muted-foreground">{hint}</span>
              </div>
            ))}
          </div>
        </AdminCard>
      </section>
    </AdminShell>
  );
}
