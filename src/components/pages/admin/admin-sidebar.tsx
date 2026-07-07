"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavItems } from "~/libs/admin-ui";
import { cn } from "~/libs/utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="grid h-fit gap-1 lg:sticky lg:top-24">
      {adminNavItems.map(({ label, href, Icon }) => {
        const active =
          href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center gap-3 border px-3 text-sm transition-colors",
              active
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border/55 bg-background/45 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
