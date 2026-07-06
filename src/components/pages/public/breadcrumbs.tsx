import Link from "next/link";
import { type FC } from "react";
import { ChevronRightIcon, HomeIcon } from "lucide-react";

type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
};

export const Breadcrumbs: FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="breadcrumbs" className="flex flex-wrap items-center gap-2">
      <Link
        href="/"
        className="border-border/60 bg-background/55 text-muted-foreground hover:border-primary/50 hover:text-primary grid size-8 place-items-center border transition-colors"
      >
        <HomeIcon className="h-3.5 w-3.5" />
      </Link>

      {items.map((item) => (
        <span
          key={`${item.label}-${item.href ?? "current"}`}
          className="flex items-center gap-2"
        >
          <ChevronRightIcon className="text-muted-foreground h-3.5 w-3.5" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-muted-foreground hover:text-primary text-xs transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground text-xs font-medium">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
};
