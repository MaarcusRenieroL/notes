import { type FC, type ReactNode } from "react";

type AdminShellProps = {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
};

// Page header + content for an admin page. The sidebar and top bar live in the
// admin layout, so this only renders the per-page heading and body.
export const AdminShell: FC<AdminShellProps> = ({
  title,
  description,
  action,
  children,
}) => {
  return (
    <section className="grid min-w-0 gap-8">
      <header className="border-border/65 bg-card/40 flex flex-col gap-5 border p-5 sm:p-7 md:flex-row md:items-start md:justify-between">
        <div className="grid gap-3">
          <div className="text-primary text-xs font-medium uppercase">cms</div>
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
  );
};
