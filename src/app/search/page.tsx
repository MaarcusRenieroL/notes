import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { NoteCard } from "~/components/pages/public/note-card";
import { PageHero } from "~/components/pages/public/page-hero";
import {
  type ContentType,
  type Difficulty,
  typeLabels,
} from "~/libs/content";
import { searchContent } from "~/server/content/queries";

const TYPES: ContentType[] = [
  "technology",
  "dsa",
  "problem",
  "cheatsheet",
  "roadmap",
];
const DIFFICULTIES: Difficulty[] = ["beginner", "intermediate", "advanced"];

type SearchPageProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

function chipHref(
  current: Record<string, string | undefined>,
  key: string,
  value: string | undefined,
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(current)) {
    if (v) params.set(k, v);
  }
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  return query ? `/search?${query}` : "/search";
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const type = TYPES.includes(sp.type as ContentType)
    ? (sp.type as ContentType)
    : undefined;
  const difficulty = DIFFICULTIES.includes(sp.difficulty as Difficulty)
    ? (sp.difficulty as Difficulty)
    : undefined;
  const tag = sp.tag?.trim() || undefined;
  const platform = sp.platform?.trim() || undefined;

  const active = { q, type, difficulty, tag, platform };
  const notes = await searchContent({
    q: q || undefined,
    type,
    difficulty,
    tag,
    platform,
  });

  const chipClass =
    "border-border/60 bg-background/55 hover:border-primary/50 border px-3 py-1 text-xs transition-colors";
  const activeChipClass =
    "border-primary/60 bg-primary/10 text-primary border px-3 py-1 text-xs";

  return (
    <main className="flex w-full flex-col gap-12">
      <PageHero
        title="search"
        description="search across published titles, summaries, and note bodies, then narrow by type, difficulty, tag, and platform."
        eyebrow="global lookup"
        index="07"
      >
        <form
          action="/search"
          method="get"
          className="border-border/60 bg-background/55 flex min-h-12 items-center gap-3 border px-4"
        >
          <SearchIcon className="text-muted-foreground h-4 w-4 shrink-0" />
          <input
            name="q"
            defaultValue={q}
            placeholder="search the library..."
            className="text-foreground placeholder:text-muted-foreground h-11 w-full bg-transparent text-sm outline-none"
          />
          {type ? <input type="hidden" name="type" value={type} /> : null}
          {difficulty ? (
            <input type="hidden" name="difficulty" value={difficulty} />
          ) : null}
          {tag ? <input type="hidden" name="tag" value={tag} /> : null}
          {platform ? (
            <input type="hidden" name="platform" value={platform} />
          ) : null}
          <button
            type="submit"
            className="text-primary text-sm font-medium"
          >
            search
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          <Link
            href={chipHref(active, "type", undefined)}
            className={type ? chipClass : activeChipClass}
          >
            all types
          </Link>
          {TYPES.map((value) => (
            <Link
              key={value}
              href={chipHref(active, "type", value)}
              className={type === value ? activeChipClass : chipClass}
            >
              {typeLabels[value]}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={chipHref(active, "difficulty", undefined)}
            className={difficulty ? chipClass : activeChipClass}
          >
            any level
          </Link>
          {DIFFICULTIES.map((value) => (
            <Link
              key={value}
              href={chipHref(active, "difficulty", value)}
              className={difficulty === value ? activeChipClass : chipClass}
            >
              {value}
            </Link>
          ))}
        </div>
      </PageHero>

      <div className="text-muted-foreground text-sm">
        {notes.length} result{notes.length === 1 ? "" : "s"}
        {q ? ` for "${q}"` : ""}
      </div>

      {notes.length > 0 ? (
        <section className="grid gap-5 md:grid-cols-2">
          {notes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </section>
      ) : (
        <section className="border-border/65 bg-background/65 border p-8 text-center">
          <p className="text-muted-foreground text-sm">
            No published notes match these filters yet.
          </p>
        </section>
      )}
    </main>
  );
}
