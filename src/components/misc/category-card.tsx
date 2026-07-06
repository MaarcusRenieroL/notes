import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { type FC } from "react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

type Props = {
  title: string;
  content: string;
  footerContent: string;
  href: string;
  Icon: LucideIcon;
};

export const CategoryCard: FC<Props> = ({
  title,
  content,
  footerContent,
  href,
  Icon,
}) => {
  return (
    <Link href={href} className="group block h-full">
      <Card className="border-border/70 bg-background/70 relative flex h-full min-h-64 flex-col overflow-hidden rounded-none border transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-emerald-400/60 hover:bg-emerald-400/[0.03] hover:shadow-[0_18px_50px_rgba(16,185,129,0.08)]">
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />
        </div>

        <CardHeader className="relative space-y-5 px-5 pt-5 pb-3">
          <div className="flex h-11 w-11 items-center justify-center border border-emerald-400/40 bg-emerald-400/10 text-emerald-400 transition-all duration-300 group-hover:border-emerald-400/70 group-hover:bg-emerald-400/15">
            <Icon className="h-5 w-5 stroke-[2]" />
          </div>

          <CardTitle className="text-foreground font-mono text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-emerald-50">
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="relative flex-1 px-5 pb-5">
          <p className="text-muted-foreground max-w-md font-mono text-sm leading-7">
            {content}
          </p>
        </CardContent>

        <CardFooter className="border-border/70 relative mt-auto flex items-center justify-between border-t px-5 py-4 transition-colors duration-300 group-hover:border-emerald-400/30">
          <p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
            {footerContent}
          </p>

          <ArrowUpRight className="h-[18px] w-[18px] text-emerald-400 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </CardFooter>
      </Card>
    </Link>
  );
};
