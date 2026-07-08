import { type ReactNode } from "react";
import { AdminBar } from "~/components/pages/admin/admin-bar";
import { AdminTabs } from "~/components/pages/admin/admin-tabs";
import { requireAdmin } from "~/server/auth/guard";

// Server-side gate + persistent chrome for the whole /admin tree. This backs up
// the proxy redirect so admin pages are protected even if middleware is bypassed.
// Admin pages are auth-gated and always read live data, so never prerender them.
export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex w-full flex-col gap-6">
      <AdminBar email={user.email} />
      <AdminTabs />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
