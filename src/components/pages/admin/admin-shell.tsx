import Link from "next/link";
import { type FC, type ReactNode } from "react";
import { ShieldCheckIcon } from "lucide-react";
import { adminNavItems } from "~/libs/admin-ui";

type AdminShellProps = {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
};

export const AdminShell: FC<AdminShellProps> = ({
  title,
  description,
  action,
  children,
}) => {
  return (
    <main className="grid w-full gap-8 lg:grid-cols-[13rem_1fr]">
      <aside className="border-border/65 bg-card/40 grid h-fit gap-4 border p-4 lg:sticky lg:top-28">
        <div className="text-primary flex items-center gap-2 text-xs font-medium uppercase">
          <ShieldCheckIcon className="h-4 w-4" />
          admin
        </div>

        <nav className="grid gap-2">
          {adminNavItems.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              className="border-border/55 bg-background/45 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground flex min-h-10 items-center gap-3 border px-3 text-sm transition-colors"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <section className="grid min-w-0 gap-8">
        <header className="border-border/65 bg-card/40 flex flex-col gap-5 border p-5 sm:p-7 md:flex-row md:items-start md:justify-between">
          <div className="grid gap-3">
            <div className="text-primary text-xs font-medium uppercase">
              cms
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="text-muted-foreground max-w-2xl text-sm leading-7">
              {description}
            </p>
          </div>
          {action}
        </header>

        {children}
      </section>
    </main>
  );
};
