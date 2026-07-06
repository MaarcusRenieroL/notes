import { KeyRoundIcon, SaveIcon, SearchCheckIcon } from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { Button } from "~/components/ui/button";

const inputClass =
  "border-border/65 bg-background/60 text-foreground placeholder:text-muted-foreground min-h-10 w-full border px-3 text-sm";

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="settings"
      description="site metadata, SEO defaults, admin security rules, and publishing preferences."
      action={
        <Button type="button" className="gap-2 rounded-none">
          <SaveIcon className="h-4 w-4" />
          save
        </Button>
      }
    >
      <section className="grid gap-4 lg:grid-cols-2">
        <AdminCard title="site metadata" Icon={SearchCheckIcon}>
          <div className="grid gap-3">
            <input className={inputClass} defaultValue="notes.maarcus.dev" />
            <textarea
              className={`${inputClass} min-h-28 py-3 leading-7`}
              defaultValue="technologies, DSA notes, problems, roadmaps, cheatsheets, and searchable technical references by maarcus reniero l."
            />
          </div>
        </AdminCard>

        <AdminCard
          title="admin access"
          description="TODO(core): protect routes with a single seeded admin account and disable public signup."
          Icon={KeyRoundIcon}
        >
          <div className="grid gap-3">
            <input className={inputClass} defaultValue="admin only" />
            <input
              className={inputClass}
              defaultValue="public signup disabled"
            />
            <input
              className={inputClass}
              defaultValue="session required for mutations"
            />
          </div>
        </AdminCard>
      </section>
    </AdminShell>
  );
}
