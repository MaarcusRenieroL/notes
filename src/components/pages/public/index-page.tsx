import Link from "next/link";
import { type FC } from "react";
import { SearchIcon } from "lucide-react";
import { type Collection, type Note } from "~/libs/content";
import { CollectionCard } from "./collection-card";
import { NoteCard } from "./note-card";
import { PageHero } from "./page-hero";
import { MetaChip } from "./meta-chip";

type IndexPageProps = {
  title: string;
  description: string;
  eyebrow: string;
  index: string;
  collections?: Collection[];
  notes: Note[];
  filters?: string[];
};

export const IndexPage: FC<IndexPageProps> = ({
  title,
  description,
  eyebrow,
  index,
  collections = [],
  notes,
  filters = [],
}) => {
  return (
    <main className="flex w-full flex-col gap-12">
      <PageHero
        title={title}
        description={description}
        eyebrow={eyebrow}
        index={index}
      >
        <Link
          href="/search"
          className="border-border/60 bg-background/55 hover:border-primary/50 hover:text-foreground text-muted-foreground flex items-center gap-3 border px-3 py-2 text-sm transition-colors"
        >
          <SearchIcon className="h-4 w-4 shrink-0" />
          search the full library
        </Link>

        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <MetaChip key={filter}>{filter}</MetaChip>
            ))}
          </div>
        )}
      </PageHero>

      {collections.length > 0 && (
        <section className="grid gap-5 md:grid-cols-2">
          {collections.map((collection) => (
            <CollectionCard key={collection.slug} collection={collection} />
          ))}
        </section>
      )}

      <section className="grid gap-5 md:grid-cols-2">
        {notes.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </section>
    </main>
  );
};
