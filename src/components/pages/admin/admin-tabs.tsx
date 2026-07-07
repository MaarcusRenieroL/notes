"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { adminNavItems } from "~/libs/admin-ui";

// Route-based tab bar for the admin area. Uses the shadcn Tabs primitive for
// styling/active state, with each trigger rendered as a Link for navigation.
export function AdminTabs() {
  const pathname = usePathname();

  const activeHref =
    adminNavItems.find((item) =>
      item.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(item.href),
    )?.href ?? "/admin";

  return (
    <Tabs value={activeHref} className="w-full">
      <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 p-1">
        {adminNavItems.map(({ label, href, Icon }) => (
          <TabsTrigger key={href} value={href} asChild>
            <Link href={href} className="gap-2 capitalize">
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
