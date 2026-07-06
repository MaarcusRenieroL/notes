import { type LucideIcon } from "lucide-react";
import { type FC, type ReactNode } from "react";

type AdminCardProps = {
  title: string;
  description?: string;
  Icon?: LucideIcon;
  children?: ReactNode;
};

export const AdminCard: FC<AdminCardProps> = ({
  title,
  description,
  Icon,
  children,
}) => {
  return (
    <section className="border-border/65 bg-background/65 grid gap-4 border p-5">
      <div className="flex items-start gap-3">
        {Icon && (
          <span className="border-primary/35 bg-primary/10 text-primary grid size-10 shrink-0 place-items-center border">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div className="grid gap-1">
          <h2 className="text-lg font-semibold">{title}</h2>
          {description && (
            <p className="text-muted-foreground text-sm leading-6">
              {description}
            </p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
};
