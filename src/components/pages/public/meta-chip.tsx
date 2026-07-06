import { type FC, type ReactNode } from "react";
import { cn } from "~/libs/utils";

type MetaChipProps = {
  children: ReactNode;
  className?: string;
};

export const MetaChip: FC<MetaChipProps> = ({ children, className }) => {
  return (
    <span
      className={cn(
        "border-border/60 bg-background/55 text-muted-foreground inline-flex min-h-7 items-center border px-2.5 text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
};
