import { type ReactNode } from "react";
import { AdminBar } from "~/components/pages/admin/admin-bar";
import { AdminSidebar } from "~/components/pages/admin/admin-sidebar";
import { requireAdmin } from "~/server/auth/guard";

// Server-side gate + persistent chrome for the whole /admin tree. This backs up
// the proxy redirect so admin pages are protected even if middleware is bypassed.
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex w-full flex-col gap-6">
      <AdminBar email={user.email} />
      <div className="grid w-full gap-8 lg:grid-cols-[13rem_1fr]">
        <AdminSidebar />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
