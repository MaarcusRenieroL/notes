import Link from "next/link";
import { type FC } from "react";
import { ArrowRightIcon, FolderOpenIcon } from "lucide-react";
import { type Collection } from "~/libs/content";
import { MetaChip } from "./meta-chip";

type CollectionCardProps = {
  collection: Collection;
};

export const CollectionCard: FC<CollectionCardProps> = ({ collection }) => {
  return (
    <Link href={collection.href} className="group block h-full">
      <article className="border-border/70 bg-background/65 hover:border-primary/55 hover:bg-primary/[0.035] flex h-full min-h-56 flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-1">
        <div className="grid gap-4">
          <span className="border-primary/35 bg-primary/10 text-primary grid size-11 place-items-center border">
            <FolderOpenIcon className="h-5 w-5" />
          </span>

          <div className="grid gap-3">
            <h2 className="text-xl font-semibold">{collection.title}</h2>
            <p className="text-muted-foreground text-sm leading-7">
              {collection.description}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {collection.tags.slice(0, 2).map((tag) => (
              <MetaChip key={tag}>{tag}</MetaChip>
            ))}
          </div>
          <ArrowRightIcon className="text-primary h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </article>
    </Link>
  );
};
