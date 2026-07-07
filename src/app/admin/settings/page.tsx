import {
  CheckCircle2Icon,
  KeyRoundIcon,
  UserIcon,
} from "lucide-react";
import { AdminCard } from "~/components/pages/admin/admin-card";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { requireAdmin } from "~/server/auth/guard";
import { getContentStats } from "~/server/content/admin-queries";

export default async function AdminSettingsPage() {
  const [user, stats] = await Promise.all([
    requireAdmin(),
    getContentStats(),
  ]);

  return (
    <AdminShell
      title="settings"
      description="account, access model, and library status for this single-admin CMS."
    >
      <section className="grid gap-4 lg:grid-cols-2">
        <AdminCard title="account" Icon={UserIcon}>
          <dl className="grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">name</dt>
              <dd className="font-medium">{user.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">email</dt>
              <dd className="font-medium">{user.email}</dd>
            </div>
          </dl>
        </AdminCard>

        <AdminCard title="access model" Icon={KeyRoundIcon}>
          <ul className="text-muted-foreground grid gap-2 text-sm leading-6">
            <li>Single seeded admin — no public signup.</li>
            <li>Every /admin route and mutation runs behind requireAdmin.</li>
            <li>Public visitors stay anonymous; no accounts in v1.</li>
          </ul>
        </AdminCard>

        <AdminCard title="library status" Icon={CheckCircle2Icon}>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              ["published", stats.published],
              ["drafts", stats.draft],
              ["archived", stats.archived],
            ].map(([label, value]) => (
              <div key={label} className="border-border/60 border p-3">
                <div className="text-primary text-2xl font-bold">{value}</div>
                <div className="text-muted-foreground text-xs">{label}</div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard
          title="site metadata"
          description="Global title and description are configured in the app layout and per-note SEO fields for v1."
        />
      </section>
    </AdminShell>
  );
}
